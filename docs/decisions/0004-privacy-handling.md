# ADR 0004: Privacy and Document Handling

## Status
Proposed

## Context
Resumes contain highly sensitive PII.

## Decision
- **Best-Effort Redaction**: Use spaCy NER and Regex to identify and mask PII (Name, Email, Phone) before LLM submission.
- **Transient Vector Store**: Use non-persistent ChromaDB.
- **Upload Limits**: Enforce 5MB limit and strict MIME validation (application/pdf, application/vnd.openxmlformats-officedocument.wordprocessingml.document).
- **Licensing**: Note PyMuPDF (AGPL/Commercial) for extraction logic.

## Alternatives Considered
- **Permanent S3 Storage**: Rejected to minimize data liability.
