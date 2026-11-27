import os
import uuid
from typing import Dict, Any, List
from app.ai_models.video_temporal import video_analyzer
from app.models.verification import ManipulationIndicator

class VideoAnalysisService:
    def __init__(self):
        pass

    async def analyze_video(self, file_path: str, original_filename: str, user_id: str = "guest") -> Dict[str, Any]:
        """
        Executes video forensics: frame extraction, face detection, temporal consistency, deepfake risk timeline.
        """
        temporal_results = video_analyzer.analyze_video(file_path)
        if not temporal_results.get("success"):
            return {
                "error": temporal_results.get("error", "Failed to process video file."),
                "status": "Insufficient Evidence"
            }

        deepfake_prob = temporal_results.get("deepfake_probability", 0.0)
        temporal_score = temporal_results.get("temporal_consistency_score", 100.0)

        indicators: List[ManipulationIndicator] = []

        if deepfake_prob > 60:
            indicators.append(
                ManipulationIndicator(
                    type="Facial Region Synthesis / Warp Anomaly",
                    severity="High",
                    confidence=deepfake_prob,
                    description="Facial boundary gradients and texture frequencies diverge from natural motion frames.",
                    technical_detail="Elevated boundary Laplacian mismatch in detected face ROIs."
                )
            )

        if temporal_score < 70:
            indicators.append(
                ManipulationIndicator(
                    type="Inter-Frame Temporal Flicker",
                    severity="Medium",
                    confidence=round(100.0 - temporal_score, 1),
                    description="Structural discontinuity observed between consecutive video frames.",
                    technical_detail="Substantial optical flow variance across keyframe intervals."
                )
            )

        # Status categorization
        if deepfake_prob > 65:
            status = "Contradicted"  # Highly manipulated / Deepfake
            decision_explanation = (
                f"Multi-frame temporal inspection identified pronounced markers of facial replacement or synthetic re-enactment. "
                f"Facial boundaries exhibit spatial blending artifacts and temporal flickering across sequential frames."
            )
        elif deepfake_prob > 35:
            status = "Mixed Evidence"
            decision_explanation = (
                f"Analysis detected localized temporal variations and frame jitter. "
                f"However, heavy video compression or camera motion blur may contribute to these anomalies; results are non-definitive."
            )
        else:
            status = "Supported"  # Preserved organic continuity
            decision_explanation = (
                f"Natural biometric movement and cohesive temporal progression observed across all sampled keyframes. "
                f"No facial boundary splicing or synthesis artifacts detected."
            )

        verification_id = f"VER-VID-{uuid.uuid4().hex[:8].upper()}"

        return {
            "verification_id": verification_id,
            "user_id": user_id,
            "submission_type": "video",
            "title": f"Video Deepfake Analysis: {original_filename}",
            "original_filename": original_filename,
            "video_url": f"/uploads/media/{os.path.basename(file_path)}",
            "status": status,
            "confidence_score": round(max(deepfake_prob, 100.0 - deepfake_prob), 1),
            "overall_assessment": temporal_results.get("overall_assessment"),
            "decision_explanation": decision_explanation,
            "deepfake_probability": deepfake_prob,
            "temporal_consistency_score": temporal_score,
            "video_metadata": temporal_results.get("video_metadata"),
            "keyframes": temporal_results.get("keyframes", []),
            "timeline": temporal_results.get("timeline", []),
            "manipulation_indicators": [i.dict() for i in indicators],
            "limitations": [
                "Haar-cascade and optical flow metrics analyze structural indicators; high-res proprietary neural deepfakes may bypass superficial checks.",
                "High compression rates, fast panning, and low frame rates naturally induce temporal frame discrepancies.",
                "Audio-video phoneme alignment verification requires distinct high-fidelity vocal track separation."
            ],
            "created_at": None
        }

video_analysis_service = VideoAnalysisService()
deepfake_detection_service = video_analysis_service
