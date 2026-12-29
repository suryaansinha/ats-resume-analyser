import io
from typing import Protocol

import fitz
from docx import Document


class DocumentParserProtocol(Protocol):
    def extract_text(self, file: bytes) -> str: ...

class PDFParser:
    def extract_text(self, file: bytes) -> str:
        text = []
        with fitz.open(stream=file, filetype="pdf") as doc:
            for page in doc:
                text.append(page.get_text())
        return "\n".join(text).strip()

class DOCXParser:
    def extract_text(self, file: bytes) -> str:
        doc = Document(io.BytesIO(file))
        return "\n".join([p.text for p in doc.paragraphs if p.text.strip()]).strip()

def get_parser(filename: str) -> DocumentParserProtocol:
    if filename.lower().endswith(".pdf"):
        return PDFParser()
    elif filename.lower().endswith(".docx"):
        return DOCXParser()
    raise ValueError("Unsupported file format. Please upload a PDF or DOCX file.")
