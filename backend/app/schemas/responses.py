
from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    application: str
    version: str


class UploadResponse(BaseModel):
    message: str
    filename: str
    content_type: str
    size_bytes: int


class RecognitionResponse(BaseModel):
    message: str
    status: str
