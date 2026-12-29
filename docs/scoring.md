# Scoring Framework

## Overview
The score is calculated using deterministic logic to ensure transparency. It is separate from the "ATS Format Report".

## 1. Job Fit Score (Total 100%)
If a "Must-Have" requirement (defined in JD metadata) is missing, the total score is capped at 50% regardless of other factors.

| Component | Weight | Input | Method |
|-----------|--------|-------|--------|
| **Hard Skill Match** | 40% | JD Skills List vs Resume NER Entities | Exact match + Semantic expansion |
| **Experience Depth** | 30% | JD Years vs Resume Date Parsing | Sum of relevant tenure gaps/surpluses |
| **Semantic Match** | 30% | JD Responsibilities vs Resume Bullets | Cosine similarity of sentence embeddings |

### Rescaling
If a component is not applicable (e.g., no years specified in JD), its weight is redistributed proportionally to the other two components.

## 2. ATS Format Report (Separate)
Evaluates document "Health" rather than "Fit".
- **Parseability**: Ratio of extracted text to file size (detecting image-only PDFs).
- **Structure**: Presence of standard headers (Experience, Education, Skills).
- **Formatting**: Detection of complex layouts (columns, tables, headers/footers) that confuse older ATS.

## 3. Worked Example (Illustrative)
*Note: All numbers below are illustrative.*

**Inputs:**
- Resume: 3 years React exp, mentions "Tailwind", "JavaScript", "Frontend".
- JD: 5 years React (Must-Have), "TypeScript", "Tailwind", "CSS".

**Calculation:**
1. **Hard Skill Match (40%)**:
   - Matches: React, Tailwind. Missing: TypeScript, CSS.
   - Score: (2/4) * 40 = 20%
2. **Experience Depth (30%)**:
   - Requirement: 5 years. Actual: 3 years.
   - Penalty applied for 2-year deficit.
   - Score: 18%
3. **Semantic Match (30%)**:
   - High similarity between "Built responsive UIs" and "Develop modern web interfaces".
   - Score: 25%

**Raw Sum**: 20 + 18 + 25 = 63%
**Must-Have Penalty**: Missing 5 years React requirement (Actual 3) -> Cap applied.
**Final Job Fit Score**: 50% (Capped)
**ATS Format Report**: "Pass" (Standard single-column layout detected).
