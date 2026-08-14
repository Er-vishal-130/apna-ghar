"""
FastAPI Microservice Entrypoint for AI Recommendation & Streaming Pipeline
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

from app.data_store import SEED_PGS
from app.recommender import rank_pgs_hybrid
from app.nlp_sentiment import analyze_review_text, compute_pg_aggregate_sentiment
from app.stream_engine import stream_engine
from app.analytics import get_historical_analytics_dashboard

app = FastAPI(
    title="SmartStays AI & Data Streaming Microservice",
    description="Hybrid Recommendation System (Content-Based + Collaborative + Aspect Sentiment) + Live Stream Generator",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RecommendRequest(BaseModel):
    user_id: Optional[str] = "usr_tenant_1"
    budget: Optional[int] = 10000
    max_distance: Optional[float] = 5.0
    gender_policy: Optional[str] = "Any"
    req_wifi: Optional[bool] = True
    req_ac: Optional[bool] = False
    req_food: Optional[bool] = True
    req_power: Optional[bool] = True
    city: Optional[str] = None
    query: Optional[str] = None
    sort_by: Optional[str] = "match"

class ReviewAnalyzeRequest(BaseModel):
    comment: str

class AddPGRequest(BaseModel):
    name: str
    locality: str
    city: str
    price_monthly: int
    sharing_type: str
    gender_policy: str
    food_included: bool
    distance_km: float
    owner_name: str
    owner_phone: str
    amenities: List[str]

@app.get("/")
def root():
    return {"service": "SmartStays AI Microservice", "status": "ONLINE", "version": "2.0.0"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "python-fastapi-ai"}

@app.get("/pgs")
def get_all_pgs(city: Optional[str] = None):
    if city and city != "All Cities":
        filtered = [pg for pg in SEED_PGS if pg["city"].lower() == city.lower()]
        return {"count": len(filtered), "pgs": filtered}
    return {"count": len(SEED_PGS), "pgs": SEED_PGS}

@app.post("/pgs/add")
def add_new_pg(payload: AddPGRequest):
    new_id = f"pg-{100 + len(SEED_PGS) + 1}"
    new_pg = {
        "id": new_id,
        "name": payload.name,
        "locality": payload.locality,
        "city": payload.city,
        "lat": 12.93 + (len(SEED_PGS) * 0.01),
        "lng": 77.62 + (len(SEED_PGS) * 0.01),
        "price_monthly": payload.price_monthly,
        "sharing_type": payload.sharing_type,
        "gender_policy": payload.gender_policy,
        "food_included": payload.food_included,
        "distance_km": payload.distance_km,
        "safety_rating": 4.8,
        "amenities": payload.amenities,
        "occupancy_rate": 80,
        "total_beds": 30,
        "available_beds": 8,
        "images": ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80"],
        "owner_name": payload.owner_name,
        "owner_phone": payload.owner_phone,
        "reviews": [{"user": "New Tenant", "rating": 5.0, "comment": "Brand new listed property!", "date": "2026-08-14"}]
    }
    SEED_PGS.append(new_pg)
    return {"message": "New PG Property Listed Successfully", "pg": new_pg}

@app.post("/recommend")
def recommend_pgs(payload: RecommendRequest):
    pg_list = list(SEED_PGS)
    
    if payload.query:
        q = payload.query.lower()
        pg_list = [
            pg for pg in pg_list 
            if q in pg["name"].lower() or q in pg["locality"].lower() or q in pg["city"].lower()
            or any(q in am.lower() for am in pg.get("amenities", []))
        ]

    if payload.city and payload.city != "All Cities":
        pg_list = [pg for pg in pg_list if pg["city"].lower() == payload.city.lower()]

    if not pg_list:
        pg_list = list(SEED_PGS)

    ranked = rank_pgs_hybrid(pg_list, payload.dict())
    return {
        "user_id": payload.user_id,
        "recommendation_count": len(ranked),
        "recommendations": ranked
    }

@app.post("/sentiment/analyze")
def analyze_single_review(payload: ReviewAnalyzeRequest):
    return analyze_review_text(payload.comment)

@app.get("/stream/tick")
def get_live_tick():
    return stream_engine.generate_live_tick()

@app.get("/stream/recent")
def get_recent_stream_ticks(limit: int = 15):
    return stream_engine.get_recent_stream(limit=limit)

@app.get("/analytics/dashboard")
def get_analytics():
    return get_historical_analytics_dashboard()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
