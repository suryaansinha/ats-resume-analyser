import io

import fitz
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

def test_parse_endpoint_pdf():
    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((50, 50), "Test Resume API Content")
    pdf_bytes = doc.tobytes()
    doc.close()

    response = client.post(
        "/api/v1/parse",
        files={"file": ("test_resume.pdf", io.BytesIO(pdf_bytes), "application/pdf")}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["filename"] == "test_resume.pdf"
    assert "Test Resume API Content" in data["extracted_text"]
    assert data["character_count"] > 0

def test_parse_endpoint_unsupported():
    response = client.post(
        "/api/v1/parse",
        files={"file": ("test_resume.txt", io.BytesIO(b"some text"), "text/plain")}
    )
    assert response.status_code == 400
    assert "Unsupported file format" in response.json()["detail"]
