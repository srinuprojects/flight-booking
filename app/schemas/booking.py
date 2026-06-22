from pydantic import BaseModel
from datetime import datetime
from decimal import Decimal
from app.models.booking import BookingStatus
from app.schemas.flight import FlightResponse


class BookingCreate(BaseModel):
    flight_id: int
    seat_number: str | None = None


class BookingUpdate(BaseModel):
    seat_number: str | None = None
    status: BookingStatus | None = None


class BookingResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: int
    booking_reference: str
    seat_number: str | None
    total_price: Decimal
    status: BookingStatus
    flight: FlightResponse
    created_at: datetime
