# ADR 0001: Technology Stack

## Status
Proposed

## Context
We need a robust, portfolio-grade stack that supports rapid API development, modern UI patterns, and efficient NLP/ML integration.

## Decision
- **Backend**: FastAPI.
- **Frontend**: React 19 + Vite.
- **Styles**: Tailwind CSS.
- **Database**: PostgreSQL.
- **Vector Storage**: ChromaDB (Transient) behind a `VectorStore` interface.

## Vector Storage Comparison
| Feature | ChromaDB | pgvector (Postgres) | In-memory Exact Search |
|---------|----------|---------------------|------------------------|
| Complexity | Low (Integrated) | Moderate (Extension) | Very Low |
| Scalability | High | Very High | Low |
| Features | Built-in Embedding mgmt | SQL integration | None (Manual similarity) |
| Latency | Sub-millisecond | Millisecond | Instant (for small K) |

**Rationale**: We choose ChromaDB for the initial phase due to its simple integration with Python and native support for non-persistent in-memory modes. However, we will implement a `VectorStore` abstraction to allow migration to `pgvector` if SQL-vector joint querying becomes a requirement.

## Alternatives Considered
- **Next.js**: Excellent, but FastAPI/React separation is preferred for dedicated AI/ML backends.
