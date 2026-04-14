"""
db.py — MongoDB connection via Motor (async driver).
"""
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from pymongo import IndexModel, ASCENDING, DESCENDING
import logging
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
from config import settings

logger = logging.getLogger(__name__)

_client: AsyncIOMotorClient | None = None


async def connect_db() -> AsyncIOMotorDatabase:
    global _client
    _client = AsyncIOMotorClient(settings.MONGODB_URI)
    db = _client[settings.MONGODB_DB]
    await _ensure_indexes(db)
    logger.info(f"✅ MongoDB connected → {settings.MONGODB_URI}/{settings.MONGODB_DB}")
    return db


async def get_db() -> AsyncIOMotorDatabase:
    if _client is None:
        raise RuntimeError("DB not initialised. Ensure connect_db() was called at startup.")
    return _client[settings.MONGODB_DB]


async def close_db():
    global _client
    if _client:
        _client.close()
        _client = None
        logger.info("MongoDB connection closed.")


async def _ensure_indexes(db: AsyncIOMotorDatabase):
    """Create all collection indexes."""
    await db.users.create_indexes([
        IndexModel([("email", ASCENDING)], unique=True),
        IndexModel([("created_at", DESCENDING)]),
    ])
    await db.rooms.create_indexes([
        IndexModel([("user_id", ASCENDING)]),
        IndexModel([("created_at", DESCENDING)]),
    ])
    await db.designs.create_indexes([
        IndexModel([("room_id", ASCENDING)]),
        IndexModel([("updated_at", DESCENDING)]),
    ])
    await db.products.create_indexes([
        IndexModel([("url_hash", ASCENDING)], unique=True),
        IndexModel([("created_at", DESCENDING)]),
    ])
    logger.info("DB indexes OK.")
