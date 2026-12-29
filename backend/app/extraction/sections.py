import re
from dataclasses import dataclass


@dataclass(frozen=True)
class Section:
    name: str
    content: str

SECTION_PATTERNS = {
    "Experience": re.compile(
        r"^(work\s+)?(professional\s+)?(experience|employment|work\s+history)$",
        re.IGNORECASE,
    ),
    "Education": re.compile(r"^(education|academic\s+background)$", re.IGNORECASE),
    "Skills": re.compile(
        r"^(skills|technical\s+skills|core\s+competencies|competencies)$",
        re.IGNORECASE,
    ),
    "Projects": re.compile(
        r"^(projects|personal\s+projects|key\s+projects)$",
        re.IGNORECASE,
    ),
}

def _canonical_name(raw: str) -> str:
    for name, pattern in SECTION_PATTERNS.items():
        if pattern.fullmatch(raw.strip()):
            return name
    return raw.strip().title()

def extract_sections(text: str) -> list[Section]:
    sections: list[Section] = []
    current_name: str | None = None
    current_lines: list[str] = []

    def flush() -> None:
        if current_name is None:
            return
        content = "\n".join(current_lines).strip()
        if content:
            sections.append(Section(name=current_name, content=content))

    for line in text.splitlines():
        candidate = line.strip()
        matched_name = None
        if candidate and len(candidate) <= 60:
            for name, pattern in SECTION_PATTERNS.items():
                if pattern.fullmatch(candidate):
                    matched_name = name
                    break

        if matched_name:
            flush()
            current_name = matched_name
            current_lines = []
        elif current_name is not None:
            current_lines.append(line)

    flush()
    return sections
