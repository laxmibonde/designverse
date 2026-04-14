"""
amazon_scraper.py  (FREE — no API keys)
Scrapes Amazon product page with httpx + BeautifulSoup.
Falls back to dimension_parser keyword lookup if scraping fails.
"""
import httpx
import re
import logging
from bs4 import BeautifulSoup
from typing import Optional
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
from config import settings
from utils.unit_converter import parse_dimension_string
from utils.validators import extract_asin

logger = logging.getLogger(__name__)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Encoding": "gzip, deflate, br",
}

# Dimension-related table keys to look for
DIM_KEYS = [
    "product dimensions", "item dimensions", "package dimensions",
    "assembled dimensions", "assembled size", "size", "dimensions",
    "item package dimensions", "assembled product dimensions",
]


async def scrape_amazon_product(url: str) -> dict:
    """
    Returns dict: name, asin, price, image_url, raw_dimensions, width, depth, height
    Raises RuntimeError if page cannot be fetched.
    """
    asin = extract_asin(url)
    try:
        async with httpx.AsyncClient(
            headers=HEADERS,
            timeout=settings.SCRAPER_TIMEOUT,
            follow_redirects=True,
        ) as client:
            resp = await client.get(url)
            resp.raise_for_status()
            return _parse_page(resp.text, asin)
    except httpx.HTTPStatusError as e:
        raise RuntimeError(f"Amazon returned HTTP {e.response.status_code}")
    except httpx.RequestError as e:
        raise RuntimeError(f"Request failed: {e}")


def _parse_page(html: str, asin: Optional[str]) -> dict:
    soup = BeautifulSoup(html, "lxml")

    # ── Title ──────────────────────────────────────────────────────────────
    title = ""
    for sel in ["#productTitle", "#title span.a-size-large", "h1.a-size-large span"]:
        tag = soup.select_one(sel)
        if tag:
            title = tag.get_text(strip=True)
            break
    # Fallback: og:title
    if not title:
        og = soup.find("meta", {"property": "og:title"})
        if og:
            title = og.get("content", "")

    # ── Price ──────────────────────────────────────────────────────────────
    price = ""
    for sel in [".a-price .a-offscreen", "#priceblock_ourprice", "#priceblock_dealprice",
                ".a-price-whole", "[data-feature-name='priceInsideBuyBox'] .a-price"]:
        tag = soup.select_one(sel)
        if tag:
            price = tag.get_text(strip=True)
            break

    # ── Main image ─────────────────────────────────────────────────────────
    image_url = ""
    for sel in ["#imgBlkFront", "#landingImage", "#main-image", "#imageBlock img"]:
        img = soup.select_one(sel)
        if img:
            image_url = (img.get("data-old-hires") or
                         img.get("data-a-dynamic-image", "").split('"')[1] if img.get("data-a-dynamic-image") else
                         img.get("src", ""))
            if image_url:
                break

    # ── Dimensions from product details table ─────────────────────────────
    raw_dimensions = ""
    dims = {"w": None, "d": None, "h": None}

    # Strategy 1: specification table rows
    for row in soup.select("tr"):
        th = row.find("th") or row.find("td")
        td_cells = row.find_all("td")
        if not th or len(td_cells) < 1:
            continue
        key = th.get_text(strip=True).lower()
        if any(dk in key for dk in DIM_KEYS):
            raw_dimensions = td_cells[-1].get_text(strip=True)
            break

    # Strategy 2: bullet list
    if not raw_dimensions:
        for li in soup.select("#detailBullets_feature_div li, #productDetails_feature_div li"):
            text = li.get_text(" ", strip=True)
            if any(dk in text.lower() for dk in DIM_KEYS):
                raw_dimensions = text
                break

    # Strategy 3: feature bullets
    if not raw_dimensions:
        for li in soup.select("#feature-bullets li span"):
            text = li.get_text(" ", strip=True)
            if "dimension" in text.lower() or re.search(r"\d+\s*[xX×]\s*\d+", text):
                raw_dimensions = text
                break

    # Strategy 4: regex sweep over entire page
    if not raw_dimensions:
        m = re.search(
            r"(\d+(?:\.\d+)?\s*[xX×]\s*\d+(?:\.\d+)?\s*[xX×]\s*\d+(?:\.\d+)?"
            r"\s*(?:cm|inch|in|mm|meters?|m)\b)",
            html, re.IGNORECASE,
        )
        if m:
            raw_dimensions = m.group(1)

    if raw_dimensions:
        dims = parse_dimension_string(raw_dimensions)

    return {
        "asin":           asin,
        "name":           title[:120] if title else f"Product {asin or ''}",
        "price":          price,
        "image_url":      image_url,
        "raw_dimensions": raw_dimensions,
        "width":          dims.get("w"),
        "depth":          dims.get("d"),
        "height":         dims.get("h"),
    }
