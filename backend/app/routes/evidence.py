from fastapi import APIRouter
from app.models.evidence import EvidenceSearchRequest, EvidenceSearchResponse
from app.services.evidence_retrieval_service import evidence_service, FACT_CHECK_ARCHIVE, DOMAIN_CREDIBILITY

router = APIRouter(prefix="/api/evidence", tags=["Evidence Retrieval"])

@router.post("/search", response_model=EvidenceSearchResponse)
async def search_evidence(req: EvidenceSearchRequest):
    supporting, contradicting = await evidence_service.search_evidence(req.query, limit=req.limit or 10)
    
    return EvidenceSearchResponse(
        query=req.query,
        total_found=len(supporting) + len(contradicting),
        supporting_evidence=supporting,
        contradicting_evidence=contradicting,
        neutral_evidence=[]
    )

@router.get("/sources")
async def get_trusted_sources():
    """
    Returns transparency directory of credible sources and their credibility rating index.
    """
    sources_list = []
    for domain, score in DOMAIN_CREDIBILITY.items():
        sources_list.append({
            "domain": domain,
            "credibility_score": score,
            "standards_compliance": "High (International Fact-Checking Network / Academic Standards)",
            "verification_tier": "Tier 1 Verified" if score >= 95 else "Tier 2 Standard Reference"
        })
    return {
        "total_sources": len(sources_list),
        "standards": "Poynter IFCN Code of Principles & Academic Peer-Review Index",
        "sources": sources_list
    }
