# ATS Resume Analyser

AI-powered ATS Resume Analyser using NLP, semantic search, RAG and LLMs to evaluate resumes against job descriptions and generate actionable feedback.

## Current Capabilities

- FastAPI backend with health check.
- PDF and DOCX text extraction via PyMuPDF and python-docx.
- Basic section extraction for Experience, Education, Skills, and Projects.
- React 19 + TypeScript + Tailwind CSS frontend shell with real-time health status.

## API Endpoints

### `GET /health`
Returns service status and version.

### `POST /api/v1/parse`
Uploads a PDF or DOCX file and returns extracted text.

### `POST /api/v1/parse-sections`
Uploads a resume and returns structured sections (Experience, Education, Skills, Projects).

## Documentation

- Architecture overview: `docs/architecture.md`
- Scoring framework: `docs/scoring.md`
- Evaluation strategy: `docs/evaluation.md`
- Architecture Decision Records: `docs/decisions/`

## Development

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install .
uvicorn app.main:app --reload
```

Run tests:

```bash
pytest
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Run tests:

```bash
npm test
```
