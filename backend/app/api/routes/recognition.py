
from fastapi import APIRouter, File, UploadFile

from app.schemas.responses import RecognitionResponse
from app.services.image_validation import validate_image


router = APIRouter()


@router.post("/recognition", response_model=RecognitionResponse)
async def recognize_faces(file: UploadFile = File(...)):

    contents, file_size = await validate_image(file)

    return RecognitionResponse(
        message=(
            "Image validated successfully. "
            "Face recognition will be implemented in a later stage."
        ),
        status="pending_implementation"
    )
