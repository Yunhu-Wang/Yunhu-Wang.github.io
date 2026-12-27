#!/usr/bin/env python3
"""Generate citations.json snapshot from OpenAlex for papers listed in content.js."""

import datetime
import json
import pathlib
import re
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
CONTENT = ROOT / "content.js"
OUTPUT = ROOT / "citations.json"
HEADERS = {
    "User-Agent": "academic-homepage-citation-update/1.0 (mailto:yhwang_smu@shmtu.edu.cn)"
}


def doi_key(value):
    v = str(value or "").strip().lower()
    for prefix in ("https://doi.org/", "http://doi.org/", "https://dx.doi.org/", "doi:"):
        if v.startswith(prefix):
            v = v[len(prefix):]
    return v.strip()


def dois_from_content(text):
    return [doi_key(m.group(1)) for m in re.finditer(r'\bdoi\s*:\s*"(10\.\d{4,9}/[^\s"]+)"', text)]


def fetch_chunk(dois):
    filt = "doi:" + "|".join("https://doi.org/" + d for d in dois)
    url = "https://api.openalex.org/works?" + urllib.parse.urlencode(
        {"filter": filt, "per-page": "100", "select": "doi,cited_by_count"}
    )
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=45) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main():
    dois = sorted(set(d for d in dois_from_content(CONTENT.read_text(encoding="utf-8")) if d))
    by_doi = {}
    for i in range(0, len(dois), 50):
        data = fetch_chunk(dois[i:i + 50])
        for work in data.get("results", []):
            key = doi_key(work.get("doi") or "")
            if key and isinstance(work.get("cited_by_count"), int):
                by_doi[key] = work["cited_by_count"]

    payload = {
        "source": "OpenAlex",
        "updated": datetime.date.today().isoformat(),
        "count": len(by_doi),
        "byDoi": by_doi,
    }
    OUTPUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("Wrote {}: {} / {} DOIs matched".format(OUTPUT, len(by_doi), len(dois)))


if __name__ == "__main__":
    main()
