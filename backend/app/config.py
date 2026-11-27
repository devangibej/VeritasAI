import os
from pathlib import Path
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent.parent.parent
UPLOADS_DIR = BASE_DIR / "uploads"
FORENSICS_DIR = UPLOADS_DIR / "forensics"
FRAMES_DIR = UPLOADS_DIR / "frames"
MEDIA_DIR = UPLOADS_DIR / "media"
REPORTS_DIR = BASE_DIR / "reports"

# Ensure runtime directories exist
for path in [UPLOADS_DIR, FORENSICS_DIR, FRAMES_DIR, MEDIA_DIR, REPORTS_DIR]:
    path.mkdir(parents=True, exist_ok=True)

class Settings(BaseModel):
    APP_NAME: str = "VeritasAI"
    VERSION: str = "2.4.0"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "veritas-ai-super-secret-cryptographic-key-2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    MONGODB_URI: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    DATABASE_NAME: str = os.getenv("DATABASE_NAME", "veritas_ai_db")
    MAX_UPLOAD_SIZE_MB: int = 50
    CORS_ORIGINS: list[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "*"
    ]

settings = Settings()
