"""
routes/design.py — Furniture layout (design) endpoints.
GET /design/{room_id}   – get current design for a room
PUT /design/{room_id}   – save/overwrite design
DELETE /design/{room_id} – clear design
GET /design/{room_id}/score – get fit score
"""
from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId
from datetime import datetime, timezone
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from database.db import get_db
from models.design_model import DesignSave, DesignOut
from utils.dependencies import get_current_user
from services.layout_engine import fit_score

router = APIRouter(prefix="/design", tags=["design"])


async def _assert_room_owner(room_id: str, user_id: str, db):
    room = await db.rooms.find_one({"_id": ObjectId(room_id)})
    if not room:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Room not found.")
    if str(room.get("user_id")) != user_id:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Not your room.")
    return room


def _ser_design(doc: dict) -> dict:
    doc["id"]      = str(doc["_id"])
    doc["room_id"] = str(doc["room_id"])
    return doc


@router.get("/{room_id}", response_model=DesignOut)
async def get_design(
    room_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    await _assert_room_owner(room_id, current_user["id"], db)
    doc = await db.designs.find_one({"room_id": ObjectId(room_id)})
    if not doc:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No design saved for this room yet.")
    return DesignOut(**_ser_design(doc))


@router.put("/{room_id}", response_model=DesignOut)
async def save_design(
    room_id: str,
    body: DesignSave,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    room = await _assert_room_owner(room_id, current_user["id"], db)
    dims = room.get("dimensions", {})

    # Compute fit score server-side
    items_raw = [it.model_dump() for it in body.furniture]
    score = fit_score(
        dims.get("width", 500),
        dims.get("depth", 400),
        items_raw,
    )

    now = datetime.now(timezone.utc)
    doc = {
        "room_id":    ObjectId(room_id),
        "furniture":  items_raw,
        "fit_score":  score,
        "updated_at": now,
    }

    existing = await db.designs.find_one({"room_id": ObjectId(room_id)})
    if existing:
        await db.designs.update_one(
            {"room_id": ObjectId(room_id)},
            {"$set": doc},
        )
        doc["_id"]        = existing["_id"]
        doc["created_at"] = existing.get("created_at", now)
    else:
        doc["created_at"] = now
        result = await db.designs.insert_one(doc)
        doc["_id"] = result.inserted_id

    return DesignOut(**_ser_design(doc))


@router.delete("/{room_id}", status_code=status.HTTP_204_NO_CONTENT)
async def clear_design(
    room_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    await _assert_room_owner(room_id, current_user["id"], db)
    await db.designs.delete_many({"room_id": ObjectId(room_id)})


@router.get("/{room_id}/score")
async def get_fit_score(
    room_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    room = await _assert_room_owner(room_id, current_user["id"], db)
    design = await db.designs.find_one({"room_id": ObjectId(room_id)})
    if not design:
        return {"score": 0, "item_count": 0}
    dims = room.get("dimensions", {})
    score = fit_score(dims.get("width", 500), dims.get("depth", 400), design.get("furniture", []))
    return {"score": score, "item_count": len(design.get("furniture", []))}
