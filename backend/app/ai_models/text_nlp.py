import re
from typing import Dict, List, Any

# Lexicons for linguistic forensics
CLICKBAIT_PATTERNS = [
    r"\b(shocking|unbelievable|you won't believe|miracle|magic cure|exposed|hidden truth|secret|bombshell|they don't want you to know)\b",
    r"\b(mainstream media is lying|banned everywhere|leaked tape|conspiracy|breakthrough cure|100% guaranteed)\b",
    r"\b(mind-blowing|urgent warning|share before it's deleted|destroy(s|ed)?)\b",
    r"!{2,}|\?{2,}",
    r"\b[A-Z]{4,}\b"  # ALL CAPS words
]

SUBJECTIVITY_MARKERS = [
    "obviously", "clearly", "undoubtedly", "evil", "disgraceful", "pathetic",
    "disaster", "horrific", "heroic", "flawless", "corrupt", "tyrant",
    "pure evil", "miracle", "monstrous", "blatant"
]

CREDIBILITY_INDICATORS = [
    "according to", "stated in a report", "published in", "peer-reviewed",
    "official statement", "data released by", "spokesperson confirmed",
    "university study", "clinical trial", "documented by"
]

class TextNLPAnalyzer:
    def __init__(self):
        pass

    def extract_claims(self, text: str) -> List[Dict[str, Any]]:
        # Clean text and split into sentences
        sentences = re.split(r'(?<=[.!?])\s+', text.strip())
        claims = []
        
        for i, sentence in enumerate(sentences):
            clean_s = sentence.strip()
            if len(clean_s) < 15:
                continue
            
            # Identify assertive factual structure
            has_verb = bool(re.search(r'\b(is|was|are|were|has|have|had|will|claimed|announced|stated|reported|found|caused|increased|decreased|killed|signed|passed)\b', clean_s, re.I))
            if not has_verb:
                continue

            # Identify subject and predicate roughly
            words = clean_s.split()
            subject = " ".join(words[:min(4, len(words))])
            predicate = " ".join(words[min(4, len(words)):])

            # Evaluate preliminary assertion tone
            is_strong_claim = bool(re.search(r'\b(all|none|never|always|proven|caused|invented|destroyed|banned)\b', clean_s, re.I))
            
            claims.append({
                "id": f"claim-{i+1}",
                "text": clean_s,
                "subject": subject,
                "predicate": predicate,
                "is_strong_assertion": is_strong_claim,
                "word_count": len(words)
            })

        if not claims and text.strip():
            claims.append({
                "id": "claim-1",
                "text": text.strip(),
                "subject": "Core Statement",
                "predicate": "Analyzed text",
                "is_strong_assertion": True,
                "word_count": len(text.strip().split())
            })

        return claims[:6]  # Top candidate claims

    def analyze_sensationalism(self, text: str) -> Dict[str, Any]:
        text_lower = text.lower()
        matches = []
        for pattern in CLICKBAIT_PATTERNS:
            found = re.findall(pattern, text_lower)
            if found:
                for match in found:
                    if isinstance(match, tuple):
                        matches.extend([m for m in match if m])
                    else:
                        matches.append(match)

        caps_words = re.findall(r'\b[A-Z]{3,}\b', text)
        exclamations = text.count("!")

        # Calculate index (0 to 100)
        score = min(100.0, (len(matches) * 14.0) + (len(caps_words) * 6.0) + (exclamations * 8.0))
        
        category = "Objective & Factual"
        if score > 70:
            category = "Highly Sensationalized / Hyperbolic"
        elif score > 40:
            category = "Moderately Sensationalized"
        elif score > 20:
            category = "Mild Emotional Triggers"

        return {
            "sensationalism_score": round(score, 1),
            "category": category,
            "detected_triggers": list(set(matches))[:8],
            "capitalized_words": caps_words[:5],
            "punctuation_intensity": exclamations
        }

    def analyze_sentiment_and_subjectivity(self, text: str) -> Dict[str, Any]:
        text_lower = text.lower()
        
        subj_count = sum(1 for w in SUBJECTIVITY_MARKERS if w in text_lower)
        cred_count = sum(1 for phrase in CREDIBILITY_INDICATORS if phrase in text_lower)
        
        positive_words = ["benefit", "recovery", "success", "effective", "safe", "verified", "progress", "peace", "agreement"]
        negative_words = ["danger", "death", "collapse", "crisis", "fraud", "scam", "corrupt", "failure", "hoax", "conspiracy", "hazard"]
        
        pos = sum(1 for w in positive_words if w in text_lower)
        neg = sum(1 for w in negative_words if w in text_lower)
        
        if pos > neg + 1:
            sentiment = "Positive / Optimistic"
        elif neg > pos + 1:
            sentiment = "Negative / Alarmist"
        else:
            sentiment = "Neutral / Analytical"

        subjectivity_ratio = min(1.0, (subj_count * 0.2) + 0.1)
        objectivity_score = round((1.0 - subjectivity_ratio) * 100, 1)

        return {
            "sentiment": sentiment,
            "objectivity_score": objectivity_score,
            "subjectivity_ratio": round(subjectivity_ratio, 2),
            "credibility_markers_count": cred_count
        }

    def extract_named_entities(self, text: str) -> List[Dict[str, str]]:
        entities = []
        
        # Detect capitalized proper names (Person / Org / Location heuristics)
        proper_names = re.findall(r'\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b', text)
        stop_words = {"The", "This", "That", "There", "When", "What", "How", "In", "On", "At", "According", "It"}
        
        # Common known organizations & agencies
        org_keywords = {"NASA", "WHO", "CDC", "FDA", "FBI", "CIA", "UN", "NATO", "EU", "Google", "Microsoft", "Meta", "OpenAI", "Reuters", "Associated Press", "BBC", "CNN"}
        
        for name in set(proper_names):
            if name in stop_words or len(name) < 3:
                continue
            
            ent_type = "Entity"
            if name in org_keywords or any(k in name for k in ["Organization", "Agency", "Department", "University", "Hospital", "Institute", "Group"]):
                ent_type = "Organization"
            elif any(k in name for k in ["President", "Dr.", "Minister", "Governor", "Senator", "CEO"]) or len(name.split()) == 2:
                ent_type = "Person / Official"
            elif any(k in name for k in ["United States", "China", "India", "Russia", "Ukraine", "London", "Washington", "Geneva", "Paris"]):
                ent_type = "Geopolitical Entity"
            
            entities.append({
                "entity": name,
                "type": ent_type
            })

        # Numerical & date entities
        numbers = re.findall(r'\b(?:\$\d+(?:\.\d+)?|\d+%\b|\d+(?:,\d+)*(?:\.\d+)?\s*(?:million|billion|trillion|people|cases|deaths|dollars))\b', text, re.I)
        for num in set(numbers):
            entities.append({
                "entity": num,
                "type": "Quantitative Claim"
            })

        return entities[:10]

nlp_engine = TextNLPAnalyzer()
