"""
layout_engine.py
Rule-based placement engine: fit score, collision detection,
relative placement (above/below/left/right), wall-snap.
"""
from typing import Optional
import math


# ── Fit Score ─────────────────────────────────────────────────────────────────
IDEAL_COVERAGE = 0.45   # 45% floor area is optimal


def fit_score(room_w: float, room_d: float, items: list[dict]) -> int:
    """
    Returns 0-100. 100 = perfect 45% coverage.
    Each item's effective area = w * d (respecting rotation).
    """
    if not items:
        return 0
    room_area = (room_w / 100) * (room_d / 100)
    used = sum(
        (effective_w(it) / 100) * (effective_d(it) / 100)
        for it in items
    )
    ratio = used / room_area
    deviation = abs(ratio - IDEAL_COVERAGE)
    return max(0, round(100 - deviation * 200))


def fit_score_label(score: int) -> dict:
    if score >= 80: return {"text": "Excellent space usage!",       "color": "#22d3a0"}
    if score >= 60: return {"text": "Good balance.",                "color": "#22d3a0"}
    if score >= 40: return {"text": "Room has open space to fill.", "color": "#f5c842"}
    if score >= 20: return {"text": "Add more furniture.",          "color": "#f5c842"}
    return              {"text": "Very sparse — add items.",       "color": "#ff5f6d"}


# ── Dimension helpers ──────────────────────────────────────────────────────────
def effective_w(item: dict) -> float:
    return item["d"] if item.get("rotation", 0) % 180 != 0 else item["w"]


def effective_d(item: dict) -> float:
    return item["w"] if item.get("rotation", 0) % 180 != 0 else item["d"]


def clamp(v: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, v))


# ── Collision Detection ────────────────────────────────────────────────────────
def aabb_overlap(a: dict, b: dict) -> bool:
    """Axis-aligned bounding box overlap check."""
    if a.get("uid") == b.get("uid"):
        return False
    aw, ad = effective_w(a), effective_d(a)
    bw, bd = effective_w(b), effective_d(b)
    return not (
        a["x"] + aw <= b["x"] or
        b["x"] + bw <= a["x"] or
        a["y"] + ad <= b["y"] or
        b["y"] + bd <= a["y"]
    )


def collides_with_any(item: dict, items: list[dict]) -> bool:
    return any(aabb_overlap(item, other) for other in items)


def out_of_bounds(item: dict, room_w: float, room_d: float) -> bool:
    return (
        item["x"] < 0 or
        item["y"] < 0 or
        item["x"] + effective_w(item) > room_w or
        item["y"] + effective_d(item) > room_d
    )


# ── Snap ──────────────────────────────────────────────────────────────────────
SNAP_THRESHOLD = 12   # cm
GRID_STEP      = 5    # cm


def grid_snap(v: float, step: float = GRID_STEP) -> float:
    return round(v / step) * step


def wall_snap(item: dict, room_w: float, room_d: float,
              threshold: float = SNAP_THRESHOLD) -> dict:
    iw = effective_w(item)
    id_ = effective_d(item)
    x, y = item["x"], item["y"]
    if x < threshold:                    x = 0.0
    if y < threshold:                    y = 0.0
    if room_w - (x + iw) < threshold:   x = room_w - iw
    if room_d - (y + id_) < threshold:  y = room_d - id_
    return {**item, "x": x, "y": y}


def align_snap(moving: dict, others: list[dict],
               threshold: float = SNAP_THRESHOLD) -> dict:
    x, y = moving["x"], moving["y"]
    mw = effective_w(moving)
    md = effective_d(moving)
    for other in others:
        if other.get("uid") == moving.get("uid"):
            continue
        ow = effective_w(other)
        od = effective_d(other)
        if abs(x - other["x"])          < threshold: x = other["x"]
        if abs(x - (other["x"] + ow))   < threshold: x = other["x"] + ow
        if abs((x + mw) - other["x"])   < threshold: x = other["x"] - mw
        if abs(y - other["y"])          < threshold: y = other["y"]
        if abs(y - (other["y"] + od))   < threshold: y = other["y"] + od
        if abs((y + md) - other["y"])   < threshold: y = other["y"] - md
    return {**moving, "x": x, "y": y}


# ── Relative Placement ────────────────────────────────────────────────────────
def place_above(item: dict, anchor: dict) -> dict:
    iw = effective_w(item)
    id_ = effective_d(item)
    aw = effective_w(anchor)
    return {**item,
            "x": anchor["x"] + round((aw - iw) / 2),
            "y": max(0.0, anchor["y"] - id_ - 10)}


def place_below(item: dict, anchor: dict, room_d: float) -> dict:
    iw = effective_w(item)
    id_ = effective_d(item)
    aw = effective_w(anchor)
    ad = effective_d(anchor)
    return {**item,
            "x": anchor["x"] + round((aw - iw) / 2),
            "y": min(room_d - id_, anchor["y"] + ad + 10)}


def place_left(item: dict, anchor: dict) -> dict:
    iw = effective_w(item)
    id_ = effective_d(item)
    ad = effective_d(anchor)
    return {**item,
            "x": max(0.0, anchor["x"] - iw - 10),
            "y": anchor["y"] + round((ad - id_) / 2)}


def place_right(item: dict, anchor: dict, room_w: float) -> dict:
    iw = effective_w(item)
    id_ = effective_d(item)
    aw = effective_w(anchor)
    ad = effective_d(anchor)
    return {**item,
            "x": min(room_w - iw, anchor["x"] + aw + 10),
            "y": anchor["y"] + round((ad - id_) / 2)}


def place_centre(item: dict, room_w: float, room_d: float) -> dict:
    return {**item,
            "x": round((room_w - effective_w(item)) / 2),
            "y": round((room_d - effective_d(item)) / 2)}


def align_nearest_wall(item: dict, room_w: float, room_d: float) -> dict:
    iw = effective_w(item)
    id_ = effective_d(item)
    dists = [
        item["x"],
        room_w - (item["x"] + iw),
        item["y"],
        room_d - (item["y"] + id_),
    ]
    mn = min(dists)
    if mn == dists[0]: return {**item, "x": 0.0}
    if mn == dists[1]: return {**item, "x": room_w - iw}
    if mn == dists[2]: return {**item, "y": 0.0}
    return {**item, "y": room_d - id_}
