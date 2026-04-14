"""
routes/auth.py — Authentication endpoints.
POST /auth/signup
POST /auth/login
GET  /auth/me
PUT  /auth/me
"""
from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId
from datetime import datetime, timezone
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from database.db import get_db
from models.user_model import UserCreate, UserLogin, UserOut, UserUpdate, TokenResponse
from utils.security import hash_password, verify_password, create_access_token
from utils.dependencies import get_current_user

router = APIRouter(prefix="/auth", tags=["auth"])


def _serialize_user(doc: dict) -> dict:
    doc["id"] = str(doc["_id"])
    return doc


@router.post("/signup", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def signup(body: UserCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    # Duplicate check
    if await db.users.find_one({"email": body.email.lower()}):
        raise HTTPException(status.HTTP_409_CONFLICT, "Email already registered.")

    now = datetime.now(timezone.utc)
    doc = {
        "name":            body.name.strip(),
        "email":           body.email.lower(),
        "house_name":      body.house_name,
        "room_type":       body.room_type,
        "style":           body.style,
        "purpose":         body.purpose,
        "hashed_password": hash_password(body.password),
        "created_at":      now,
        "updated_at":      now,
    }
    result = await db.users.insert_one(doc)
    doc["_id"] = result.inserted_id

    user = _serialize_user(doc)
    token = create_access_token({"sub": user["id"]})
    return TokenResponse(token=token, user=UserOut(**user))


@router.post("/login", response_model=TokenResponse)
async def login(body: UserLogin, db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await db.users.find_one({"email": body.email.lower()})
    if not doc or not verify_password(body.password, doc["hashed_password"]):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid email or password.")

    user = _serialize_user(doc)
    token = create_access_token({"sub": user["id"]})
    return TokenResponse(token=token, user=UserOut(**user))


@router.get("/me", response_model=UserOut)
async def me(current_user: dict = Depends(get_current_user)):
    return UserOut(**current_user)


@router.put("/me", response_model=UserOut)
async def update_me(
    body: UserUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    updates = body.model_dump(exclude_none=True)
    if not updates:
        return UserOut(**current_user)

    updates["updated_at"] = datetime.now(timezone.utc)
    await db.users.update_one(
        {"_id": ObjectId(current_user["id"])},
        {"$set": updates},
    )
    updated = await db.users.find_one({"_id": ObjectId(current_user["id"])})
    return UserOut(**_serialize_user(updated))
