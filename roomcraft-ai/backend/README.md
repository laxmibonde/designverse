# 🔧 RoomCraft AI — Backend (100% Free)

FastAPI + MongoDB backend. **Zero paid APIs required.**
All "AI" features are implemented with rule-based Python logic.

---

## 🚀 Quick Start

```bash
cd backend

# 1. Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Copy env file (no API keys needed!)
cp .env.example .env
# Only change SECRET_KEY and MONGODB_URI if needed

# 4. Start MongoDB (if local)
mongod --dbpath ./data/db
# Or use MongoDB Atlas free tier: https://www.mongodb.com/cloud/atlas/register

# 5. Run the server
uvicorn main:app --reload --port 8000
```

API docs: **http://localhost:8000/docs**

---

## ✅ Free Features

| Feature | How it works (no API) |
|---|---|
| Amazon dimensions | httpx scraping + BeautifulSoup parsing |
| Dimension fallback | Keyword lookup table (200+ furniture types) |
| Layout suggestions | Rule engine: checks coverage, style, item count |
| Auto-layout | Pre-defined templates scaled to your room size |
| Fit score | Pure math: area coverage vs 45% ideal |
| Auth | bcrypt + JWT (all local) |
| Storage | MongoDB (free local or Atlas free tier) |

---

## 📁 Structure

```
backend/
├── main.py                     # FastAPI app entry point
├── config.py                   # Settings (no paid keys needed)
├── requirements.txt
├── .env.example
│
├── routes/
│   ├── auth.py                 # signup / login / me
│   ├── room.py                 # CRUD rooms
│   ├── design.py               # save/load furniture layouts
│   └── product.py              # parse Amazon + suggestions + auto-layout
│
├── services/
│   ├── amazon_scraper.py       # httpx + BeautifulSoup (free scraping)
│   ├── dimension_parser.py     # clean dimensions → cm
│   ├── ai_engine.py            # rule-based suggestions + layouts (FREE)
│   └── layout_engine.py        # fit score, collision, snap helpers
│
├── models/                     # Pydantic schemas
├── database/db.py              # Motor async MongoDB
└── utils/                      # JWT, bcrypt, unit converter, validators
```

---

## 📡 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/signup` | Register |
| POST | `/auth/login` | Login → JWT |
| GET | `/auth/me` | Current user |
| GET | `/room` | List rooms |
| POST | `/room` | Create room |
| PUT | `/room/{id}` | Update room |
| DELETE | `/room/{id}` | Delete room |
| GET | `/design/{room_id}` | Get design |
| PUT | `/design/{room_id}` | Save design |
| GET | `/design/{room_id}/score` | Fit score |
| POST | `/product/parse` | Amazon URL → dimensions |
| POST | `/product/suggestions` | Layout tips (free) |
| POST | `/product/auto-layout` | Auto-layout (free) |
| GET | `/health` | Health check |

---

## 🗄️ MongoDB — Free Options

**Local:** Install MongoDB Community Edition (free)
**Cloud:** MongoDB Atlas free tier — 512 MB, no credit card needed
  → https://www.mongodb.com/cloud/atlas/register

Set `MONGODB_URI` in `.env` to your connection string.
