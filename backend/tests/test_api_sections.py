import io

import fitz
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

def test_parse_sections_endpoint_pdf():
    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((50, 50), "Experience")
    page.insert_text((50, 70), "Engineer at Acme")
    pdf_bytes = doc.tobytes()
    doc.close()

    response = client.post(
        "/api/v1/parse-sections",
        files={
            "file": (
                "sections_resume.pdf",
                io.BytesIO(pdf_bytes),
                "application/pdf",
            )
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["filename"] == "sections_resume.pdf"
    assert len(data["sections"]) == 1
    assert data["sections"][0]["name"] == "Experience"
    assert "Engineer at Acme" in data["sections"][0]["content"]
