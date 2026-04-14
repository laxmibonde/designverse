"""
routes/product.py  (FREE VERSION — no paid APIs)
POST /product/parse           – scrape Amazon URL → dimensions (free)
POST /product/suggestions     – rule-based layout suggestions (free)
POST /product/auto-layout     – algorithmic room auto-layout (free)
GET  /product/cache/{hash}    – check dimension cache
"""
from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from motor.motor_asyncio import AsyncIOMotorDatabase
from pydantic import BaseModel
from datetime import datetime, timezone
from typing import Optional
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from database.db import get_db
from utils.dependencies import get_optional_user
from utils.validators import is_valid_amazon_url
from services.amazon_scraper import scrape_amazon_product
from services.dimension_parser import parse_and_enrich, url_hash
from services.ai_engine import (
    estimate_dimensions,
    get_layout_suggestions,
    generate_auto_layout,
    fit_score_commentary,
)

router = APIRouter(prefix="/product", tags=["product"])


# ── Request models ─────────────────────────────────────────────────────────────
class ParseRequest(BaseModel):
    url: str

class SuggestionsRequest(BaseModel):
    room_type: str = "Living Room"
    style:     str = "Modern"
    room_w:    float = 500
    room_d:    float = 400
    items:     list[dict] = []

class AutoLayoutRequest(BaseModel):
    room_type: str = "Living Room"
    style:     str = "Modern"
    room_w:    float = 500
    room_d:    float = 400


# ── Cache helpers ──────────────────────────────────────────────────────────────
async def _get_cached(url: str, db) -> Optional[dict]:
    doc = await db.products.find_one({"url_hash": url_hash(url)})
    if doc:
        doc.pop("_id", None)
        doc.pop("url_hash", None)
        return doc
    return None

async def _save_cache(url: str, product: dict, db):
    await db.products.update_one(
        {"url_hash": url_hash(url)},
        {"$set": {**product, "url_hash": url_hash(url), "created_at": datetime.now(timezone.utc)}},
        upsert=True,
    )


# ── Endpoints ──────────────────────────────────────────────────────────────────
@router.post("/parse")
async def parse_amazon(
    body: ParseRequest,
    background_tasks: BackgroundTasks,
    db: AsyncIOMotorDatabase = Depends(get_db),
    _user=Depends(get_optional_user),
):
    url = body.url.strip()

    # 1. Return from cache immediately
    cached = await _get_cached(url, db)
    if cached:
        return {**cached, "source": "cache"}

    product = None

    # 2. Try live scraping
    try:
        scraped = await scrape_amazon_product(url)
        product = parse_and_enrich(scraped)
    except Exception as scrape_err:
        # 3. Fallback: keyword-based estimation from URL slug
        slug = url.replace("-", " ").replace("/", " ").replace("_", " ")
        estimated = estimate_dimensions(slug)
        # Use a clean name extracted from URL
        name_match = [w for w in url.split("/") if len(w) > 10 and "amazon" not in w.lower()]
        estimated["name"] = name_match[-1].replace("-", " ").title()[:60] if name_match else "Furniture Item"
        product = estimated
        product["source"] = "estimated"

    if not product:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Could not extract product details.")

    product.setdefault("source", "scraped")

    # Cache result in background
    background_tasks.add_task(_save_cache, url, product, db)
    return product


@router.post("/suggestions")
async def ai_suggestions(body: SuggestionsRequest, _user=Depends(get_optional_user)):
    tips = get_layout_suggestions(
        room_type=body.room_type,
        style=body.style,
        room_w=body.room_w,
        room_d=body.room_d,
        items=body.items,
    )
    return {"suggestions": tips}


@router.post("/auto-layout")
async def auto_layout(body: AutoLayoutRequest, _user=Depends(get_optional_user)):
    layout = generate_auto_layout(
        room_type=body.room_type,
        style=body.style,
        room_w=body.room_w,
        room_d=body.room_d,
    )
    return {"layout": layout}


@router.get("/cache/{url_hash_val}")
async def check_cache(url_hash_val: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await db.products.find_one({"url_hash": url_hash_val})
    if not doc:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Not cached.")
    doc.pop("_id", None)
    return doc
