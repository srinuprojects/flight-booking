from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.flight import Flight, FlightStatus
from app.schemas.flight import FlightCreate, FlightUpdate


async def get_flight_by_id(db: AsyncSession, flight_id: int) -> Flight | None:
    result = await db.execute(select(Flight).where(Flight.id == flight_id))
    return result.scalar_one_or_none()


async def list_flights(
    db: AsyncSession,
    origin: str | None = None,
    destination: str | None = None,
    skip: int = 0,
    limit: int = 20,
) -> list[Flight]:
    query = select(Flight).where(Flight.status == FlightStatus.SCHEDULED)
    if origin:
        query = query.where(Flight.origin == origin.upper())
    if destination:
        query = query.where(Flight.destination == destination.upper())
    query = query.offset(skip).limit(limit)
    result = await db.execute(query)
    return list(result.scalars().all())


async def create_flight(db: AsyncSession, data: FlightCreate) -> Flight:
    flight = Flight(
        flight_number=data.flight_number.upper(),
        airline=data.airline,
        origin=data.origin.upper(),
        destination=data.destination.upper(),
        departure_time=data.departure_time,
        arrival_time=data.arrival_time,
        price=data.price,
        total_seats=data.total_seats,
        available_seats=data.total_seats,  # starts full
    )
    db.add(flight)
    await db.flush()
    return flight


async def update_flight(db: AsyncSession, flight: Flight, data: FlightUpdate) -> Flight:
    for field, value in data.model_dump(exclude_none=True).items():
        setattr(flight, field, value)
    await db.flush()
    return flight
