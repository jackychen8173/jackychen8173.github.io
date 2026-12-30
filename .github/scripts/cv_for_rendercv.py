"""Write a copy of _data/cv.yml that RenderCV accepts.

The website and RenderCV expect different field names. _data/cv.yml is written for
the website, so this script makes a temporary copy for the PDF.

Usage: python .github/scripts/cv_for_rendercv.py _data/cv.yml .rendercv/cv.yml
"""

import sys
from pathlib import Path

import yaml

SITE_URL = "https://jackychen8173.github.io"
SOCIAL_FIELDS = ("name", "location", "email", "phone", "website", "social_networks")
PRESENT = "present"


def dates(entry):
    """RenderCV only accepts "present" in lower case."""
    entry = dict(entry)
    if str(entry.get("end_date", "")).lower() == PRESENT:
        entry["end_date"] = PRESENT
    return entry


def link(text, url):
    if not url:
        return text
    return f"[{text}]({SITE_URL + url if url.startswith('/') else url})"


def education(entry):
    entry = dates(entry)
    study_type = entry.pop("studyType", None)
    if study_type:
        entry["area"] = f"{study_type}, {entry['area']}"
    return entry


def experience(entry):
    entry = dates(entry)
    entry["company"] = link(entry["company"], entry.pop("url", None))
    return entry


def project(entry):
    entry = dates(entry)
    entry["name"] = link(entry["name"], entry.pop("url", None))
    return entry


def one_line(entry):
    return {"label": entry["name"], "details": entry.get("keywords") or entry.get("summary")}


CONVERTERS = {
    "Education": education,
    "Experience": experience,
    "Projects": project,
    "Skills": one_line,
    "Languages": one_line,
    "Interests": one_line,
}


def convert(cv):
    result = {field: cv[field] for field in SOCIAL_FIELDS if cv.get(field)}
    if cv.get("label"):
        result["headline"] = cv["label"]

    sections = {}
    if cv.get("summary"):
        sections["Summary"] = [cv["summary"]]
    for title, entries in cv["sections"].items():
        converter = CONVERTERS.get(title, lambda entry: entry)
        sections[title] = [converter(entry) for entry in entries]
    result["sections"] = sections
    return result


def main():
    source, target = Path(sys.argv[1]), Path(sys.argv[2])
    # BaseLoader keeps dates such as 2025-09 as the text that was typed
    cv = yaml.load(source.read_text(encoding="utf-8"), Loader=yaml.BaseLoader)["cv"]
    target.parent.mkdir(parents=True, exist_ok=True)
    with open(target, "w", encoding="utf-8", newline="\n") as file:
        yaml.safe_dump({"cv": convert(cv)}, file, allow_unicode=True, sort_keys=False)


if __name__ == "__main__":
    main()
