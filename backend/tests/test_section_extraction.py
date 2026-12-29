from app.extraction.sections import extract_sections


def test_extracts_standard_sections():
    text = """John Doe
john@example.com

Experience
Software Engineer at Acme
Built APIs and dashboards

Education
BSc Computer Science

Skills
Python, FastAPI, SQL
"""
    sections = extract_sections(text)
    assert [(section.name, section.content) for section in sections] == [
        ("Experience", "Software Engineer at Acme\nBuilt APIs and dashboards"),
        ("Education", "BSc Computer Science"),
        ("Skills", "Python, FastAPI, SQL"),
    ]

def test_handles_heading_variants_and_case():
    text = """WORK HISTORY
Engineer at Beta Corp

Technical Skills
Python

Academic Background
MSc Data Science
"""
    sections = {section.name: section.content for section in extract_sections(text)}
    assert sections["Experience"] == "Engineer at Beta Corp"
    assert sections["Skills"] == "Python"
    assert sections["Education"] == "MSc Data Science"

def test_ignores_unknown_headings():
    text = """Summary
Strong engineer

Experience
Built systems
"""
    sections = extract_sections(text)
    assert [section.name for section in sections] == ["Experience"]
