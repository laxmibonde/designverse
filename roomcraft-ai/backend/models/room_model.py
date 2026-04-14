"""
room_model.py — Pydantic schemas for Room.
"""
from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class RoomDimensions(BaseModel):
    width: float  = Field(..., ge=100, le=1500)   # cm
    depth: float  = Field(..., ge=100, le=1500)
    height: float = Field(..., ge=150, le=600)
    wall_color:  str = "#f5f0e8"
    floor_color: str = "#c8b89a"


class RoomCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    room_type: Optional[str] = "Living Room"
    dimensions: RoomDimensions


class RoomUpdate(BaseModel):
    name: Optional[str] = Field(None, max_length=120)
    room_type: Optional[str] = None
    dimensions: Optional[RoomDimensions] = None


class RoomOut(BaseModel):
    id: str
    user_id: str
    name: str
    room_type: Optional[str]
    dimensions: RoomDimensions
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
