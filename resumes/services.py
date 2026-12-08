
import re
from pathlib import Path

import fitz
from docx import Document


SKILL_DATABASE = [
    "Python", "Java", "JavaScript", "C++",
    "Django", "Flask", "FastAPI",
    "Machine Learning", "Deep Learning",
    "Artificial Intelligence", "NLP",
    "Natural Language Processing",
    "TensorFlow", "PyTorch", "Keras",
    "Scikit-learn", "Pandas", "NumPy",
    "SQL", "MySQL", "PostgreSQL",
    "MongoDB", "AWS", "Azure",
    "Docker", "Kubernetes",
    "React", "HTML", "CSS",
    "LangChain", "LangGraph", "RAG",
    "LLM", "Generative AI",
    "Power BI", "Tableau",
    "Git", "REST API"
]


def extract_pdf(file_path):
    text = []

    with fitz.open(file_path) as pdf:
        for page in pdf:
            text.append(page.get_text())

    return "\n".join(text)


def extract_docx(file_path):
    document = Document(file_path)

    paragraphs = [
        paragraph.text
        for paragraph in document.paragraphs
    ]

    for table in document.tables:
        for row in table.rows:
            paragraphs.append(
                " ".join(cell.text for cell in row.cells)
            )

    return "\n".join(paragraphs)


def extract_resume_text(file_path):

    extension = Path(file_path).suffix.lower()

    if extension == ".pdf":
        return extract_pdf(file_path)

    elif extension == ".docx":
        return extract_docx(file_path)

    else:
        raise ValueError("Unsupported resume format")


def extract_email(text):

    match = re.search(
        r'[\w.+-]+@[\w-]+\.[\w.-]+',
        text
    )

    return match.group(0) if match else ""


def extract_phone(text):

    match = re.search(
        r'(?<!\d)(?:\+?\d{1,3}[-\s]?)?\d{10}(?!\d)',
        text
    )

    return match.group(0) if match else ""


def extract_name(text):

    lines = [
        line.strip()
        for line in text.splitlines()
        if line.strip()
    ]

    for line in lines[:8]:

        if (
            "@" not in line
            and not re.search(r'\d', line)
            and len(line.split()) >= 2
            and len(line) <= 70
        ):
            return line

    return ""


def extract_skills(text):

    normalized_text = re.sub(
        r'[^a-z0-9+#.]',
        ' ',
        text.lower()
    )

    found_skills = []

    for skill in SKILL_DATABASE:

        normalized_skill = re.sub(
            r'[^a-z0-9+#.]',
            ' ',
            skill.lower()
        ).strip()

        pattern = (
            r'(?<![a-z0-9])'
            + re.escape(normalized_skill)
            + r'(?![a-z0-9])'
        )

        if re.search(pattern, normalized_text):
            found_skills.append(skill)

    return found_skills


def analyze_resume(file_path):

    text = extract_resume_text(file_path)

    if not text.strip():
        raise ValueError(
            "No readable text found in the resume. "
            "Scanned image PDFs are not supported."
        )

    return {
        "extracted_text": text,
        "full_name": extract_name(text),
        "email": extract_email(text),
        "phone": extract_phone(text),
        "skills": extract_skills(text),
    }
