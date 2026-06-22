from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.flight import FlightCreate, FlightResponse, FlightUpdate
from app.crud.flight import create_flight, get_flight_by_id, list_flights, update_flight

router = APIRouter()


@router.get("/", response_model=list[FlightResponse])
async def search_flights(
    origin: str | None = None,
    destination: str | None = None,
    skip: int = 0,
    limit: int = 20,
    db: AsyncSession = Depends(get_db),
):
    return await list_flights(db, origin=origin, destination=destination, skip=skip, limit=limit)


@router.get("/{flight_id}", response_model=FlightResponse)
async def get_flight(flight_id: int, db: AsyncSession = Depends(get_db)):
    flight = await get_flight_by_id(db, flight_id)
    if not flight:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Flight not found")
    return flight


@router.post("/", response_model=FlightResponse, status_code=status.HTTP_201_CREATED)
async def create_new_flight(flight_in: FlightCreate, db: AsyncSession = Depends(get_db)):
    return await create_flight(db, flight_in)


@router.patch("/{flight_id}", response_model=FlightResponse)
async def update_existing_flight(flight_id: int, flight_in: FlightUpdate, db: AsyncSession = Depends(get_db)):
    flight = await get_flight_by_id(db, flight_id)
    if not flight:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Flight not found")
    return await update_flight(db, flight, flight_in)
