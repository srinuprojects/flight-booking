from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.booking import BookingCreate, BookingResponse
from app.crud.booking import create_booking, get_booking_by_id, list_user_bookings, cancel_booking
from app.crud.flight import get_flight_by_id

router = APIRouter()


@router.post("/", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
async def create_new_booking(
    user_id: int,
    booking_in: BookingCreate,
    db: AsyncSession = Depends(get_db),
):
    flight = await get_flight_by_id(db, booking_in.flight_id)
    if not flight:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Flight not found")
    try:
        return await create_booking(db, user_id=user_id, flight=flight, data=booking_in)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


@router.get("/", response_model=list[BookingResponse])
async def get_user_bookings(user_id: int, db: AsyncSession = Depends(get_db)):
    return await list_user_bookings(db, user_id=user_id)


@router.delete("/{booking_id}", response_model=BookingResponse)
async def cancel_user_booking(booking_id: int, db: AsyncSession = Depends(get_db)):
    booking = await get_booking_by_id(db, booking_id)
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    flight = await get_flight_by_id(db, booking.flight_id)
    try:
        return await cancel_booking(db, booking=booking, flight=flight)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
