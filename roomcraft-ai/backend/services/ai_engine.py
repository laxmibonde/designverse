"""
ai_engine.py  (FREE VERSION — zero paid APIs)
============================================
All "AI" features implemented with rule-based logic:
  1. estimate_dimensions   – keyword lookup table
  2. get_layout_suggestions – rule engine based on room state
  3. generate_auto_layout  – algorithmic room layout
  4. fit_score_commentary  – bracket-based string
No network calls, no API keys, instant responses.
"""
from __future__ import annotations
import random
from typing import Optional

# ── Dimension lookup ──────────────────────────────────────────────────────────
_DIM_RULES: list[tuple[list[str], dict]] = [
    (["king bed","king-size"],          {"w":200,"d":210,"h":50, "color":"#9ca3af","emoji":"🛏️","category":"bedroom"}),
    (["queen bed","queen-size"],         {"w":160,"d":210,"h":50, "color":"#8b97a3","emoji":"🛏️","category":"bedroom"}),
    (["single bed","twin bed"],          {"w":100,"d":200,"h":45, "color":"#7a8c99","emoji":"🛏️","category":"bedroom"}),
    (["bunk bed"],                       {"w":100,"d":200,"h":160,"color":"#78350f","emoji":"🛏️","category":"bedroom"}),
    (["sofa","couch","3-seater","sectional"],{"w":220,"d":90,"h":85,"color":"#6b7280","emoji":"🛋️","category":"seating"}),
    (["loveseat","2-seater"],            {"w":140,"d":85,"h":82, "color":"#7c8590","emoji":"🛋️","category":"seating"}),
    (["armchair","accent chair","wing"], {"w":90, "d":90,"h":90, "color":"#d97706","emoji":"🪑","category":"seating"}),
    (["recliner"],                       {"w":95, "d":95,"h":105,"color":"#92400e","emoji":"🪑","category":"seating"}),
    (["dining table","kitchen table"],   {"w":160,"d":90,"h":75, "color":"#92400e","emoji":"🍽️","category":"dining"}),
    (["dining chair","kitchen chair"],   {"w":45, "d":45,"h":90, "color":"#78350f","emoji":"🪑","category":"dining"}),
    (["desk","computer desk","writing"], {"w":140,"d":70,"h":75, "color":"#4c1d95","emoji":"🖥️","category":"office"}),
    (["office chair","gaming chair"],    {"w":65, "d":65,"h":115,"color":"#1f2937","emoji":"🪑","category":"office"}),
    (["wardrobe","armoire","closet"],    {"w":180,"d":60,"h":200,"color":"#1f2937","emoji":"🗄️","category":"bedroom"}),
    (["dresser","chest of drawers"],     {"w":120,"d":50,"h":110,"color":"#374151","emoji":"🗄️","category":"bedroom"}),
    (["nightstand","bedside"],           {"w":50, "d":45,"h":60, "color":"#374151","emoji":"🪑","category":"bedroom"}),
    (["bookshelf","bookcase"],           {"w":90, "d":30,"h":180,"color":"#78350f","emoji":"📚","category":"office"}),
    (["tv stand","tv unit","entertainment"],{"w":180,"d":45,"h":55,"color":"#111827","emoji":"📺","category":"living"}),
    (["coffee table"],                   {"w":110,"d":60,"h":40, "color":"#b45309","emoji":"☕","category":"living"}),
    (["side table","end table"],         {"w":50, "d":50,"h":60, "color":"#92400e","emoji":"🪑","category":"living"}),
    (["ottoman","footstool"],            {"w":80, "d":80,"h":45, "color":"#d97706","emoji":"🪑","category":"seating"}),
    (["floor lamp"],                     {"w":40, "d":40,"h":160,"color":"#f59e0b","emoji":"💡","category":"lighting"}),
    (["desk lamp","table lamp"],         {"w":25, "d":25,"h":50, "color":"#f59e0b","emoji":"💡","category":"lighting"}),
    (["plant","indoor plant","potted"],  {"w":40, "d":40,"h":100,"color":"#166534","emoji":"🌿","category":"decor"}),
    (["rug","area rug","carpet"],        {"w":200,"d":140,"h":2,  "color":"#92400e","emoji":"🟫","category":"decor"}),
    (["mirror"],                         {"w":80, "d":5,  "h":120,"color":"#6b7280","emoji":"🪞","category":"decor"}),
    (["kitchen island"],                 {"w":180,"d":90,"h":90, "color":"#e5e7eb","emoji":"🍳","category":"kitchen"}),
    (["bench"],                          {"w":120,"d":45,"h":50, "color":"#92400e","emoji":"🪑","category":"seating"}),
    (["bar stool","counter stool"],      {"w":40, "d":40,"h":75, "color":"#374151","emoji":"🪑","category":"seating"}),
    (["cabinet","storage"],              {"w":90, "d":40,"h":80, "color":"#374151","emoji":"🗄️","category":"living"}),
]

