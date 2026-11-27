import os
import uuid
import shutil
from pathlib import Path
from typing import Optional
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Depends
from app.models.verification import TextAnalysisRequest
from app.services.text_analysis_service import text_analysis_service
from app.services.image_forensics_service import image_forensics_service
from app.services.video_analysis_service import video_analysis_service
from app.services.report_generation_service import report_service
from app.utils.security import get_current_user
from app.config import MEDIA_DIR, settings

router = APIRouter(prefix="/api/analyze", tags=["Multimodal Analysis"])

ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
ALLOWED_VIDEO_EXTENSIONS = {".mp4", ".mov", ".webm"}

@router.post("/text")
async def analyze_text(
    payload: TextAnalysisRequest,
    current_user: Optional[dict] = Depends(get_current_user)
):
    user_id = str(current_user["_id"]) if current_user else "guest"
    
    # Execute analysis
    report_data = await text_analysis_service.analyze_text(
        content=payload.content,
        source_url=payload.source_url,
        user_id=user_id
    )

    # Save report & create PDF
    saved_report = report_service.create_report(report_data)
    return saved_report

@router.post("/image")
async def analyze_image(
    file: UploadFile = File(...),
    notes: Optional[str] = Form(None),
    current_user: Optional[dict] = Depends(get_current_user)
):
    user_id = str(current_user["_id"]) if current_user else "guest"
    
    # Validate extension
    file_ext = Path(file.filename).suffix.lower()
    if file_ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported image format '{file_ext}'. Allowed formats: JPG, JPEG, PNG, WEBP."
        )

    # Save to media folder
    safe_name = f"{uuid.uuid4().hex[:12]}_{file.filename}"
    target_path = MEDIA_DIR / safe_name
    
    with open(target_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Verify file size
    size_mb = os.path.getsize(target_path) / (1024 * 1024)
    if size_mb > settings.MAX_UPLOAD_SIZE_MB:
        os.remove(target_path)
        raise HTTPException(status_code=400, detail=f"File exceeds maximum allowed upload size ({settings.MAX_UPLOAD_SIZE_MB}MB).")

    # Run image forensics
    report_data = await image_forensics_service.analyze_image(
        file_path=str(target_path),
        original_filename=file.filename,
        user_id=user_id
    )

    saved_report = report_service.create_report(report_data)
    return saved_report

@router.post("/video")
async def analyze_video(
    file: UploadFile = File(...),
    current_user: Optional[dict] = Depends(get_current_user)
):
    user_id = str(current_user["_id"]) if current_user else "guest"

    # Validate video format
    file_ext = Path(file.filename).suffix.lower()
    if file_ext not in ALLOWED_VIDEO_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported video format '{file_ext}'. Allowed formats: MP4, MOV, WEBM."
        )

    safe_name = f"{uuid.uuid4().hex[:12]}_{file.filename}"
    target_path = MEDIA_DIR / safe_name

    with open(target_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    size_mb = os.path.getsize(target_path) / (1024 * 1024)
    if size_mb > settings.MAX_UPLOAD_SIZE_MB:
        os.remove(target_path)
        raise HTTPException(status_code=400, detail=f"Video exceeds maximum allowed upload size ({settings.MAX_UPLOAD_SIZE_MB}MB).")

    # Run video temporal & facial analysis
    report_data = await video_analysis_service.analyze_video(
        file_path=str(target_path),
        original_filename=file.filename,
        user_id=user_id
    )

    if "error" in report_data and not report_data.get("verification_id"):
        raise HTTPException(status_code=422, detail=report_data["error"])

    saved_report = report_service.create_report(report_data)
    return saved_report
