
from fastapi import APIRouter

from app.api.routes import health, upload, recognition
from app.core.config import settings
from app.api.routes.upload import router as upload_router

api_router = APIRouter(prefix=settings.API_V1_PREFIX)

api_router.include_router(
    health.router,
    tags=["Health"]
)

api_router.include_router(
    upload.router,
    tags=["Image Upload"]
)

api_router.include_router(
    recognition.router,
    tags=["Face Recognition"]
)

api_router.include_router(
    upload_router,
    tags=["Upload"]
)