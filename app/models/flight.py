import enum
from decimal import Decimal
from datetime import datetime
from sqlalchemy import String, Integer, Numeric, DateTime, Enum as SAEnum, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base, TimestampMixin


class FlightStatus(str, enum.Enum):
    SCHEDULED = "scheduled"
    DELAYED = "delayed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"


class Flight(Base, TimestampMixin):
    __table_args__ = (
        UniqueConstraint("flight_number", "departure_time", name="uq_flight_number_departure"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    flight_number: Mapped[str] = mapped_column(String(20), index=True, nullable=False)
    airline: Mapped[str] = mapped_column(String(100), nullable=False)
    origin: Mapped[str] = mapped_column(String(10), nullable=False)
    destination: Mapped[str] = mapped_column(String(10), nullable=False)
    departure_time: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    arrival_time: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    price: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    total_seats: Mapped[int] = mapped_column(Integer, nullable=False)
    available_seats: Mapped[int] = mapped_column(Integer, nullable=False)
    status: Mapped[FlightStatus] = mapped_column(
        SAEnum(FlightStatus), default=FlightStatus.SCHEDULED, nullable=False
    )

    bookings: Mapped[list["Booking"]] = relationship("Booking", back_populates="flight", lazy="selectin")
