#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Record and check which WasmGPU overview videos are current for the target version.

Identical copies of this script live in the maintain-docs and prepare-release skills so that the
two skills stay independent while sharing one render-record format. Keep the copies identical.

The record lives at ./.cache/videos-v<version>.json, where <version> comes from ./package.json.
Rendering any video also rewrites the general wasmgpu poster title card; `write` refreshes that
poster hash when the recorded wasmgpu render is otherwise current. A video is current when the record was written for the current package version, the shared
(non-video) part of ./scripts/website_videos.py and the fonts are unchanged, the video's own
section of the script is unchanged, and its MP4, WebVTT captions, and poster title card still
match the recorded hashes. Run `write` only after `npm run videos` succeeded for those videos.
"""

from __future__ import annotations

import argparse
import ast
import datetime as dt
import hashlib
import json
import re
import sys
from pathlib import Path

SCRIPT = Path("scripts/website_videos.py")
PACKAGE = Path("package.json")
FONTS = Path("assets/fonts")
GENERAL = "wasmgpu"
BANNER_RE = re.compile(r"^# =+ Video: ([a-z0-9_-]+) =+$", re.MULTILINE)

def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def sha256_file(path: Path) -> str | None:
    return sha256_bytes(path.read_bytes()) if path.is_file() else None

def package_version() -> str:
    return json.loads(PACKAGE.read_text(encoding="utf-8"))["version"]

def record_path(version: str) -> Path:
    return Path(".cache") / f"videos-v{version}.json"

def outputs(name: str) -> list[Path]:
    return [Path("assets/videos") / f"{name}.mp4", Path("assets/videos") / f"{name}.vtt", Path("assets/images") / f"website-video-{name}.png"]

def sections(source: str) -> dict[str, tuple[int, int]]:
    tree = ast.parse(source)
    scenes: dict[str, str] = {}
    for node in ast.walk(tree):
        if isinstance(node, ast.Call) and getattr(node.func, "id", None) == "VideoSpec" and len(node.args) >= 2:
            if isinstance(node.args[0], ast.Constant) and isinstance(node.args[1], ast.Constant):
                scenes[str(node.args[0].value)] = str(node.args[1].value)
    class_end = {node.name: node.end_lineno or node.lineno for node in tree.body if isinstance(node, ast.ClassDef)}
    banners = [(match.group(1), source.count("\n", 0, match.start()) + 1) for match in BANNER_RE.finditer(source)]
    result: dict[str, tuple[int, int]] = {}
    total = len(source.splitlines())
    for index, (name, start) in enumerate(banners):
        end = banners[index + 1][1] - 1 if index + 1 < len(banners) else class_end.get(scenes.get(name, ""), total)
        result[name] = (start, end)
    missing = sorted(set(scenes) - set(result))
    if missing:
        raise SystemExit(f"error: no '# === Video: <name> ===' banner for {missing} in {SCRIPT}")
    return result

def fingerprints() -> tuple[str, dict[str, str]]:
    source = SCRIPT.read_text(encoding="utf-8")
    lines = source.splitlines()
    spans = sections(source)
    owned = set()
    per_video: dict[str, str] = {}
    for name, (start, end) in spans.items():
        per_video[name] = sha256_bytes("\n".join(lines[start - 1 : end]).encode("utf-8"))
        owned.update(range(start, end + 1))
    shared = "\n".join(line for number, line in enumerate(lines, start=1) if number not in owned)
    font_hashes = "".join(f"{path.name}:{sha256_file(path)}\n" for path in sorted(FONTS.glob("*")) if path.is_file())
    return sha256_bytes((shared + "\n" + font_hashes).encode("utf-8")), per_video

def load(version: str) -> dict:
    path = record_path(version)
    if not path.is_file():
        return {"version": version, "videos": {}}
    return json.loads(path.read_text(encoding="utf-8"))

def check(names: list[str]) -> int:
    version = package_version()
    shared, per_video = fingerprints()
    record = load(version)
    selected = names or sorted(per_video)
    stale: list[str] = []
    for name in selected:
        if name not in per_video:
            print(f"error: unknown video {name!r}; known: {', '.join(sorted(per_video))}", file=sys.stderr)
            return 2
        entry = record.get("videos", {}).get(name)
        reasons: list[str] = []
        if entry is None:
            reasons.append(f"no render recorded for v{version}")
        else:
            if entry.get("shared_sha256") != shared:
                reasons.append("shared script code or fonts changed since render")
            if entry.get("section_sha256") != per_video[name]:
                reasons.append("video section changed since render")
            for path in outputs(name):
                if sha256_file(path) != entry.get("outputs", {}).get(path.as_posix()):
                    reasons.append(f"{path.as_posix()} differs from the recorded render")
        if reasons:
            stale.append(name)
            print(f"STALE {name}: " + "; ".join(reasons))
        else:
            print(f"current {name}: rendered {entry.get('rendered_at')} for v{version}")
    if stale:
        print(f"Re-render with: npm run videos -- {' '.join(stale)}")
        return 1
    print(f"All {len(selected)} selected video(s) are current for v{version}.")
    return 0

def write(names: list[str]) -> int:
    version = package_version()
    shared, per_video = fingerprints()
    record = load(version)
    selected = names or sorted(per_video)
    now = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    for name in selected:
        if name not in per_video:
            print(f"error: unknown video {name!r}", file=sys.stderr)
            return 2
        missing = [path.as_posix() for path in outputs(name) if not path.is_file()]
        if missing:
            print(f"error: {name} is missing rendered outputs {missing}", file=sys.stderr)
            return 1
        record.setdefault("videos", {})[name] = {
            "rendered_at": now,
            "shared_sha256": shared,
            "section_sha256": per_video[name],
            "outputs": {path.as_posix(): sha256_file(path) for path in outputs(name)},
        }
    general = record.get("videos", {}).get(GENERAL)
    if GENERAL not in selected and general and general.get("shared_sha256") == shared and general.get("section_sha256") == per_video.get(GENERAL):
        poster = outputs(GENERAL)[2]
        general.setdefault("outputs", {})[poster.as_posix()] = sha256_file(poster)
    record["version"] = version
    path = record_path(version)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(record, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(f"Recorded {len(selected)} video render(s) for v{version} in {path.as_posix()}.")
    return 0

def main() -> int:
    parser = argparse.ArgumentParser(description="Record or check WasmGPU overview-video renders for the package version.")
    parser.add_argument("command", choices=["check", "write"], help="check: report stale videos; write: record renders that just succeeded")
    parser.add_argument("names", nargs="*", help="video names (default: all)")
    args = parser.parse_args()
    if not SCRIPT.is_file() or not PACKAGE.is_file():
        print("error: run from the repository root", file=sys.stderr)
        return 2
    return check(args.names) if args.command == "check" else write(args.names)

if __name__ == "__main__":
    raise SystemExit(main())
