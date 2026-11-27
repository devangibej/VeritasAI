import os
import json
import logging
from pathlib import Path
from typing import Dict, Any, List, Optional
from datetime import datetime
import pymongo
from app.config import settings, BASE_DIR

logger = logging.getLogger("veritas.db")

class DatabaseManager:
    def __init__(self):
        self.is_connected = False
        self.client: Optional[pymongo.MongoClient] = None
        self.db = None
        self.fallback_file = BASE_DIR / "backend" / "veritas_db_fallback.json"
        self._fallback_store: Dict[str, List[Dict[str, Any]]] = {
            "users": [],
            "verifications": [],
            "reports": [],
            "evidence": [],
            "media": []
        }
        self._init_connection()

    def _init_connection(self):
        # Enable MongoDB if explicitly requested via ENABLE_MONGODB=1 or MONGODB_URI set
        enable_mongo = os.getenv("ENABLE_MONGODB", "").strip().lower() in ("1", "true")
        
        if not enable_mongo or settings.MONGODB_URI in ("", "none"):
            self.is_connected = False
            logger.info("Using local resilient JSON database store.")
            self._load_fallback()
            return

        client = None
        try:
            client = pymongo.MongoClient(
                settings.MONGODB_URI,
                serverSelectionTimeoutMS=500,
                connectTimeoutMS=500,
                socketTimeoutMS=500
            )
            client.admin.command('ping')
            self.client = client
            self.db = self.client[settings.DATABASE_NAME]
            self.is_connected = True
            logger.info("Successfully connected to MongoDB at %s", settings.MONGODB_URI)
            self._ensure_indexes()
        except Exception as e:
            if client is not None:
                try:
                    client.close()
                except Exception:
                    pass
            self.client = None
            self.is_connected = False
            logger.info("MongoDB unavailable (%s). Switched to resilient JSON store.", str(e).split('\n')[0])
            self._load_fallback()

    def _ensure_indexes(self):
        if self.is_connected and self.db is not None:
            try:
                self.db.users.create_index("email", unique=True)
                self.db.verifications.create_index("verification_id", unique=True)
                self.db.verifications.create_index("user_id")
                self.db.reports.create_index("report_id", unique=True)
            except Exception as e:
                logger.error("Error creating indexes: %s", e)

    def _load_fallback(self):
        if self.fallback_file.exists():
            try:
                with open(self.fallback_file, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    for key in self._fallback_store:
                        if key in data:
                            self._fallback_store[key] = data[key]
            except Exception as e:
                logger.error("Failed to load fallback store: %s", e)

    def _save_fallback(self):
        try:
            with open(self.fallback_file, "w", encoding="utf-8") as f:
                json.dump(self._fallback_store, f, indent=2, default=str)
        except Exception as e:
            logger.error("Failed to save fallback store: %s", e)

    # Generic Collection Operations
    def insert_one(self, collection_name: str, document: Dict[str, Any]) -> str:
        doc = document.copy()
        if "created_at" not in doc:
            doc["created_at"] = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        
        if self.is_connected and self.db is not None:
            try:
                res = self.db[collection_name].insert_one(doc)
                return str(res.inserted_id)
            except Exception as e:
                logger.error("MongoDB insert failed, falling back to local store: %s", e)
        
        # Fallback insertion
        if "_id" not in doc:
            doc["_id"] = f"{collection_name}_{len(self._fallback_store.get(collection_name, [])) + 1}_{datetime.utcnow().timestamp()}"
        self._fallback_store.setdefault(collection_name, []).append(doc)
        self._save_fallback()
        return str(doc["_id"])

    def find_one(self, collection_name: str, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        if self.is_connected and self.db is not None:
            try:
                res = self.db[collection_name].find_one(query)
                if res and "_id" in res:
                    res["_id"] = str(res["_id"])
                return res
            except Exception as e:
                logger.error("MongoDB find_one failed: %s", e)

        # Fallback query
        items = self._fallback_store.get(collection_name, [])
        for item in items:
            match = True
            for k, v in query.items():
                if item.get(k) != v:
                    match = False
                    break
            if match:
                res = item.copy()
                if "_id" in res:
                    res["_id"] = str(res["_id"])
                return res
        return None

    def find_many(self, collection_name: str, query: Dict[str, Any] = None, sort_by: str = "created_at", limit: int = 100) -> List[Dict[str, Any]]:
        query = query or {}
        if self.is_connected and self.db is not None:
            try:
                cursor = self.db[collection_name].find(query).sort(sort_by, -1).limit(limit)
                results = []
                for doc in cursor:
                    doc["_id"] = str(doc["_id"])
                    results.append(doc)
                return results
            except Exception as e:
                logger.error("MongoDB find_many failed: %s", e)

        # Fallback query
        items = self._fallback_store.get(collection_name, [])
        results = []
        for item in items:
            match = True
            for k, v in query.items():
                if item.get(k) != v:
                    match = False
                    break
            if match:
                res = item.copy()
                if "_id" in res:
                    res["_id"] = str(res["_id"])
                results.append(res)
        
        try:
            results.sort(key=lambda x: str(x.get(sort_by, "")), reverse=True)
        except Exception:
            pass
        return results[:limit]

    def update_one(self, collection_name: str, query: Dict[str, Any], update_data: Dict[str, Any]) -> bool:
        if self.is_connected and self.db is not None:
            try:
                self.db[collection_name].update_one(query, {"$set": update_data})
                return True
            except Exception as e:
                logger.error("MongoDB update failed: %s", e)

        # Fallback update
        items = self._fallback_store.get(collection_name, [])
        for item in items:
            match = True
            for k, v in query.items():
                if item.get(k) != v:
                    match = False
                    break
            if match:
                item.update(update_data)
                self._save_fallback()
                return True
        return False

    def delete_one(self, collection_name: str, query: Dict[str, Any]) -> bool:
        if self.is_connected and self.db is not None:
            try:
                res = self.db[collection_name].delete_one(query)
                return res.deleted_count > 0
            except Exception as e:
                logger.error("MongoDB delete failed: %s", e)

        # Fallback delete
        items = self._fallback_store.get(collection_name, [])
        for i, item in enumerate(items):
            match = True
            for k, v in query.items():
                if item.get(k) != v:
                    match = False
                    break
            if match:
                del items[i]
                self._save_fallback()
                return True
        return False

    def count_documents(self, collection_name: str, query: Dict[str, Any] = None) -> int:
        query = query or {}
        if self.is_connected and self.db is not None:
            try:
                return self.db[collection_name].count_documents(query)
            except Exception:
                pass
        
        items = self._fallback_store.get(collection_name, [])
        if not query:
            return len(items)
        count = 0
        for item in items:
            if all(item.get(k) == v for k, v in query.items()):
                count += 1
        return count

db_manager = DatabaseManager()
