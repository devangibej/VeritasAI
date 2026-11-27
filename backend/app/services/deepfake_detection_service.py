# Modular Deepfake Detection Service Interface
from app.services.video_analysis_service import video_analysis_service

class DeepfakeDetectionService:
    def __init__(self):
        self.underlying_engine = video_analysis_service

    async def evaluate_deepfake_risk(self, video_path: str, original_filename: str, user_id: str = "guest"):
        return await self.underlying_engine.analyze_video(video_path, original_filename, user_id)

deepfake_service = DeepfakeDetectionService()
