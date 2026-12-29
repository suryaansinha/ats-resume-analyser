# Evaluation Framework

## Purpose
To measure the accuracy of the scoring and retrieval pipeline without relying on subjective LLM opinions.

## 1. Golden Dataset
We maintain 10 "Fake" Resume-Job pairs:
- **Perfect Match**: 100% alignment on all components.
- **Skill Gap**: High experience, but missing 50% of hard skills.
- **Experience Gap**: Perfect skills, but junior for a senior role.
- **Semantic Match**: Uses synonyms (e.g., "Distributed Systems" vs "Microservices").
- **ATS Failure**: Image-only PDF or multi-column "creative" resume.

## 2. Metrics
- **Score Correlation**: Pearson correlation between deterministic score and human expert ranking (1-10).
- **Retrieval Precision@K**: % of retrieved RAG chunks that humans agree are relevant to the JD requirement.
- **Latency**: End-to-end analysis time (target < 5s).

## 3. Baseline
Our baseline is a **Zero-Retrieval Keyword Counter**. Success is defined by the RAG-enhanced semantic scorer outperforming the baseline on "Semantic Match" pairs.
