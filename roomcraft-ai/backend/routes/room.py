"""
routes/room.py — Room CRUD endpoints.
GET    /room          – list user's rooms
POST   /room          – create room
GET    /room/{id}     – get room
PUT    /room/{id}     – update room
DELETE /room/{id}     – delete room
"""
from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId
from datetime import datetime, timezone
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from database.db import get_db
from models.room_model import RoomCreate, RoomUpdate, RoomOut
from utils.dependencies import get_current_user

router = APIRouter(prefix="/room", tags=["rooms"])


def _ser(doc: dict) -> dict:
    doc["id"]   = str(doc["_id"])
    doc["user_id"] = str(doc["user_id"])
    return doc


def _check_owner(doc: dict, user_id: str):
    if str(doc.get("user_id")) != user_id:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Not your room.")


@router.get("", response_model=list[RoomOut])
async def list_rooms(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    cursor = db.rooms.find(
        {"user_id": ObjectId(current_user["id"])},
        sort=[("created_at", -1)],
    )
    docs = await cursor.to_list(length=100)
    return [RoomOut(**_ser(d)) for d in docs]


@router.post("", response_model=RoomOut, status_code=status.HTTP_201_CREATED)
async def create_room(
    body: RoomCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    now = datetime.now(timezone.utc)
    doc = {
        "user_id":    ObjectId(current_user["id"]),
        "name":       body.name,
        "room_type":  body.room_type,
        "dimensions": body.dimensions.model_dump(),
        "created_at": now,
        "updated_at": now,
    }
    result = await db.rooms.insert_one(doc)
    doc["_id"] = result.inserted_id
    return RoomOut(**_ser(doc))


@router.get("/{room_id}", response_model=RoomOut)
async def get_room(
    room_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    doc = await db.rooms.find_one({"_id": ObjectId(room_id)})
    if not doc:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Room not found.")
    _check_owner(doc, current_user["id"])
    return RoomOut(**_ser(doc))


@router.put("/{room_id}", response_model=RoomOut)
async def update_room(
    room_id: str,
    body: RoomUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    doc = await db.rooms.find_one({"_id": ObjectId(room_id)})
    if not doc:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Room not found.")
    _check_owner(doc, current_user["id"])

    updates = body.model_dump(exclude_none=True)
    if "dimensions" in updates:
        updates["dimensions"] = body.dimensions.model_dump()
    updates["updated_at"] = datetime.now(timezone.utc)

    await db.rooms.update_one({"_id": ObjectId(room_id)}, {"$set": updates})
    updated = await db.rooms.find_one({"_id": ObjectId(room_id)})
    return RoomOut(**_ser(updated))


@router.delete("/{room_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_room(
    room_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    doc = await db.rooms.find_one({"_id": ObjectId(room_id)})
    if not doc:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Room not found.")
    _check_owner(doc, current_user["id"])
    await db.rooms.delete_one({"_id": ObjectId(room_id)})
    # also remove designs
    await db.designs.delete_many({"room_id": ObjectId(room_id)})
