"""
design_model.py — Pydantic schemas for Design (furniture layout).
"""
from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, List


class FurnitureItem(BaseModel):
    uid: str
    id: str                          # template id e.g. "sofa"
    name: str
    label: str
    emoji: str
    w: float                         # cm
    d: float
    h: float
    x: float                         # cm from top-left
    y: float
    rotation: int = Field(0, ge=0, le=359)
    color: str
    category: Optional[str] = None
    is_amazon: bool = False


class DesignSave(BaseModel):
    furniture: List[FurnitureItem] = []
    fit_score: Optional[int] = None


class DesignOut(BaseModel):
    id: str
    room_id: str
    furniture: List[FurnitureItem]
    fit_score: Optional[int]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
