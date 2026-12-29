import io

import fitz
import pytest
from docx import Document

from app.services.document_parser import DOCXParser, PDFParser, get_parser


def test_pdf_extraction():
    # Create a simple PDF in memory using fitz
    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((50, 50), "John Doe Resume - Software Engineer")
    pdf_bytes = doc.tobytes()
    doc.close()

    parser = PDFParser()
    text = parser.extract_text(pdf_bytes)
    assert "John Doe Resume" in text
    assert "Software Engineer" in text

def test_docx_extraction():
    doc = Document()
    doc.add_paragraph("Jane Smith Resume - Data Scientist")
    file_stream = io.BytesIO()
    doc.save(file_stream)
    docx_bytes = file_stream.getvalue()

    parser = DOCXParser()
    text = parser.extract_text(docx_bytes)
    assert "Jane Smith Resume" in text
    assert "Data Scientist" in text

def test_parser_factory():
    assert isinstance(get_parser("resume.pdf"), PDFParser)
    assert isinstance(get_parser("resume.docx"), DOCXParser)

def test_unsupported_parser():
    with pytest.raises(ValueError, match="Unsupported file format"):
        get_parser("resume.txt")
