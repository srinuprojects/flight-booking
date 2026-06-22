from uuid import uuid4
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.booking import Booking, BookingStatus
from app.models.flight import Flight
from app.schemas.booking import BookingCreate


def generate_booking_reference() -> str:
    return f"FB-{uuid4().hex[:6].upper()}"


async def get_booking_by_id(db: AsyncSession, booking_id: int) -> Booking | None:
    result = await db.execute(select(Booking).where(Booking.id == booking_id))
    return result.scalar_one_or_none()


async def get_booking_by_reference(db: AsyncSession, reference: str) -> Booking | None:
    result = await db.execute(select(Booking).where(Booking.booking_reference == reference))
    return result.scalar_one_or_none()


async def list_user_bookings(db: AsyncSession, user_id: int) -> list[Booking]:
    result = await db.execute(select(Booking).where(Booking.user_id == user_id))
    return list(result.scalars().all())


async def create_booking(db: AsyncSession, user_id: int, flight: Flight, data: BookingCreate) -> Booking:
    if flight.available_seats < 1:
        raise ValueError("No seats available on this flight")

    booking = Booking(
        booking_reference=generate_booking_reference(),
        user_id=user_id,
        flight_id=flight.id,
        seat_number=data.seat_number,
        total_price=flight.price,
        status=BookingStatus.CONFIRMED,
    )
    flight.available_seats -= 1
    db.add(booking)
    await db.flush()
    return booking


async def cancel_booking(db: AsyncSession, booking: Booking, flight: Flight) -> Booking:
    if booking.status == BookingStatus.CANCELLED:
        raise ValueError("Booking is already cancelled")

    booking.status = BookingStatus.CANCELLED
    flight.available_seats += 1
    await db.flush()
    return booking
