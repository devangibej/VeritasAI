import uuid
from typing import Dict, Any, List
import httpx
from bs4 import BeautifulSoup
from app.ai_models.text_nlp import nlp_engine
from app.services.claim_extraction_service import claim_extraction_service
from app.services.evidence_retrieval_service import evidence_service
from app.models.verification import ClaimItem, VerificationReportModel

class TextAnalysisService:
    def __init__(self):
        pass

    async def extract_url_content(self, url: str) -> str:
        """Fetches and parses main textual article body from a given URL."""
        try:
            headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) VeritasAI-Research/2.0"}
            async with httpx.AsyncClient(timeout=6.0, follow_redirects=True) as client:
                resp = await client.get(url, headers=headers)
                if resp.status_code == 200:
                    soup = BeautifulSoup(resp.text, 'html.parser')
                    # Remove scripts, styles, navs
                    for tag in soup(["script", "style", "nav", "footer", "header", "aside"]):
                        tag.extract()
                    paragraphs = soup.find_all('p')
                    text = " ".join([p.get_text().strip() for p in paragraphs if len(p.get_text().strip()) > 25])
                    return text[:4000] if text else soup.get_text()[:2500]
        except Exception:
            pass
        return ""

    async def analyze_text(self, content: str, source_url: str = None, user_id: str = "guest") -> Dict[str, Any]:
        """
        Executes full multimodal textual fact-checking pipeline.
        """
        original_text = content.strip()
        if source_url and not original_text:
            url_text = await self.extract_url_content(source_url)
            if url_text:
                original_text = url_text

        # 1. NLP and linguistic analysis
        sensationalism = nlp_engine.analyze_sensationalism(original_text)
        sentiment_data = nlp_engine.analyze_sentiment_and_subjectivity(original_text)
        entities = nlp_engine.extract_named_entities(original_text)

        # 2. Extract specific claims
        extracted_claims: List[ClaimItem] = claim_extraction_service.extract_claims(original_text)

        # 3. Retrieve evidence for primary claim / text
        primary_query = extracted_claims[0].text if extracted_claims else original_text[:120]
        supporting_ev, contradicting_ev = await evidence_service.search_evidence(primary_query)

        # 4. Stance determination and classification logic
        # Categories: Supported, Contradicted, Mixed Evidence, Insufficient Evidence
        n_supp = len(supporting_ev)
        n_contr = len(contradicting_ev)

        # Quality scoring
        avg_supp_cred = sum(e.credibility_score for e in supporting_ev) / max(1, n_supp)
        avg_contr_cred = sum(e.credibility_score for e in contradicting_ev) / max(1, n_contr)

        # Decision rules
        if n_contr > 0 and n_supp == 0:
            status = "Contradicted"
            confidence = min(96.0, max(75.0, avg_contr_cred * 0.95))
            decision_explanation = (
                f"The core claims are refuted by reputable fact-checking bodies and established authorities. "
                f"Contradicting evidence indicates significant inaccuracies or fabricated premises without verifiable corroboration."
            )
        elif n_supp > 0 and n_contr == 0:
            status = "Supported"
            confidence = min(95.0, max(70.0, avg_supp_cred * 0.92))
            decision_explanation = (
                f"The claims align with documented reporting and established institutional sources. "
                f"Cross-referencing confirmed the primary factual assertions."
            )
        elif n_supp > 0 and n_contr > 0:
            status = "Mixed Evidence"
            confidence = 68.0
            decision_explanation = (
                f"Evidence is divided: certain elements are grounded in factual records while others contain unsupported interpretations, "
                f"exaggerations, or disputed assertions."
            )
        else:
            status = "Insufficient Evidence"
            confidence = 45.0
            decision_explanation = (
                f"No conclusive corroborating or refuting evidence could be verified from primary reputable archives. "
                f"Note: This does NOT imply the statement is false; rather, formal empirical data is insufficient at this time."
            )

        # Update per-claim stance based on findings
        for c in extracted_claims:
            c.status = status
            c.confidence = confidence
            if status == "Contradicted":
                c.reasoning = "Contradicted by verified authoritative archives."
            elif status == "Supported":
                c.reasoning = "Corroborated by independent news/scientific sources."
            elif status == "Mixed Evidence":
                c.reasoning = "Partial alignment with conflicting context detected."
            else:
                c.reasoning = "Insufficient reference records to decisively prove or disprove."

        # Compile report
        verification_id = f"VER-TXT-{uuid.uuid4().hex[:8].upper()}"
        
        limitations = [
            "Linguistic sentiment analysis assesses rhetoric and tone, not absolute ground truth.",
            "Evidence matching relies on indexed digital repositories; obscure local events may require manual ground reporting.",
            "Low confidence indicates evidentiary sparsity rather than definitive deceit."
        ]

        report = {
            "verification_id": verification_id,
            "user_id": user_id,
            "submission_type": "text",
            "title": (extracted_claims[0].text[:80] + "...") if extracted_claims else original_text[:80],
            "original_content": original_text,
            "source_url": source_url,
            "status": status,
            "confidence_score": confidence,
            "sentiment": sentiment_data["sentiment"],
            "objectivity_score": sentiment_data["objectivity_score"],
            "sensationalism_index": sensationalism["sensationalism_score"],
            "sensationalism_category": sensationalism["category"],
            "detected_triggers": sensationalism["detected_triggers"],
            "extracted_claims": [c.dict() for c in extracted_claims],
            "named_entities": entities,
            "supporting_evidence": [e.dict() for e in supporting_ev],
            "contradicting_evidence": [e.dict() for e in contradicting_ev],
            "decision_explanation": decision_explanation,
            "limitations": limitations,
            "created_at": None  # Assigned by database manager
        }

        return report

text_analysis_service = TextAnalysisService()