_FALLBACK = {"w":100,"d":80,"h":75,"color":"#6b7280","emoji":"📦","category":"living"}


def estimate_dimensions(name: str, description: str = "") -> dict:
    text = (name + " " + description).lower()
    best, best_score = None, 0
    for keywords, dims in _DIM_RULES:
        score = sum(kw in text for kw in keywords)
        if score > best_score:
            best_score, best = score, dims
    result = (best or _FALLBACK).copy()
    result["name"] = name[:80]
    return result


# ── Layout suggestions ─────────────────────────────────────────────────────────
_STYLE_TIPS: dict[str, list[str]] = {
    "Modern":       ["Use a neutral base with one bold accent color for contrast.",
                     "Keep clean lines — avoid ornamental or overly decorative pieces.",
                     "Add a statement light fixture to anchor the room visually."],
    "Minimalist":   ["Remove any item that doesn't serve a clear purpose.",
                     "Choose furniture with hidden storage to eliminate clutter.",
                     "A monochromatic palette with subtle textures creates calm."],
    "Bohemian":     ["Layer rugs of different sizes for a cozy, eclectic feel.",
                     "Group plants at three different heights for visual interest.",
                     "Mix warm wood tones with rattan, wicker, and woven textiles."],
    "Industrial":   ["Combine raw steel or iron frames with warm reclaimed wood surfaces.",
                     "Edison-bulb pendants instantly achieve an industrial aesthetic.",
                     "Leave walls textured (exposed brick / concrete effect) where possible."],
    "Scandinavian": ["Maximise natural light — keep the area in front of windows clear.",
                     "Light birch or ash wood tones paired with white walls feel very Scandi.",
                     "Add warmth with soft wool throws and beeswax candles."],
    "Luxury":       ["Invest in one true statement piece — a velvet sofa or marble table.",
                     "Use symmetry: matching nightstands, paired table lamps.",
                     "Layer three light sources — ambient, task and accent — for richness."],
    "Mid-Century":  ["Look for pieces with tapered legs and organic, sculptural shapes.",
                     "Mustard yellow, terracotta and olive green are your signature palette.",
                     "A sculptural arc floor lamp is a classic mid-century accent."],
    "Rustic":       ["Exposed wood grain and rough textures are the heart of rustic style.",
                     "Mix vintage and reclaimed pieces — imperfection adds character.",
                     "Warm earth tones — brown, tan, deep burgundy — unify the palette."],
}

_LAYOUT_TIPS = [
    "Leave at least 90 cm of walking clearance around major furniture pieces.",
    "Place the largest anchor piece (sofa/bed) first, then build around it.",
    "An area rug under the seating group visually ties the space together.",
    "Float furniture slightly away from walls to create a more intimate feel.",
    "Position the TV so the centre of the screen is at seated eye-level (~110 cm).",
    "In open-plan rooms, use rugs and furniture groupings to define zones.",
    "A console table behind a floating sofa neatly separates living and dining areas.",
]


