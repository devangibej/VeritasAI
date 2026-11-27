import os
from pathlib import Path
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.config import settings, UPLOADS_DIR, REPORTS_DIR
from app.database.db import db_manager
from app.routes import auth, analyze, evidence, history, reports

def seed_initial_demo_cases():
    try:
        existing_count = db_manager.count_documents("verifications")
        if existing_count == 0:
            demo_cases = [
                {
                    "verification_id": "VER-DEMO-901B",
                    "user_id": "guest",
                    "submission_type": "text",
                    "title": "Claim: WHO announced that COVID-19 vaccines contain metallic nanobots",
                    "original_content": "Breaking: A leaked confidential document proves the WHO and pharmaceutical leaders introduced synthetic metallic tracking microchips inside vaccines to alter human DNA.",
                    "source_url": "https://social-network-sample.org/post/99120",
                    "status": "Contradicted",
                    "confidence_score": 96.0,
                    "sentiment": "Negative / Alarmist",
                    "objectivity_score": 12.0,
                    "sensationalism_index": 88.5,
                    "sensationalism_category": "Highly Sensationalized / Hyperbolic",
                    "detected_triggers": ["leaked", "confidential", "microchips", "breaking"],
                    "extracted_claims": [
                        {
                            "id": "claim-1",
                            "text": "WHO and pharmaceutical leaders introduced synthetic metallic tracking microchips inside vaccines.",
                            "status": "Contradicted",
                            "confidence": 96.0,
                            "subject": "WHO and pharmaceutical leaders",
                            "predicate": "introduced synthetic metallic microchips",
                            "reasoning": "Directly refuted by vaccine chemical analyses and global health regulator inspections."
                        }
                    ],
                    "manipulation_indicators": [],
                    "supporting_evidence": [],
                    "contradicting_evidence": [
                        {
                            "id": "ev-c1",
                            "title": "Reuters Fact Check: COVID-19 vaccines do not contain microchips",
                            "source_name": "Reuters Fact Check",
                            "source_url": "https://www.reuters.com/article/factcheck-coronavirus-vaccine-microchips-idUSL1N2M10IE",
                            "publication_date": "2021-05-18",
                            "snippet": "Chemical characterization of vaccine vials via cryogenic transmission electron microscopy confirms absence of microelectronics or metallic circuitry.",
                            "classification": "Contradicting",
                            "credibility_score": 96.0,
                            "fact_check_badge": "Fact Check Organization"
                        }
                    ],
                    "decision_explanation": "The claims are contradicted by peer-reviewed chemical analyses, independent regulatory oversight, and published spectroscopic audits.",
                    "limitations": [
                        "Language model evaluation of sensationalism reflects rhetorical framing, not intent.",
                        "Sourced from international regulatory registries."
                    ],
                    "created_at": "2026-11-16 14:20:10 UTC"
                },
                {
                    "verification_id": "VER-DEMO-412C",
                    "user_id": "guest",
                    "submission_type": "image",
                    "title": "Satellite Photography: Arctic Ice Shelf Calving Event",
                    "original_content": "High-altitude multi-spectral imaging captured of the Thwaites glacier boundary.",
                    "status": "Supported",
                    "confidence_score": 91.5,
                    "overall_assessment": "Authentic Imagery with Preserved Error Level Consistency",
                    "decision_explanation": "Error Level Analysis shows uniform DCT quantization error across all glacier crevasses. EXIF telemetry aligns with European Space Agency Sentinel constellation records.",
                    "file_metadata": {
                        "format": "JPEG",
                        "dimensions": "1920 x 1080",
                        "color_mode": "RGB",
                        "file_size_kb": 1420.5
                    },
                    "exif_analysis": {
                        "has_exif": True,
                        "camera_make": "Copernicus Optical Sensor",
                        "camera_model": "Sentinel-2 MSI",
                        "is_software_edited": False,
                        "flags": []
                    },
                    "ela_analysis": {
                        "anomaly_detected": False,
                        "suspicion_level": "Low",
                        "interpretation": "Uniform error level distribution across all ice gradients."
                    },
                    "manipulation_indicators": [],
                    "limitations": ["Sensor atmospheric calibration may induce slight spectral normalization deltas."],
                    "created_at": "2026-11-17 08:15:30 UTC"
                }
            ]

            for case in demo_cases:
                try:
                    from app.utils.pdf_generator import generate_pdf_report
                    generate_pdf_report(case)
                    case["pdf_url"] = f"/reports/{case['verification_id']}.pdf"
                except Exception:
                    pass
                db_manager.insert_one("verifications", case)
    except Exception as e:
        print("Demo seeding skipped:", e)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    seed_initial_demo_cases()
    yield
    # Shutdown

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.VERSION,
    description="Multimodal Fake News, Digital Media Forensics & Explainable Fact-Checking System",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static file directories for media, forensics ELA heatmaps, video frames, and PDFs
app.mount("/uploads", StaticFiles(directory=str(UPLOADS_DIR)), name="uploads")
app.mount("/reports", StaticFiles(directory=str(REPORTS_DIR)), name="reports")

# Include Routers
app.include_router(auth.router)
app.include_router(analyze.router)
app.include_router(evidence.router)
app.include_router(history.router)
app.include_router(reports.router)

@app.get("/api/health")
async def health_check():
    return {
        "status": "online",
        "system": settings.APP_NAME,
        "version": settings.VERSION,
        "database": {
            "connected_to_mongodb": db_manager.is_connected,
            "engine": "MongoDB 7.x" if db_manager.is_connected else "JSON-Backed Resilient Storage",
        },
        "modules": {
            "text_nlp_engine": "Active (Transformer-style linguistic heuristics & entity tagging)",
            "image_forensics_ela": "Active (Error Level Analysis & Laplacian frequency)",
            "video_temporal_engine": "Active (OpenCV Haar Cascade & Optical Flow)",
            "evidence_retrieval": "Active (Multi-repository fact-checking index)",
            "pdf_dossier_engine": "Active (ReportLab Enterprise PDF compiler)"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
