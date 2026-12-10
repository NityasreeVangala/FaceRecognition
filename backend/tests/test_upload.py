
from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_upload_valid_png():
    image_content = b"\x89PNG\r\n\x1a\n" + b"test-image-data"

    response = client.post(
        "/api/v1/upload",
        files={
            "file": (
                "sample.png",
                image_content,
                "image/png"
            )
        }
    )

    assert response.status_code == 200
    assert response.json()["filename"] == "sample.png"
    assert response.json()["content_type"] == "image/png"


def test_upload_invalid_file_type():
    response = client.post(
        "/api/v1/upload",
        files={
            "file": (
                "document.txt",
                b"hello world",
                "text/plain"
            )
        }
    )

    assert response.status_code == 415


def test_upload_empty_file():
    response = client.post(
        "/api/v1/upload",
        files={
            "file": (
                "empty.png",
                b"",
                "image/png"
            )
        }
    )

    assert response.status_code == 400
