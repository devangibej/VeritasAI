from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field
from app.models.evidence import EvidenceItem

class ClaimItem(BaseModel):
    id: str
    text: str
    status: str  # Supported, Contradicted, Mixed Evidence, Insufficient Evidence
    confidence: float
    subject: Optional[str] = None
    predicate: Optional[str] = None
    reasoning: str

class TextAnalysisRequest(BaseModel):
    content: str = Field(..., min_length=3, description="Text, article, headline, or claim")
    source_url: Optional[str] = None
    mode: Optional[str] = "comprehensive"  # "quick", "comprehensive"

class ManipulationIndicator(BaseModel):
    type: str  # e.g., "ELA Inconsistency", "EXIF Modification", "Noise Anomaly", "Facial Warp"
    severity: str  # "Low", "Medium", "High", "Critical"
    confidence: float
    description: str
    technical_detail: Optional[str] = None

class VerificationReportModel(BaseModel):
    verification_id: str
    user_id: Optional[str] = "guest"
    submission_type: str  # "text" | "image" | "video"
    title: str
    original_content: str
    source_url: Optional[str] = None
    status: str  # Supported, Contradicted, Mixed Evidence, Insufficient Evidence
    confidence_score: float  # 0.0 to 100.0
    sentiment: Optional[str] = None
    sensationalism_index: Optional[float] = None
    extracted_claims: List[ClaimItem] = []
    manipulation_indicators: List[ManipulationIndicator] = []
    supporting_evidence: List[EvidenceItem] = []
    contradicting_evidence: List[EvidenceItem] = []
    decision_explanation: str
    limitations: List[str] = []
    forensics_artifacts: Dict[str, Any] = {}
    created_at: str
