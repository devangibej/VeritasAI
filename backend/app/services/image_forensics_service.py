import os
import uuid
from pathlib import Path
from typing import Dict, Any, List
from PIL import Image
from app.ai_models.image_ela import image_forensics
from app.services.claim_extraction_service import claim_extraction_service
from app.services.evidence_retrieval_service import evidence_service
from app.models.verification import ManipulationIndicator

class ImageForensicsService:
    def __init__(self):
        pass

    async def analyze_image(self, file_path: str, original_filename: str, user_id: str = "guest") -> Dict[str, Any]:
        """
        Executes forensic pipeline: EXIF, ELA heatmap, Laplacian noise, AI heuristics, OCR.
        """
        path_obj = Path(file_path)
        file_size_kb = round(os.path.getsize(file_path) / 1024, 1)

        # Basic image attributes
        with Image.open(file_path) as img:
            width, height = img.size
            format_name = img.format
            color_mode = img.mode

        # 1. Error Level Analysis (ELA)
        ela_results = image_forensics.perform_ela(file_path)

        # 2. EXIF metadata inspection
        exif_results = image_forensics.inspect_exif(file_path)

        # 3. Noise and Frequency domain (Laplacian & FFT)
        noise_results = image_forensics.analyze_noise_and_edges(file_path)

        # 4. OCR text extraction
        ocr_results = image_forensics.extract_ocr_text(file_path)

        # 5. Compile manipulation indicators
        indicators: List[ManipulationIndicator] = []

        if ela_results.get("anomaly_detected"):
            indicators.append(
                ManipulationIndicator(
                    type="Compression Artifact Discrepancy (ELA)",
                    severity="Medium" if ela_results.get("suspicion_level") == "Moderate" else "High",
                    confidence=78.0,
                    description="Elevated variance in compression error levels observed in localized regions.",
                    technical_detail=f"Standard deviation: {ela_results.get('std_deviation')} | Max error: {ela_results.get('max_error')}"
                )
            )

        if exif_results.get("is_software_edited"):
            indicators.append(
                ManipulationIndicator(
                    type="Digital Editing Software Signature",
                    severity="High" if "ai" in str(exif_results.get("software_signature", "")).lower() else "Medium",
                    confidence=92.0,
                    description=f"File metadata retains traces of post-processing: {exif_results.get('software_signature')}",
                    technical_detail=f"Detected software tag in EXIF headers."
                )
            )

        if noise_results.get("inconsistent_regions_detected"):
            indicators.append(
                ManipulationIndicator(
                    type="Regional Noise / Sharpness Inconsistency",
                    severity="Medium",
                    confidence=74.0,
                    description="Quadrants exhibit disproportionate blur/noise gradients, characteristic of spliced components.",
                    technical_detail=f"Quadrant variance ratio: {noise_results.get('quadrant_variance_ratio')}"
                )
            )

        if "Moderate" in str(noise_results.get("synthetic_texture_indicators", "")):
            indicators.append(
                ManipulationIndicator(
                    type="Synthetic / AI Generation Pattern",
                    severity="Medium",
                    confidence=70.0,
                    description=f"Texture smoothing and high-frequency density indicate AI generation patterns.",
                    technical_detail=str(noise_results.get("synthetic_texture_indicators"))
                )
            )

        # 6. Overall forensic assessment
        high_sev = sum(1 for ind in indicators if ind.severity == "High")
        med_sev = sum(1 for ind in indicators if ind.severity == "Medium")

        if high_sev >= 1 or med_sev >= 2:
            status = "Contradicted"  # Manipulated / Inauthentic
            confidence = 82.0
            overall_assessment = "Indicators of Digital Manipulation / Post-Processing Detected"
            decision_explanation = (
                f"Forensic evaluation identified multiple signs of digital intervention or synthesis, "
                f"including {', '.join([i.type for i in indicators])}. While not definitive proof in isolation, "
                f"the convergence of metadata and compression anomalies warrants high scrutiny."
            )
        elif med_sev == 1:
            status = "Mixed Evidence"
            confidence = 65.0
            overall_assessment = "Inconclusive / Isolated Compression Variance"
            decision_explanation = (
                f"An isolated anomaly was recorded ({indicators[0].type}). "
                f"This may stem from standard social media recompression or mild filtering rather than malicious fabrication."
            )
        else:
            status = "Supported"  # Preserved integrity
            confidence = 84.0
            overall_assessment = "Consistent Forensic Integrity (No Anomalous Splices Detected)"
            decision_explanation = (
                f"The image demonstrates uniform error level distribution, natural camera frequency response, "
                f"and cohesive noise gradients across all inspected regions."
            )

        # OCR claim analysis if text present
        extracted_claims = []
        if ocr_results.get("has_text"):
            raw_claims = claim_extraction_service.extract_claims(ocr_results.get("extracted_text"))
            extracted_claims = [c.dict() for c in raw_claims]

        verification_id = f"VER-IMG-{uuid.uuid4().hex[:8].upper()}"

        return {
            "verification_id": verification_id,
            "user_id": user_id,
            "submission_type": "image",
            "title": f"Image Forensic Analysis: {original_filename}",
            "original_filename": original_filename,
            "image_url": f"/uploads/media/{os.path.basename(file_path)}",
            "status": status,
            "confidence_score": confidence,
            "overall_assessment": overall_assessment,
            "decision_explanation": decision_explanation,
            "file_metadata": {
                "format": format_name,
                "dimensions": f"{width} x {height}",
                "color_mode": color_mode,
                "file_size_kb": file_size_kb
            },
            "exif_analysis": exif_results,
            "ela_analysis": ela_results,
            "noise_analysis": noise_results,
            "ocr_analysis": ocr_results,
            "extracted_claims": extracted_claims,
            "manipulation_indicators": [i.dict() for i in indicators],
            "limitations": [
                "Error Level Analysis (ELA) illustrates compression variance, not absolute synthetic origin.",
                "Social media platforms regularly re-encode images and strip EXIF, which can mimic tampering artifacts.",
                "Forensic metrics should be considered in tandem with corroborated reverse-search evidence."
            ],
            "created_at": None
        }

image_forensics_service = ImageForensicsService()
