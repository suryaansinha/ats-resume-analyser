# Architecture: ATS Resume Analyser

## System Overview
The ATS Resume Analyser is a modular platform designed to provide transparent, evidence-based feedback on resume-job alignment. It prioritizes explainable scoring and privacy-first document handling.

## Components
- **Frontend**: React 19 (TypeScript, Tailwind CSS, Vite).
- **API Gateway**: FastAPI (Python 3.10+).
- **Parsing Engine**: PyMuPDF & python-docx for document ingestion; spaCy for NER/extraction.
- **Semantic Layer**: Sentence Transformers for embedding extraction and similarity matching.
- **Scoring Engine**: Multi-tiered deterministic logic for job matching and ATS formatting.
- **RAG Pipeline**: ChromaDB (non-persistent) for context retrieval from resumes and job descriptions.
- **Storage**: PostgreSQL for structured analysis reports; In-memory/Transient for raw file processing.

## Data Flow
```mermaid
graph TD
    User((User)) -->|Upload PDF/DOCX| Frontend[Frontend React Shell]
    Frontend -->|POST /analysis| API[FastAPI Gateway]
    API -->|Raw Bytes| Parser[Document Parser]
    Parser -->|Structured Text| Redactor[Best-Effort PII Redactor]
    Redactor -->|Sanitized Text| Embedder[Semantic Embedder]
    Embedder -->|Vectors| VectorDB[(ChromaDB In-Memory)]
    Parser -->|Metadata| Scorer[Scoring Engine]
    Embedder -->|Similarity| Scorer
    Scorer -->|Draft Report| RAG[Custom RAG Pipeline]
    RAG -->|Enriched Insights| LLM[LLM Feedback - Mock/API]
    LLM -->|Final Report| PG[(PostgreSQL)]
    PG -->|Result JSON| API
    API -->|Display| Frontend
```

## Module Boundaries
- `ingestion`: File validation (limits, MIME types) and stream handling.
- `parsing`: Conversion of binary formats to structured markdown/JSON; extraction of sections.
- `extraction`: Named Entity Recognition for skills, dates, and experience.
- `semantic_index`: Generation of embeddings and vector search logic.
- `scoring`: Pure logic functions calculating weights and penalties.
- `retrieval`: Context collection for LLM grounding.
- `feedback`: Template-driven or LLM-augmented recommendation generation.

## API Outline (V1)
- `GET /health`: Service and dependency status.
- `POST /api/v1/analyse`: Accepts `resume` file and `job_description` text; returns `analysis_id`.
- `GET /api/v1/analysis/{id}`: Returns the full structured report including scores and RAG-driven feedback.

## Data Retention & Privacy
- **Raw Files**: Deleted immediately after text extraction (memory-only where possible).
- **Extracted Text**: Retained in PostgreSQL for the duration of the analysis report lifetime.
- **Embeddings**: Stored in a non-persistent ChromaDB instance; cleared upon process restart or analysis completion.
- **Reports**: Stored in PostgreSQL; subject to user-triggered or policy-based deletion (default: 30 days).
- **PII Redaction**: Best-effort scrubbing of Emails, Phone Numbers, and Addresses using spaCy NER and Regex before processing by LLMs.
