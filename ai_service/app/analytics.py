"""
Historical Data Analytics Module
Computes 12-Month Rent Trends, Locality Heatmaps, Occupancy Rates, and AI Model Evaluation Metrics.
"""

from app.data_store import HISTORICAL_TRENDS, SEED_PGS

def get_historical_analytics_dashboard():
    """Returns complete historical data analytics payload for UI visualization."""
    
    # Model evaluation metrics (Simulated production metrics)
    model_metrics = {
        "rmse": 0.342,
        "precision_at_k": 0.915,
        "recall_at_k": 0.884,
        "ndcg_score": 0.941,
        "total_training_samples": 45200,
        "last_retrained": "2026-08-14 02:00:00"
    }

    # Locality rent statistics
    locality_stats = []
    for loc, prices in HISTORICAL_TRENDS["locations"].items():
        avg_p = sum(prices) // len(prices)
        locality_stats.append({
            "locality": loc,
            "avg_rent": avg_p,
            "min_rent": min(prices),
            "max_rent": max(prices),
            "yoy_growth_pct": round(((prices[-1] - prices[0]) / prices[0]) * 100, 1)
        })

    # Supply vs Demand heat map
    supply_demand = [
        {"locality": "Koramangala", "supply_beds": 140, "demand_queries": 480, "gap": "High Demand"},
        {"locality": "HSR Layout", "supply_beds": 90, "demand_queries": 320, "gap": "High Demand"},
        {"locality": "Whitefield", "supply_beds": 210, "demand_queries": 290, "gap": "Balanced"},
        {"locality": "Dera Gopipur", "supply_beds": 75, "demand_queries": 190, "gap": "High Demand"},
        {"locality": "Gurgaon CyberHub", "supply_beds": 80, "demand_queries": 260, "gap": "High Demand"},
        {"locality": "Gachibowli", "supply_beds": 160, "demand_queries": 220, "gap": "Balanced"}
    ]

    return {
        "historical_rent_months": HISTORICAL_TRENDS["months"],
        "historical_rent_locations": HISTORICAL_TRENDS["locations"],
        "historical_occupancy_rates": HISTORICAL_TRENDS["occupancy_rates"],
        "sentiment_distribution": HISTORICAL_TRENDS["sentiment_distribution"],
        "locality_stats": locality_stats,
        "supply_demand_heatmap": supply_demand,
        "model_evaluation_metrics": model_metrics
    }
