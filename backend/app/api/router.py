
from fastapi import APIRouter

from app.api.routes import health, upload, recognition
from app.core.config import settings

api_router = APIRouter(prefix=settings.API_V1_PREFIX)

# Health Check API
api_router.include_router(
    health.router,
    tags=["Health"]
)

# Image Upload API
api_router.include_router(
    upload.router,
    tags=["Image Upload"]
)

# Face Recognition API
api_router.include_router(
    recognition.router,
    tags=["Face Recognition"]
)
