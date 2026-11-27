from typing import List
from app.ai_models.text_nlp import nlp_engine
from app.models.verification import ClaimItem

class ClaimExtractionService:
    def extract_claims(self, text: str) -> List[ClaimItem]:
        raw_claims = nlp_engine.extract_claims(text)
        claim_items = []
        for i, c in enumerate(raw_claims):
            claim_items.append(
                ClaimItem(
                    id=c["id"],
                    text=c["text"],
                    status="Insufficient Evidence",  # Updated after evidence matching
                    confidence=85.0 if c.get("is_strong_assertion") else 70.0,
                    subject=c.get("subject"),
                    predicate=c.get("predicate"),
                    reasoning="Extracted as a verifiable factual proposition."
                )
            )
        return claim_items

claim_extraction_service = ClaimExtractionService()
