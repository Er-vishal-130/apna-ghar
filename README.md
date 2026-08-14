# SmartStays: AI-Powered PG & Hostel Recommendation Platform with Dual-Stream Analytics

**B.Tech CSE Capstone Final Year Project (Production-Grade Architecture)**

---

## 🌟 Executive Summary & Innovation

SmartStays is an end-to-end microservices-based AI platform built to solve the PG/hostel discovery challenge for college students and working professionals. Unlike generic template projects, SmartStays implements a **Dual-Stream Lambda Architecture**:

1. **Real-Time Data Streaming Engine (WebSocket / Socket.io):** Ingests live dynamic price fluctuations (surge/discount ticks), instant bed availability changes, clickstream search velocity, and live tenant feedback.
2. **Historical Data Warehouse & Analytics Engine:** Processes 12-month historical rent trends, locality demand vs. supply heatmaps, and aspect-based review sentiment distribution.
3. **Hybrid AI Recommendation Engine (Content + Collaborative + NLP):**
   - **Content-Based Filtering:** Cosine similarity calculation across normalized feature vectors (price, distance to college/tech park, amenities, gender policy, safety score).
   - **Collaborative Filtering:** Latent user-item interaction matrix factorization predicting tenant preference probabilities.
   - **Aspect-Based NLP Review Sentiment:** Analyzes review texts to evaluate aspect polarities (Cleanliness, Food, WiFi, Security, Landlord Responsiveness).
   - **Explainable AI (XAI) Inspector:** Provides transparent mathematical breakdowns (`content_match_pct`, `collaborative_sim`, `sentiment_score`) for every recommendation.

---

## 🛠️ Tech Stack & Microservices

| Layer | Technologies Used | Key Responsibilities |
|---|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Leaflet / Mapbox, Recharts, Socket.io-client, Lucide Icons | Responsive Glassmorphism UI, Dual Grid/Map View, Live Stream Ticker, Real-time Tenant-Owner Chat, Analytics Charts, XAI Inspector Modal |
| **Backend Gateway** | Node.js, Express.js, Socket.io, JWT Authentication, Redis Cache Store | REST API Gateway, Auth, Socket.io real-time chat & stream relay, Redis caching with TTL & hit stats |
| **AI & Data Microservice** | Python 3 border, FastAPI, Uvicorn, Scikit-learn logic, Custom Matrix Math | Hybrid recommendation pipeline, Aspect-based NLP sentiment analyzer, Live stream tick generator, Historical trend aggregator |

---

## 🚀 How to Run the Project

### Quick Launcher (Windows)
Double-click `start_all.bat` in the project root directory:
```cmd
C:\Users\visha\.gemini\antigravity\scratch\pg-recommendation-system\start_all.bat
```

### Manual Service Launch

1. **Start Python AI Service (Port 8000):**
   ```bash
   cd ai_service
   py -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
   ```

2. **Start Node Gateway & Socket Server (Port 5000):**
   ```bash
   cd backend
   npm start
   ```

3. **Start React Frontend (Port 3000):**
   ```bash
   cd frontend
   npm run dev
   ```

---

## 🎓 B.Tech Project Viva Q&A Guide

### Q1: What makes your PG Recommendation system different from basic projects?
*Answer:* Most college projects rely on simple SQL `WHERE price < 8000` queries. SmartStays uses a **Hybrid AI Pipeline** combining **Cosine Similarity** on normalized multi-dimensional feature vectors, **Matrix Factorization** for collaborative user similarity, **Aspect-Based Sentiment Analysis** on reviews, and **Real-Time Data Streaming** via WebSockets for dynamic pricing and live room availability.

### Q2: How does the Explainable AI (XAI) feature work?
*Answer:* Every recommendation outputs a decomposed mathematical score:
$$\text{Hybrid Score} = 0.45 \times S_{\text{content}} + 0.35 \times S_{\text{collab}} + 0.20 \times S_{\text{sentiment}}$$
The UI features a dedicated XAI inspector modal that shows tenants exact percentages for feature similarity, user vector distance, and aspect sentiment breakdown.

---

## 📁 Directory Structure

```
pg-recommendation-system/
├── start_all.bat             # One-click Windows multi-service launcher
├── README.md                 # Complete B.Tech documentation
├── ai_service/               # Python FastAPI Microservice (Port 8000)
│   ├── app/
│   │   ├── main.py           # FastAPI endpoints
│   │   ├── recommender.py    # Hybrid Content + Collaborative engine
│   │   ├── nlp_sentiment.py  # Aspect-based sentiment analysis
│   │   ├── stream_engine.py  # Real-time event stream generator
│   │   ├── analytics.py      # Historical rent & heatmap analytics
│   │   └── data_store.py     # Seeded PG listings & historical trends
├── backend/                  # Node.js + Express API Gateway (Port 5000)
│   ├── src/
│   │   ├── server.js         # Entry point & Express routes
│   │   ├── middleware/       # JWT Auth & Redis Cache store
│   │   ├── controllers/      # Auth, PG, Booking, Chat controllers
│   │   └── services/         # Socket.io real-time chat & stream service
└── frontend/                 # React 18 + Vite + Tailwind UI (Port 3000)
    ├── src/
    │   ├── components/       # Navbar, StreamTicker, PGCard, MapView, AIExplainModal, ChatWidget
    │   ├── pages/            # DiscoveryPage, AnalyticsPage, OwnerDashboard
    │   ├── context/          # AppContext global state & Socket listener
    │   ├── App.jsx
    │   └── main.jsx
```
