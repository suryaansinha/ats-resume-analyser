from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.extraction.sections import extract_sections
from app.services.document_parser import get_parser

app = FastAPI(title="ATS Resume Analyser API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HealthResponse(BaseModel):
    status: str
    version: str
    environment: str

class ParseResponse(BaseModel):
    filename: str
    extracted_text: str
    character_count: int

class SectionResponse(BaseModel):
    name: str
    content: str

class ParseSectionsResponse(BaseModel):
    filename: str
    extracted_text: str
    character_count: int
    sections: list[SectionResponse]

@app.get("/health", response_model=HealthResponse)
async def health_check():
    return {
        "status": "healthy",
        "version": "0.1.0",
        "environment": "development"
    }

@app.post("/api/v1/parse", response_model=ParseResponse)
async def parse_resume(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded.")
    
    contents = await file.read()
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File size exceeds 5MB limit.")

    try:
        parser = get_parser(file.filename)
        text = parser.extract_text(contents)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to parse document: {str(e)}"
        )

    return {
        "filename": file.filename,
        "extracted_text": text,
        "character_count": len(text)
    }

@app.post("/api/v1/parse-sections", response_model=ParseSectionsResponse)
async def parse_resume_sections(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded.")
    
    contents = await file.read()
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File size exceeds 5MB limit.")

    try:
        parser = get_parser(file.filename)
        text = parser.extract_text(contents)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to parse document: {str(e)}"
        )

    extracted_sections = extract_sections(text)
    return {
        "filename": file.filename,
        "extracted_text": text,
        "character_count": len(text),
        "sections": [
            SectionResponse(name=section.name, content=section.content)
            for section in extracted_sections
        ],
    }
