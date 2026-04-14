"""
user_model.py — Pydantic schemas for User.
"""
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional


class UserBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    house_name: Optional[str] = Field(None, max_length=100)
    room_type: Optional[str] = "Living Room"
    style: Optional[str] = "Modern"
    purpose: Optional[str] = "both"


class UserCreate(UserBase):
    password: str = Field(..., min_length=6)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserInDB(UserBase):
    id: str
    hashed_password: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class UserOut(UserBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    token: str
    token_type: str = "bearer"
    user: UserOut


class UserUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    house_name: Optional[str] = Field(None, max_length=100)
    room_type: Optional[str] = None
    style: Optional[str] = None
    purpose: Optional[str] = None
