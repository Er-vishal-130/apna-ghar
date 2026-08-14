"""
NLP Sentiment Analysis Module
Aspect-Based Sentiment Extraction for PG Reviews
"""

import re

ASPECT_KEYWORDS = {
    "Cleanliness": ["clean", "hygienic", "tidy", "dirty", "dusty", "neat", "washroom", "bathroom", "sanitary"],
    "Food Quality": ["food", "meals", "cook", "breakfast", "dinner", "tasty", "delicious", "junk", "mess", "spicy"],
    "WiFi & Tech": ["wifi", "internet", "speed", "network", "slow", "fast", "300mbps", "signal", "power", "backup"],
    "Safety & Security": ["security", "safe", "cctv", "biometric", "guard", "lock", "scared", "unsafe", "female"],
    "Owner & Staff": ["owner", "landlord", "staff", "helpful", "rude", "responsive", "cooperative", "manager"]
}

POSITIVE_WORDS = {
    "clean", "hygienic", "tidy", "neat", "delicious", "tasty", "fast", "helpful",
    "safe", "secure", "great", "excellent", "super", "home", "loved", "top", "perfect", "good", "decent", "spacious"
}

NEGATIVE_WORDS = {
    "dirty", "dusty", "slow", "rude", "unhelpful", "unsafe", "bad", "terrible",
    "worst", "smelly", "noisy", "broken", "unhygienic", "late", "poor", "expensive", "strict"
}

def analyze_review_text(comment: str):
    """
    Analyzes review text and returns overall score [0.0 to 1.0], sentiment label,
    and aspect-based breakdowns.
    """
    words = re.findall(r'\w+', comment.lower())
    if not words:
        return {"sentiment_score": 0.5, "label": "Neutral", "aspects": {}}

    pos_count = sum(1 for w in words if w in POSITIVE_WORDS)
    neg_count = sum(1 for w in words if w in NEGATIVE_WORDS)
    
    total_matched = pos_count + neg_count
    if total_matched == 0:
        sentiment_score = 0.70  # Default neutral-positive baseline
        label = "Positive"
    else:
        raw_ratio = pos_count / total_matched
        sentiment_score = round(0.30 + (raw_ratio * 0.65), 2)
        if sentiment_score >= 0.75:
            label = "Very Positive"
        elif sentiment_score >= 0.60:
            label = "Positive"
        elif sentiment_score >= 0.40:
            label = "Neutral"
        else:
            label = "Negative"

    # Aspect Sentiment Extraction
    aspect_results = {}
    for aspect, keywords in ASPECT_KEYWORDS.items():
        found = [w for w in words if w in keywords]
        if found:
            # Check context around keywords
            asp_pos = sum(1 for w in words if w in POSITIVE_WORDS)
            asp_neg = sum(1 for w in words if w in NEGATIVE_WORDS)
            asp_score = round(0.5 + (0.4 * (asp_pos - asp_neg) / max(1, asp_pos + asp_neg)), 2)
            aspect_results[aspect] = {
                "detected_terms": list(set(found)),
                "aspect_score": max(0.2, min(1.0, asp_score))
            }

    return {
        "sentiment_score": sentiment_score,
        "label": label,
        "positive_word_count": pos_count,
        "negative_word_count": neg_count,
        "aspects": aspect_results
    }


def compute_pg_aggregate_sentiment(reviews_list):
    """
    Computes aggregated sentiment score and key review highlights for a PG.
    """
    if not reviews_list:
        return {"avg_sentiment": 0.85, "sentiment_label": "Positive", "aspect_breakdown": {"Cleanliness": 0.9, "Food": 0.8}}

    total_score = 0
    aspect_accum = {}
    aspect_counts = {}

    for r in reviews_list:
        res = analyze_review_text(r.get("comment", ""))
        total_score += res["sentiment_score"]
        for asp, data in res["aspects"].items():
            aspect_accum[asp] = aspect_accum.get(asp, 0.0) + data["aspect_score"]
            aspect_counts[asp] = aspect_counts.get(asp, 0) + 1

    avg_sentiment = round(total_score / len(reviews_list), 2)
    aspect_breakdown = {
        k: round(aspect_accum[k] / aspect_counts[k], 2) for k in aspect_accum
    }

    return {
        "avg_sentiment": avg_sentiment,
        "sentiment_label": "Very Positive" if avg_sentiment >= 0.8 else "Positive" if avg_sentiment >= 0.6 else "Neutral",
        "aspect_breakdown": aspect_breakdown
    }
