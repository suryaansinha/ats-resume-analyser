# ADR 0003: Role of RAG and LLM

## Status
Proposed

## Context
LLMs should not guess resume details. They should only synthesize evidence.

## Decision
- Use a custom RAG pipeline to retrieve specific sentences from the resume and clauses from the JD.
- Inject these into the LLM prompt as "Grounded Evidence".
- LLMs are used for **Feedback Generation** and **Gap Analysis**, not for the primary numerical score.
- Default to a Mock Provider or Local Ollama to avoid paid service dependency during development.

## Alternatives Considered
- **LangChain/LlamaIndex**: Considered for later, but starting with a custom pipeline ensures deep understanding of the retrieval logic.