def get_layout_suggestions(
    room_type: str,
    style: str,
    room_w: float,
    room_d: float,
    items: list[dict],
) -> list[dict]:
    tips: list[dict] = []
    room_area = (room_w / 100) * (room_d / 100)
    used_area = sum((it.get("w", 80) / 100) * (it.get("d", 60) / 100) for it in items)
    coverage  = used_area / room_area if room_area > 0 else 0

    # Tip 1 — style colour/decor tip
    style_pool = _STYLE_TIPS.get(style, _STYLE_TIPS["Modern"])
    tips.append({"tip": random.choice(style_pool), "category": "color"})

    # Tip 2 — layout tip based on item count
    if len(items) == 0:
        tips.append({"tip": "Start by placing your largest anchor piece, then arrange everything else around it.", "category": "layout"})
    elif len(items) > 8:
        tips.append({"tip": "The room feels busy. Removing one or two less-used items will improve traffic flow.", "category": "layout"})
    else:
        tips.append({"tip": random.choice(_LAYOUT_TIPS), "category": "layout"})

    # Tip 3 — coverage/space tip
    if coverage < 0.20:
        tips.append({"tip": "Room is very sparse. An area rug, floor lamp or accent chair will make it feel warmer.", "category": "furniture"})
    elif coverage < 0.38:
        tips.append({"tip": "Good start! A coffee table or side table would improve balance and functionality.", "category": "furniture"})
    elif coverage < 0.55:
        tips.append({"tip": "Excellent space utilisation — the room is full without feeling crowded.", "category": "decor"})
    else:
        tips.append({"tip": "Room is quite dense. Consider multi-functional furniture to free up floor space.", "category": "furniture"})

    return tips


