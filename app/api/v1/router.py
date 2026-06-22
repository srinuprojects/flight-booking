from fastapi import APIRouter
from app.api.v1.endpoints import users, flights, bookings

api_router = APIRouter()
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(flights.router, prefix="/flights", tags=["flights"])
api_router.include_router(bookings.router, prefix="/bookings", tags=["bookings"])
