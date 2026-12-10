
from fastapi import APIRouter, File, UploadFile

from app.schemas.responses import UploadResponse
from app.services.image_validation import validate_image


router = APIRouter()


@router.post("/upload", response_model=UploadResponse)
async def upload_image(file: UploadFile = File(...)):

    contents, file_size = await validate_image(file)

    return UploadResponse(
        message="Image validated successfully",
        filename=file.filename,
        content_type=file.content_type,
        size_bytes=file_size
    )
