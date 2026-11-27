from typing import Optional, List
from pydantic import BaseModel

class EvidenceItem(BaseModel):
    id: str
    title: str
    source_name: str
    source_url: str
    publication_date: Optional[str] = None
    snippet: str
    classification: str  # "Supporting" | "Contradicting" | "Neutral"
    credibility_score: float  # 0 to 100
    fact_check_badge: Optional[str] = None  # e.g. "Verified News", "Peer-Reviewed", "Fact Check Organization"

class EvidenceSearchRequest(BaseModel):
    query: str
    domain: Optional[str] = None
    limit: Optional[int] = 10

class EvidenceSearchResponse(BaseModel):
    query: str
    total_found: int
    supporting_evidence: List[EvidenceItem]
    contradicting_evidence: List[EvidenceItem]
    neutral_evidence: List[EvidenceItem]
