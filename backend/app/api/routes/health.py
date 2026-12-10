
from fastapi import APIRouter

from app.core.config import settings
from app.schemas.responses import HealthResponse


router = APIRouter()


@router.get("/", response_model=HealthResponse)
def health_check():
    return HealthResponse(
        status="healthy",
        application=settings.APP_NAME,
        version="1.0.0"
    )
