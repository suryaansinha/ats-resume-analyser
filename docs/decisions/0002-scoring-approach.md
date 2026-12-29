# ADR 0002: Scoring Approach

## Status
Proposed

## Context
Candidates need to know *why* they received a score. Black-box scores from LLMs are non-reproducible and often hallucinate mismatches.

## Decision
Implement a multi-tiered deterministic scoring engine:
1. **Hard Skill Match (40%)**: Exact and semantic matches of required skills.
2. **Experience Alignment (30%)**: Years of experience and seniority mapping.
3. **Semantic/Responsibility Match (30%)**: Vector similarity between experience bullets and job responsibilities.
4. **ATS Format (Separate Report)**: Evaluation of document structure, fonts, and parseability.

## Alternatives Considered
- **Pure LLM Scoring**: Rejected due to variance and lack of explainability.
- **Keyword Counting**: Too primitive; misses semantic equivalents (e.g., "Web Dev" vs "Frontend Engineer").
