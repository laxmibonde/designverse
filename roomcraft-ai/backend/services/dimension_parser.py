"""
dimension_parser.py
Takes raw scraped product data and returns clean, validated dimensions in cm.
Falls back to AI estimation when scraping yields no dimensions.
"""
import hashlib
import json
import logging
from typing import Optional
import sys, os

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
from utils.unit_converter import parse_dimension_string
from utils.validators import sanitise_color

logger = logging.getLogger(__name__)

# Default furniture sizes by category (cm) used as fallback
DEFAULT_DIMS = {
    "seating":  {"w": 200, "d": 90,  "h": 85},
    "bedroom":  {"w": 160, "d": 210, "h": 50},
    "dining":   {"w": 140, "d": 80,  "h": 75},
    "office":   {"w": 140, "d": 70,  "h": 75},
    "living":   {"w": 150, "d": 60,  "h": 50},
    "decor":    {"w": 50,  "d": 50,  "h": 100},
    "kitchen":  {"w": 150, "d": 80,  "h": 90},
    "lighting": {"w": 40,  "d": 40,  "h": 150},
    "default":  {"w": 100, "d": 80,  "h": 75},
}

CATEGORY_KEYWORDS = {
    "seating":  ["sofa", "couch", "chair", "armchair", "loveseat", "recliner", "bench"],
    "bedroom":  ["bed", "mattress", "wardrobe", "dresser", "nightstand", "headboard"],
    "dining":   ["dining", "table", "buffet", "sideboard"],
    "office":   ["desk", "bookcase", "bookshelf", "shelf", "office"],
    "living":   ["tv", "television", "coffee", "entertainment", "ottoman"],
    "decor":    ["lamp", "plant", "vase", "rug", "mirror", "picture", "artwork"],
    "kitchen":  ["kitchen", "cabinet", "island", "counter", "refrigerator", "dishwasher"],
    "lighting": ["lamp", "chandelier", "pendant", "sconce", "light", "lantern"],
}

EMOJI_MAP = {
    "seating": "🛋️", "bedroom": "🛏️", "dining": "🍽️",
    "office":  "🖥️", "living":  "📺", "decor":  "🌿",
    "kitchen": "🍳", "lighting":"💡",
}

COLOR_MAP = {
    "seating": "#6b7280", "bedroom": "#9ca3af", "dining": "#92400e",
    "office":  "#4c1d95", "living":  "#111827", "decor":  "#166534",
    "kitchen": "#e5e7eb", "lighting":"#f59e0b",
}


def guess_category(name: str) -> str:
    name_l = name.lower()
    for cat, keywords in CATEGORY_KEYWORDS.items():
        if any(kw in name_l for kw in keywords):
            return cat
    return "default"


def parse_and_enrich(scraped: dict, ai_override: Optional[dict] = None) -> dict:
    """
    Merge scrape result + optional AI override into a clean product dict.
    Returns: name, width, depth, height, color, emoji, category, image_url, asin
    """
    name      = scraped.get("name", "Unknown Product")
    category  = guess_category(name)
    defaults  = DEFAULT_DIMS.get(category, DEFAULT_DIMS["default"])

    # Prefer AI override, then scraped, then default
    if ai_override:
        w = float(ai_override.get("width")  or defaults["w"])
        d = float(ai_override.get("depth")  or defaults["d"])
        h = float(ai_override.get("height") or defaults["h"])
        color    = sanitise_color(str(ai_override.get("color", COLOR_MAP.get(category, "#6b7280"))))
        emoji    = ai_override.get("emoji", EMOJI_MAP.get(category, "📦"))
        category = ai_override.get("category", category)
    else:
        raw = scraped.get("raw_dimensions", "")
        if raw:
            parsed = parse_dimension_string(raw)
            w = float(parsed.get("w") or defaults["w"])
            d = float(parsed.get("d") or defaults["d"])
            h = float(parsed.get("h") or defaults["h"])
        else:
            w = float(scraped.get("width")  or defaults["w"])
            d = float(scraped.get("depth")  or defaults["d"])
            h = float(scraped.get("height") or defaults["h"])
        color = COLOR_MAP.get(category, "#6b7280")
        emoji = EMOJI_MAP.get(category, "📦")

    return {
        "name":      name[:80],
        "width":     round(max(10, w), 1),
        "depth":     round(max(10, d), 1),
        "height":    round(max(5, h), 1),
        "color":     color,
        "emoji":     emoji,
        "category":  category,
        "image_url": scraped.get("image_url", ""),
        "asin":      scraped.get("asin"),
        "price":     scraped.get("price", ""),
    }


def url_hash(url: str) -> str:
    return hashlib.sha256(url.strip().encode()).hexdigest()
