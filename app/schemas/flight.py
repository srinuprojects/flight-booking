from pydantic import BaseModel, field_validator
from datetime import datetime
from decimal import Decimal
from app.models.flight import FlightStatus


class FlightCreate(BaseModel):
    flight_number: str
    airline: str
    origin: str
    destination: str
    departure_time: datetime
    arrival_time: datetime
    price: Decimal
    total_seats: int

    @field_validator("arrival_time")
    @classmethod
    def arrival_after_departure(cls, arrival, info):
        if "departure_time" in info.data and arrival <= info.data["departure_time"]:
            raise ValueError("arrival_time must be after departure_time")
        return arrival


class FlightUpdate(BaseModel):
    price: Decimal | None = None
    available_seats: int | None = None
    status: FlightStatus | None = None


class FlightResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: int
    flight_number: str
    airline: str
    origin: str
    destination: str
    departure_time: datetime
    arrival_time: datetime
    price: Decimal
    total_seats: int
    available_seats: int
    status: FlightStatus
    created_at: datetime
