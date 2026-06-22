from pydantic import BaseModel, EmailStr
from datetime import datetime


class UserCreate(BaseModel):
    email: EmailStr
    full_name: str
    phone_number: str | None = None
    password: str


class UserUpdate(BaseModel):
    full_name: str | None = None
    phone_number: str | None = None


class UserResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: int
    email: EmailStr
    full_name: str
    phone_number: str | None
    is_active: bool
    created_at: datetime