# ── Auto-layout templates ──────────────────────────────────────────────────────
_LAYOUTS: dict[str, list[dict]] = {
    "Living Room": [
        {"id":"sofa",        "name":"Sofa",        "emoji":"🛋️","w":220,"d":90,"h":85, "color":"#6b7280","xp":0.05,"yp":0.05,"rotation":0},
        {"id":"coffee_table","name":"Coffee Table", "emoji":"☕","w":110,"d":60,"h":40, "color":"#b45309","xp":0.20,"yp":0.28,"rotation":0},
        {"id":"tv_unit",     "name":"TV Unit",      "emoji":"📺","w":180,"d":45,"h":55, "color":"#111827","xp":0.05,"yp":0.72,"rotation":0},
        {"id":"armchair",    "name":"Armchair",     "emoji":"🪑","w":90, "d":90,"h":80, "color":"#d97706","xp":0.62,"yp":0.05,"rotation":90},
        {"id":"plant_large", "name":"Floor Plant",  "emoji":"🌿","w":45, "d":45,"h":130,"color":"#166534","xp":0.82,"yp":0.72,"rotation":0},
        {"id":"lamp_floor",  "name":"Floor Lamp",   "emoji":"💡","w":35, "d":35,"h":160,"color":"#f59e0b","xp":0.72,"yp":0.05,"rotation":0},
    ],
    "Bedroom": [
        {"id":"bed_queen",   "name":"Queen Bed",    "emoji":"🛏️","w":160,"d":210,"h":50,"color":"#9ca3af","xp":0.22,"yp":0.04,"rotation":0},
        {"id":"nightstand",  "name":"Nightstand",   "emoji":"🪑","w":50, "d":45,"h":60, "color":"#374151","xp":0.05,"yp":0.04,"rotation":0},
        {"id":"nightstand2", "name":"Nightstand",   "emoji":"🪑","w":50, "d":45,"h":60, "color":"#374151","xp":0.68,"yp":0.04,"rotation":0},
        {"id":"wardrobe",    "name":"Wardrobe",     "emoji":"🗄️","w":180,"d":60,"h":200,"color":"#1f2937","xp":0.05,"yp":0.68,"rotation":0},
        {"id":"dresser",     "name":"Dresser",      "emoji":"🗄️","w":120,"d":50,"h":110,"color":"#374151","xp":0.65,"yp":0.68,"rotation":0},
        {"id":"lamp_floor",  "name":"Floor Lamp",   "emoji":"💡","w":35, "d":35,"h":160,"color":"#f59e0b","xp":0.82,"yp":0.04,"rotation":0},
    ],
    "Home Office": [
        {"id":"desk",        "name":"Desk",         "emoji":"🖥️","w":150,"d":70,"h":75, "color":"#4c1d95","xp":0.05,"yp":0.05,"rotation":0},
        {"id":"office_chair","name":"Office Chair", "emoji":"🪑","w":65, "d":65,"h":115,"color":"#1f2937","xp":0.14,"yp":0.26,"rotation":0},
        {"id":"bookshelf",   "name":"Bookshelf",    "emoji":"📚","w":90, "d":30,"h":180,"color":"#78350f","xp":0.65,"yp":0.05,"rotation":0},
        {"id":"bookshelf2",  "name":"Bookshelf",    "emoji":"📚","w":90, "d":30,"h":180,"color":"#78350f","xp":0.65,"yp":0.38,"rotation":0},
        {"id":"armchair",    "name":"Armchair",     "emoji":"🪑","w":90, "d":90,"h":80, "color":"#d97706","xp":0.05,"yp":0.65,"rotation":0},
        {"id":"plant_small", "name":"Plant",        "emoji":"🌿","w":30, "d":30,"h":60, "color":"#16a34a","xp":0.80,"yp":0.78,"rotation":0},
    ],
    "Dining Room": [
        {"id":"dining_table","name":"Dining Table", "emoji":"🍽️","w":160,"d":90,"h":75,"color":"#92400e","xp":0.20,"yp":0.25,"rotation":0},
        {"id":"chair1",      "name":"Chair",        "emoji":"🪑","w":45, "d":45,"h":90,"color":"#78350f","xp":0.10,"yp":0.25,"rotation":0},
        {"id":"chair2",      "name":"Chair",        "emoji":"🪑","w":45, "d":45,"h":90,"color":"#78350f","xp":0.10,"yp":0.50,"rotation":0},
        {"id":"chair3",      "name":"Chair",        "emoji":"🪑","w":45, "d":45,"h":90,"color":"#78350f","xp":0.60,"yp":0.25,"rotation":0},
        {"id":"chair4",      "name":"Chair",        "emoji":"🪑","w":45, "d":45,"h":90,"color":"#78350f","xp":0.60,"yp":0.50,"rotation":0},
        {"id":"cabinet",     "name":"Sideboard",    "emoji":"🗄️","w":140,"d":45,"h":80,"color":"#374151","xp":0.05,"yp":0.78,"rotation":0},
    ],
    "Kitchen": [
        {"id":"island",      "name":"Kitchen Island","emoji":"🍳","w":180,"d":90,"h":90,"color":"#e5e7eb","xp":0.15,"yp":0.30,"rotation":0},
        {"id":"stool1",      "name":"Bar Stool",    "emoji":"🪑","w":40, "d":40,"h":75,"color":"#374151","xp":0.15,"yp":0.60,"rotation":0},
        {"id":"stool2",      "name":"Bar Stool",    "emoji":"🪑","w":40, "d":40,"h":75,"color":"#374151","xp":0.30,"yp":0.60,"rotation":0},
        {"id":"stool3",      "name":"Bar Stool",    "emoji":"🪑","w":40, "d":40,"h":75,"color":"#374151","xp":0.45,"yp":0.60,"rotation":0},
        {"id":"plant_small", "name":"Plant",        "emoji":"🌿","w":30, "d":30,"h":60,"color":"#16a34a","xp":0.78,"yp":0.78,"rotation":0},
    ],
    "Studio": [
        {"id":"bed_single",  "name":"Single Bed",   "emoji":"🛏️","w":100,"d":200,"h":45,"color":"#9ca3af","xp":0.04,"yp":0.04,"rotation":0},
        {"id":"desk",        "name":"Desk",         "emoji":"🖥️","w":120,"d":60,"h":75, "color":"#4c1d95","xp":0.55,"yp":0.04,"rotation":0},
        {"id":"sofa",        "name":"Loveseat",     "emoji":"🛋️","w":140,"d":85,"h":82, "color":"#6b7280","xp":0.04,"yp":0.65,"rotation":0},
        {"id":"coffee_table","name":"Coffee Table", "emoji":"☕","w":80, "d":50,"h":40, "color":"#b45309","xp":0.04,"yp":0.85,"rotation":0},
        {"id":"bookshelf",   "name":"Bookshelf",    "emoji":"📚","w":90, "d":30,"h":180,"color":"#78350f","xp":0.75,"yp":0.65,"rotation":0},
        {"id":"plant_small", "name":"Plant",        "emoji":"🌿","w":30, "d":30,"h":60, "color":"#16a34a","xp":0.75,"yp":0.85,"rotation":0},
    ],
}

