
import uuid
from pathlib import Path

from fastapi import APIRouter, File, Form, HTTPException, UploadFile


router = APIRouter()

# Project backend directory
BASE_DIR = Path(__file__).resolve().parents[3]

# Image storage directory
UPLOAD_DIR = BASE_DIR / "uploads"

# Create uploads folder automatically
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Allowed image formats
ALLOWED_TYPES = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
}

# Upload restrictions
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB
MAX_FILES = 20


@router.post("/upload")
async def upload_photos(
    person_name: str = Form(...),
    files: list[UploadFile] = File(...)
):
    # Validate person's name
    person_name = person_name.strip()

    if not person_name:
        raise HTTPException(
            status_code=400,
            detail="Person name cannot be empty."
        )

    # Validate number of photographs
    if len(files) == 0:
        raise HTTPException(
            status_code=400,
            detail="Please upload at least one photograph."
        )

    if len(files) > MAX_FILES:
        raise HTTPException(
            status_code=400,
            detail=f"Maximum {MAX_FILES} photographs allowed."
        )

    # Generate unique ID for this upload batch
    person_id = str(uuid.uuid4())

    # Make a safe folder name
    safe_name = "".join(
        character
        for character in person_name
        if character.isalnum() or character in ("-", "_")
    )

    if not safe_name:
        safe_name = "person"

    # Create unique person folder
    person_folder = UPLOAD_DIR / f"{safe_name}_{person_id}"
    person_folder.mkdir(parents=True, exist_ok=False)

    uploaded_files = []
    validated_files = []

    try:
        # Validate all files before saving them
        for file in files:

            if file.content_type not in ALLOWED_TYPES:
                raise HTTPException(
                    status_code=400,
                    detail=f"Unsupported image format: {file.filename}"
                )

            contents = await file.read(MAX_FILE_SIZE + 1)

            if not contents:
                raise HTTPException(
                    status_code=400,
                    detail=f"Empty file: {file.filename}"
                )

            if len(contents) > MAX_FILE_SIZE:
                raise HTTPException(
                    status_code=400,
                    detail=f"File exceeds 10 MB: {file.filename}"
                )

            validated_files.append({
                "file": file,
                "contents": contents
            })

        # Save validated photographs
        for item in validated_files:

            file = item["file"]
            contents = item["contents"]

            extension = ALLOWED_TYPES[file.content_type]

            # Generate a unique filename
            filename = f"{uuid.uuid4()}{extension}"

            file_path = person_folder / filename

            # Save photograph
            file_path.write_bytes(contents)

            uploaded_files.append({
                "filename": filename,
                "original_filename": file.filename,
                "size_bytes": len(contents),
                "content_type": file.content_type
            })

        return {
            "message": "Photographs uploaded successfully.",
            "person_id": person_id,
            "person_name": person_name,
            "uploaded_count": len(uploaded_files),
            "files": uploaded_files
        }

    except Exception:
        # Remove partial uploads if an unexpected error occurs
        import shutil
        shutil.rmtree(person_folder, ignore_errors=True)
        raise

    finally:
        for file in files:
            await file.close()
