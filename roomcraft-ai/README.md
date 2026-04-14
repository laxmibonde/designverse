# 🏠 RoomCraft AI — Full Stack (100% Free)

> AI-powered virtual furniture testing platform.
> Design your room in 3D, import Amazon products, get layout suggestions.
> **Zero paid APIs. No credit card. No Anthropic. No OpenAI.**

---

## ⚡ Start in 3 commands

```bash
# Terminal 1 — Backend
cd backend && python -m venv venv && source venv/bin/activate
pip install -r requirements.txt && cp .env.example .env
uvicorn main:app --reload --port 8000

# Terminal 2 — Frontend
cd frontend && npm install && npm run dev
```

Open **http://localhost:3000**

---

## ✅ What's free and how

| Feature | Method |
|---|---|
| Room designer (2D + 3D) | Pure React + SVG |
| Furniture library (20 items) | Local constants |
| Amazon URL parsing | Free web scraping (httpx + BeautifulSoup) |
| Layout suggestions | Rule-based Python engine |
| Auto-layout | Pre-built templates scaled to room size |
| Fit score | Math formula (area coverage) |
| User accounts | JWT + bcrypt (all local) |
| Data storage | MongoDB free (local or Atlas free tier) |

---

## 🗄️ Free MongoDB options

**Option A — Local:** Download MongoDB Community (free)
**Option B — Cloud:** [MongoDB Atlas free tier](https://www.mongodb.com/cloud/atlas/register) (512 MB, no credit card)

Set `MONGODB_URI=mongodb+srv://...` in `backend/.env`

---

## 🛠 Stack

| | Tech |
|---|---|
| Frontend | React 18 + Vite |
| 3D View | Isometric SVG renderer |
| Backend | FastAPI (Python 3.11+) |
| Database | MongoDB (Motor async) |
| Auth | JWT + bcrypt (local) |
| Scraping | httpx + BeautifulSoup (free) |
| "AI" | Rule-based Python logic (free) |
