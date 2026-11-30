#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Check that documentation URLs in release-facing files resolve to existing WasmGPU docs pages.

Scans release-facing files for documentation URLs such as `docs/<section>/<slug>/` or
`https://zushah.github.io/WasmGPU/docs/<section>/<slug>/` and confirms that
`./website/docs/<section>/<slug>.md` (or `<section>/index.md`) exists. Read-only.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

DOCS_ROOT = Path("website/docs")
DEFAULT_FILES = ["README.md", "website/home", "website/examples", "website/performance", "website/docs/script.js", "scripts/website_videos.py"]
ENTRYPOINT_RE = re.compile(r"(?<![\w.-])(?:website/)?docs/([a-z][a-z0-9_-]*)/(?:([a-z0-9_][a-z0-9_-]*)(?=[/\"'#)\s?]|$))?")
SUFFIXES = {".md", ".html", ".js", ".py", ".json", ".css"}

def files(entries: list[str]) -> list[Path]:
    result: list[Path] = []
    for entry in entries:
        path = Path(entry)
        if path.is_dir():
            result.extend(sorted(item for item in path.rglob("*") if item.is_file() and item.suffix.lower() in SUFFIXES))
        elif path.is_file():
            result.append(path)
    return result

def main() -> int:
    parser = argparse.ArgumentParser(description="Check documentation URLs in release-facing files.")
    parser.add_argument("paths", nargs="*", default=DEFAULT_FILES, help="files or directories to scan (default: README, website pages, docs script, video script)")
    args = parser.parse_args()
    if not DOCS_ROOT.is_dir():
        print("error: run from the repository root", file=sys.stderr)
        return 2
    sections = {item.name for item in DOCS_ROOT.iterdir() if item.is_dir()}
    broken = 0
    checked = 0
    for file in files(args.paths):
        try:
            text = file.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        for number, line in enumerate(text.splitlines(), start=1):
            for match in ENTRYPOINT_RE.finditer(line):
                section, slug = match.group(1), match.group(2)
                if section not in sections:
                    continue
                checked += 1
                target = DOCS_ROOT / section / ("index.md" if slug in {None, "index"} else f"{slug}.md")
                if not target.is_file():
                    broken += 1
                    print(f"BROKEN {file.as_posix()}:{number}: '{match.group(0)}' has no page {target.as_posix()}")
    print(f"Checked {checked} documentation URL(s); {broken} broken.")
    return 1 if broken else 0

if __name__ == "__main__":
    raise SystemExit(main())
