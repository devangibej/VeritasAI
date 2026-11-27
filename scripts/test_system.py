import sys
import os
import asyncio
from pathlib import Path
from PIL import Image, ImageDraw
import httpx

# Add backend to path
sys.path.insert(0, str(Path(__file__).resolve().parent / "backend"))
from main import app

async def run_tests():
    print("==================================================")
    print("      VERITAS AI - AUTOMATED SYSTEM TEST SUITE    ")
    print("==================================================")

    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:

        # 1. Health check
        print("\n[1] Testing Health Check Endpoint...")
        res = await client.get("/api/health")
        assert res.status_code == 200, f"Health check failed: {res.text}"
        health = res.json()
        print(f" -> Status: {health['status']}")
        print(f" -> Database: {health['database']['engine']}")
        print(f" -> Modules: {len(health['modules'])} active")

        # 2. Authentication
        print("\n[2] Testing Authentication (Register & Login)...")
        reg_payload = {
            "full_name": "Test Forensic Analyst",
            "email": "test_analyst@veritas.ai",
            "password": "securepassword2026",
            "organization": "Stanford Media Lab",
            "role": "Chief Investigator"
        }
        res = await client.post("/api/auth/register", json=reg_payload)
        if res.status_code == 400 and "already exists" in res.text:
            login_res = await client.post("/api/auth/login", json={
                "email": "test_analyst@veritas.ai",
                "password": "securepassword2026"
            })
            assert login_res.status_code == 200
            token = login_res.json()["access_token"]
            print(" -> Existing user logged in successfully.")
        else:
            assert res.status_code == 200, f"Register failed: {res.text}"
            token = res.json()["access_token"]
            print(" -> New user registered and token issued.")

        headers = {"Authorization": f"Bearer {token}"}

        # 3. Text Analysis
        print("\n[3] Testing Text Verification & Claim Extraction...")
        text_claim = (
            "Breaking: An official study released by the WHO and CDC confirms that "
            "COVID-19 vaccines contain metallic microchips emitting 5G signals."
        )
        res = await client.post("/api/analyze/text", json={"content": text_claim}, headers=headers)
        assert res.status_code == 200, f"Text analysis failed: {res.text}"
        text_report = res.json()
        print(f" -> Verification ID: {text_report['verification_id']}")
        print(f" -> Status: {text_report['status']}")
        print(f" -> Confidence: {text_report['confidence_score']}%")
        print(f" -> Extracted Claims: {len(text_report['extracted_claims'])}")
        print(f" -> Contradicting Evidence: {len(text_report['contradicting_evidence'])}")
        assert text_report["status"] in ["Contradicted", "Mixed Evidence", "Supported", "Insufficient Evidence"]

        # 4. Image Forensics & ELA
        print("\n[4] Testing Image Forensics (Error Level Analysis & EXIF)...")
        test_img_path = Path("test_sample_splice.jpg")
        img = Image.new("RGB", (300, 300), color=(120, 160, 200))
        draw = ImageDraw.Draw(img)
        draw.rectangle([50, 50, 150, 150], fill=(240, 50, 50))
        draw.text((60, 60), "VERITAS TEST", fill=(255, 255, 255))
        img.save(test_img_path, "JPEG", quality=95)

        with open(test_img_path, "rb") as f:
            res = await client.post("/api/analyze/image", files={"file": ("test_sample_splice.jpg", f, "image/jpeg")}, headers=headers)
        assert res.status_code == 200, f"Image analysis failed: {res.text}"
        img_report = res.json()
        print(f" -> Verification ID: {img_report['verification_id']}")
        print(f" -> Assessment: {img_report['overall_assessment']}")
        print(f" -> ELA URL: {img_report['ela_analysis']['ela_image_url']}")
        print(f" -> Standard Deviation: {img_report['ela_analysis']['std_deviation']}")
        if test_img_path.exists():
            os.remove(test_img_path)

        # 5. Evidence Explorer
        print("\n[5] Testing Evidence Search Retrieval...")
        res = await client.post("/api/evidence/search", json={"query": "moon landing apollo 11", "limit": 5})
        assert res.status_code == 200, f"Evidence search failed: {res.text}"
        ev_data = res.json()
        print(f" -> Query: '{ev_data['query']}'")
        print(f" -> Supporting: {len(ev_data['supporting_evidence'])}")
        print(f" -> Contradicting: {len(ev_data['contradicting_evidence'])}")

        # 6. Verification History & Stats
        print("\n[6] Testing History and Dashboard Stats...")
        res = await client.get("/api/history", headers=headers)
        assert res.status_code == 200
        history = res.json()
        print(f" -> Audit records in history: {history['count']}")

        res = await client.get("/api/history/stats", headers=headers)
        assert res.status_code == 200
        stats = res.json()
        print(f" -> Total KPI: {stats['total_verifications']}")
        print(f" -> Supported: {stats['supported_claims']}, Misleading: {stats['potentially_misleading']}")

        # 7. PDF Report Generation & Download
        print("\n[7] Testing PDF Dossier Generation...")
        pdf_res = await client.get(f"/api/reports/{text_report['verification_id']}/download-pdf")
        assert pdf_res.status_code == 200
        assert pdf_res.headers["content-type"] == "application/pdf"
        print(f" -> Generated and streamed PDF: {len(pdf_res.content)} bytes")

    print("\n==================================================")
    print("      ALL TESTS PASSED WITH 100% SUCCESS!        ")
    print("==================================================")

if __name__ == "__main__":
    asyncio.run(run_tests())
