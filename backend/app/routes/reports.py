import os
from pathlib import Path
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.database.db import db_manager
from app.config import REPORTS_DIR
from app.utils.pdf_generator import generate_pdf_report

router = APIRouter(prefix="/api/reports", tags=["Verification Reports"])

@router.get("/{verification_id}")
async def get_report_by_id(verification_id: str):
    record = db_manager.find_one("verifications", {"verification_id": verification_id})
    if not record:
        raise HTTPException(status_code=404, detail=f"Verification report '{verification_id}' not found.")

    # Ensure PDF exists or generate on-the-fly
    pdf_path = REPORTS_DIR / f"{verification_id}.pdf"
    if not pdf_path.exists():
        try:
            generate_pdf_report(record)
            record["pdf_url"] = f"/reports/{verification_id}.pdf"
        except Exception:
            pass

    return record

@router.get("/{verification_id}/download-pdf")
async def download_report_pdf(verification_id: str):
    record = db_manager.find_one("verifications", {"verification_id": verification_id})
    if not record:
        raise HTTPException(status_code=404, detail="Report not found.")

    pdf_path = REPORTS_DIR / f"{verification_id}.pdf"
    if not pdf_path.exists():
        generate_pdf_report(record)

    if not pdf_path.exists():
        raise HTTPException(status_code=500, detail="Could not generate PDF dossier.")

    return FileResponse(
        path=str(pdf_path),
        filename=f"VeritasAI_Dossier_{verification_id}.pdf",
        media_type="application/pdf"
    )