_STYLE_COLORS: dict[str, dict[str, str]] = {
    "Modern":       {"seating":"#e5e7eb","living":"#111827"},
    "Bohemian":     {"seating":"#d97706","living":"#92400e"},
    "Industrial":   {"seating":"#374151","living":"#1f2937"},
    "Scandinavian": {"seating":"#f3f4f6","bedroom":"#e5e7eb"},
    "Luxury":       {"seating":"#4c1d95","living":"#111827"},
    "Rustic":       {"seating":"#92400e","living":"#78350f"},
}

_CAT_BY_ID = {
    "sofa":"seating","armchair":"seating","ottoman":"seating","loveseat":"seating",
    "bed_queen":"bedroom","bed_king":"bedroom","bed_single":"bedroom",
    "nightstand":"bedroom","nightstand2":"bedroom","wardrobe":"bedroom","dresser":"bedroom",
    "desk":"office","office_chair":"office","bookshelf":"office","bookshelf2":"office",
    "tv_unit":"living","coffee_table":"living","cabinet":"living",
    "dining_table":"dining","chair1":"dining","chair2":"dining","chair3":"dining","chair4":"dining",
    "island":"kitchen","stool1":"seating","stool2":"seating","stool3":"seating",
    "plant_large":"decor","plant_small":"decor","lamp_floor":"lighting","rug":"decor",
}


def generate_auto_layout(room_type: str, style: str, room_w: float, room_d: float) -> list[dict]:
    key = room_type if room_type in _LAYOUTS else "Living Room"
    style_col = _STYLE_COLORS.get(style, {})
    result = []
    for item in _LAYOUTS[key]:
        it = item.copy()
        it["x"] = max(0, min(round(it.pop("xp") * room_w), room_w - it["w"]))
        it["y"] = max(0, min(round(it.pop("yp") * room_d), room_d - it["d"]))
        cat = _CAT_BY_ID.get(it["id"], "")
        if cat in style_col:
            it["color"] = style_col[cat]
        it["label"] = it["name"]
        result.append(it)
    return result


def fit_score_commentary(score: int, room_type: str, item_count: int) -> str:
    if score >= 80: return f"Perfect balance for a {room_type}!"
    if score >= 60: return f"Good layout. One more accent piece would complete the {room_type}."
    if score >= 40: return f"The {room_type} has room — consider adding {max(1, 4-item_count)} more pieces."
    if score >= 20: return f"Very sparse — add at least {max(2, 5-item_count)} items to the {room_type}."
    return f"Empty {room_type}! Place your largest anchor piece first."
