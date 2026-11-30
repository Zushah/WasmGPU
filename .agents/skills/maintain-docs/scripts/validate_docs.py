#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Validate and optionally normalize WasmGPU Markdown documentation."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit

MARKDOWN_LINK_RE = re.compile(r"(?<!!)\[[^\]]*\]\(([^)\n]+)\)")
HTML_COMMENT_RE = re.compile(r"<!--.*?-->", re.DOTALL)
INLINE_CODE_RE = re.compile(r"(`+)[^\n]*?\1")
HTML_ASSET_RE = re.compile(r"\b(src|poster)\s*=\s*\"([^\"]+)\"")
MERMAID_RE = re.compile(r"```mermaid\n(.*?)```", re.DOTALL)
ENGINE_LABEL_RE = re.compile(r'ENG\["WasmGPU(?: v(\d+\.\d+\.\d+))?"\]')
ENTRYPOINT_RE = re.compile(r"(?<![\w.-])(?:website/)?docs/([a-z][a-z0-9_-]*)/(?:([a-z0-9_][a-z0-9_-]*)(?=[/\"'#)\s?]|$))?")
EXTERNAL_SCHEMES = {"http", "https", "mailto", "tel", "data"}
FIRST_HEADINGS = ("Summary", "Syntax")
LAST_HEADING = "See Also"
PLACEHOLDER_PATTERNS = [
    re.compile(r"No additional descriptor expansion", re.IGNORECASE),
    re.compile(r"TODO\(source needed"),
    re.compile(r"\b(?:TODO|TBD|FIXME)\b"),
    re.compile(r"\blorem ipsum\b", re.IGNORECASE),
]
DEFAULT_ENTRYPOINT_FILES = [
    "README.md",
    "website/home",
    "website/examples",
    "website/performance",
    "website/docs/script.js",
    "scripts/website_videos.py",
]
DEFAULT_DIAGRAM_COPIES = ["index.md", "architecture/index.md"]

def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Validate UTF-8, LF endings, final newlines, local Markdown links, "
            "and optional inbound links, naming, page structure, assets, "
            "external entrypoints, and diagram copies under ./website/docs/."
        )
    )
    parser.add_argument(
        "--docs-root",
        type=Path,
        default=Path("website/docs"),
        help="Documentation root relative to the current directory.",
    )
    selection = parser.add_mutually_exclusive_group(required=True)
    selection.add_argument(
        "--all",
        action="store_true",
        help="Select every Markdown file under the documentation root.",
    )
    selection.add_argument(
        "--files",
        nargs="+",
        type=Path,
        help="Select explicit Markdown files inside the documentation root.",
    )
    parser.add_argument(
        "--normalize-lf",
        action="store_true",
        help="Normalize selected files to LF with exactly one final newline.",
    )
    parser.add_argument(
        "--require-inbound",
        nargs="+",
        type=Path,
        default=[],
        help="Require each listed Markdown page to have an inbound Markdown link.",
    )
    parser.add_argument(
        "--check-naming",
        action="store_true",
        help="Require each selected non-index page filename to match its title namepath.",
    )
    parser.add_argument(
        "--check-skeleton",
        action="store_true",
        help="Require Summary and Syntax first, See Also last, no duplicate or empty sections, and no placeholder text.",
    )
    parser.add_argument(
        "--check-assets",
        action="store_true",
        help="Resolve raw HTML src and poster asset paths in selected pages.",
    )
    parser.add_argument(
        "--check-entrypoints",
        action="store_true",
        help="Resolve docs URLs found in README, website pages, and scripts against existing pages (read-only).",
    )
    parser.add_argument(
        "--entrypoint-files",
        nargs="+",
        default=DEFAULT_ENTRYPOINT_FILES,
        help="Files or directories scanned by --check-entrypoints, relative to the repository root.",
    )
    parser.add_argument(
        "--check-diagram-sync",
        action="store_true",
        help="Require docs Mermaid diagram copies to match ARCHITECTURE.md apart from the release-version label.",
    )
    parser.add_argument(
        "--architecture",
        type=Path,
        default=Path("ARCHITECTURE.md"),
        help="Architecture file used by --check-diagram-sync.",
    )
    parser.add_argument(
        "--expect-version",
        help="Release version expected in docs diagram labels; defaults to the package.json version.",
    )
    parser.add_argument(
        "--release-checks",
        action="store_true",
        help="Enable naming, skeleton, asset, entrypoint, and diagram-sync checks.",
    )
    parser.add_argument(
        "--skip-format",
        action="store_true",
        help="Skip UTF-8 and line-ending validation.",
    )
    parser.add_argument(
        "--skip-links",
        action="store_true",
        help="Skip local Markdown link and inbound-link validation.",
    )
    parser.add_argument(
        "--max-errors",
        type=int,
        default=50,
        help="Maximum error details to print; use 0 for no limit (default: 50).",
    )
    args = parser.parse_args()
    if args.release_checks:
        args.check_naming = True
        args.check_skeleton = True
        args.check_assets = True
        args.check_entrypoints = True
        args.check_diagram_sync = True
    if args.normalize_lf and args.skip_format:
        parser.error("--normalize-lf cannot be combined with --skip-format")
    if args.require_inbound and args.skip_links:
        parser.error("--require-inbound cannot be combined with --skip-links")
    if args.max_errors < 0:
        parser.error("--max-errors must be zero or greater")
    return args

def resolve_inside(root: Path, path: Path) -> Path:
    if path.is_absolute():
        candidates = [path]
    else:
        cwd_candidate = Path.cwd() / path
        candidates = [cwd_candidate]
        if not cwd_candidate.exists():
            candidates.append(root / path)
    for candidate in candidates:
        resolved = candidate.resolve()
        try:
            resolved.relative_to(root)
        except ValueError:
            continue
        return resolved
    raise ValueError(f"path is outside documentation root: {path}")

def select_files(root: Path, args: argparse.Namespace) -> list[Path]:
    if args.all:
        files = sorted(root.rglob("*.md"))
    else:
        files = [resolve_inside(root, path) for path in args.files]
    errors: list[str] = []
    unique: list[Path] = []
    seen: set[Path] = set()
    for path in files:
        if path in seen:
            continue
        seen.add(path)
        if path.suffix.lower() != ".md":
            errors.append(f"{path}: expected a .md file")
        elif not path.is_file():
            errors.append(f"{path}: file does not exist")
        else:
            unique.append(path)
    if errors:
        raise ValueError("\n".join(errors))
    if not unique:
        raise ValueError("no Markdown files selected")
    return unique

def prepare_normalized_lf(path: Path) -> bytes:
    data = path.read_bytes()
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError as exc:
        raise ValueError(f"{path}: invalid UTF-8: {exc}") from exc
    normalized = text.replace("\r\n", "\n").replace("\r", "\n")
    normalized = normalized.rstrip("\n") + "\n"
    return normalized.encode("utf-8")

def validate_format(path: Path) -> list[str]:
    errors: list[str] = []
    data = path.read_bytes()
    try:
        data.decode("utf-8")
    except UnicodeDecodeError as exc:
        return [f"{path}: invalid UTF-8: {exc}"]
    if b"\r" in data:
        errors.append(f"{path}: contains CR or CRLF line endings; expected LF")
    if not data.endswith(b"\n"):
        errors.append(f"{path}: missing final LF newline")
    elif data.endswith(b"\n\n"):
        errors.append(f"{path}: has more than one trailing newline")
    return errors

def extract_target(raw_target: str) -> str:
    target = raw_target.strip()
    if target.startswith("<") and ">" in target:
        return target[1 : target.index(">")]
    if " " in target:
        target = target.split(" ", 1)[0]
    return target

def resolve_markdown_target(source: Path, raw_target: str) -> Path | None:
    target = extract_target(raw_target)
    if not target or target.startswith("#") or target.startswith("/"):
        return None
    split = urlsplit(target)
    if split.scheme.lower() in EXTERNAL_SCHEMES or split.netloc:
        return None
    decoded_path = unquote(split.path)
    if decoded_path.lower().endswith(".md"):
        return (source.parent / decoded_path).resolve()
    if decoded_path.endswith("/") or decoded_path in {".", ".."}:
        return (source.parent / decoded_path / "index.md").resolve()
    return None

def strip_fences(text: str) -> str:
    visible: list[str] = []
    fence_char: str | None = None
    fence_length = 0
    for line in text.splitlines(keepends=True):
        stripped = line.lstrip()
        marker_char = stripped[:1]
        marker_length = (
            len(stripped) - len(stripped.lstrip(marker_char))
            if marker_char in {"`", "~"}
            else 0
        )
        if fence_char is not None:
            if (
                marker_char == fence_char
                and marker_length >= fence_length
                and not stripped[marker_length:].strip()
            ):
                fence_char = None
                fence_length = 0
            if line.endswith("\n"):
                visible.append("\n")
            continue
        if marker_length >= 3:
            fence_char = marker_char
            fence_length = marker_length
            if line.endswith("\n"):
                visible.append("\n")
            continue
        visible.append(line)
    return "".join(visible)

def linkable_markdown(text: str) -> str:
    without_comments = HTML_COMMENT_RE.sub("", strip_fences(text))
    return INLINE_CODE_RE.sub("", without_comments)

def build_link_graph(root: Path) -> tuple[list[str], dict[Path, set[Path]]]:
    errors: list[str] = []
    inbound: dict[Path, set[Path]] = {}
    for source in sorted(root.rglob("*.md")):
        try:
            text = source.read_text(encoding="utf-8")
        except UnicodeDecodeError as exc:
            errors.append(f"{source}: invalid UTF-8 while checking links: {exc}")
            continue
        for raw_target in MARKDOWN_LINK_RE.findall(linkable_markdown(text)):
            target = resolve_markdown_target(source, raw_target)
            if target is None:
                continue
            try:
                target.relative_to(root)
            except ValueError:
                continue
            if not target.is_file():
                errors.append(
                    f"{source}: broken local Markdown link to {extract_target(raw_target)}"
                )
                continue
            inbound.setdefault(target, set()).add(source)
    return errors, inbound

def expected_filename(title: str) -> str:
    return re.sub(r"[.#]", "-", title).lower() + ".md"

def page_title(text: str) -> str | None:
    first = text.split("\n", 1)[0]
    if not first.startswith("# "):
        return None
    return first[2:].strip()

def validate_naming(path: Path, text: str) -> list[str]:
    if path.name == "index.md":
        return []
    title = page_title(text)
    if title is None:
        return [f"{path}: first line must be a '# <namepath>' title"]
    expected = expected_filename(title)
    if path.name != expected:
        return [f"{path}: filename does not match title '{title}'; expected {expected}"]
    return []

def sections(text: str) -> list[tuple[str, str]]:
    visible = strip_fences(text)
    raw_lines = text.split("\n")
    visible_lines = visible.split("\n")
    result: list[tuple[str, list[str]]] = []
    for raw, seen in zip(raw_lines, visible_lines):
        if seen.startswith("## "):
            result.append((seen[3:].strip(), []))
        elif result:
            result[-1][1].append(raw)
    return [(name, "\n".join(body)) for name, body in result]

def validate_skeleton(path: Path, text: str) -> list[str]:
    errors: list[str] = []
    visible = HTML_COMMENT_RE.sub("", strip_fences(text))
    for pattern in PLACEHOLDER_PATTERNS:
        match = pattern.search(visible)
        if match:
            errors.append(f"{path}: contains placeholder text '{match.group(0)}'")
    if "TODO(source needed" in text and not any("TODO(source needed" in error for error in errors):
        errors.append(f"{path}: contains an unresolved audit uncertainty marker")
    if path.name == "index.md":
        return errors
    found = sections(text)
    names = [name for name, _ in found]
    if names[:2] != list(FIRST_HEADINGS):
        errors.append(f"{path}: sections must begin with ## Summary then ## Syntax; found {names[:2]}")
    if not names or names[-1] != LAST_HEADING:
        errors.append(f"{path}: last section must be ## See Also")
    duplicates = sorted({name for name in names if names.count(name) > 1})
    if duplicates:
        errors.append(f"{path}: duplicate sections {duplicates}")
    for name, body in found:
        if not body.strip():
            errors.append(f"{path}: section ## {name} is empty")
        elif name == "Type Details":
            code = re.findall(r"```[a-z]*\n(.*?)```", body, re.DOTALL)
            prose = strip_fences(body).strip()
            meaningful = [line for block in code for line in block.splitlines() if line.strip() and not line.strip().startswith("//")]
            if not prose and not meaningful:
                errors.append(f"{path}: ## Type Details has no real type content; remove the section")
    return errors

def page_url_dir(root: Path, page: Path) -> PurePosixPath:
    relative = PurePosixPath(page.relative_to(root).as_posix())
    if relative.name == "index.md":
        return relative.parent
    return relative.parent / relative.stem

def normalize_posix(path: PurePosixPath) -> PurePosixPath | None:
    parts: list[str] = []
    for part in path.parts:
        if part in {"", "."}:
            continue
        if part == "..":
            if not parts:
                return None
            parts.pop()
        else:
            parts.append(part)
    return PurePosixPath(*parts) if parts else PurePosixPath(".")

def validate_assets(root: Path, repo: Path, path: Path, text: str) -> list[str]:
    errors: list[str] = []
    visible = HTML_COMMENT_RE.sub("", strip_fences(text))
    base = page_url_dir(root, path)
    for attribute, value in HTML_ASSET_RE.findall(visible):
        split = urlsplit(value)
        if split.scheme or split.netloc or value.startswith("/"):
            continue
        site_path = normalize_posix(base / unquote(split.path))
        if site_path is None:
            errors.append(f"{path}: {attribute}=\"{value}\" escapes the documentation site")
            continue
        if site_path.parts and site_path.parts[0] == "assets":
            candidate = repo / site_path.as_posix()
        else:
            candidate = root / site_path.as_posix()
        if not candidate.is_file():
            errors.append(f"{path}: {attribute}=\"{value}\" does not resolve to {candidate.relative_to(repo) if candidate.is_relative_to(repo) else candidate}")
    return errors

def iter_entrypoint_files(repo: Path, entries: list[str]) -> list[Path]:
    files: list[Path] = []
    for entry in entries:
        path = (repo / entry).resolve()
        if path.is_dir():
            files.extend(sorted(item for item in path.rglob("*") if item.is_file() and item.suffix.lower() in {".md", ".html", ".js", ".py", ".json", ".css"}))
        elif path.is_file():
            files.append(path)
    return files

def validate_entrypoints(root: Path, repo: Path, entries: list[str]) -> list[str]:
    errors: list[str] = []
    sections_present = {item.name for item in root.iterdir() if item.is_dir()}
    for file in iter_entrypoint_files(repo, entries):
        try:
            text = file.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        for line_number, line in enumerate(text.splitlines(), start=1):
            for match in ENTRYPOINT_RE.finditer(line):
                section, slug = match.group(1), match.group(2)
                if section not in sections_present:
                    continue
                if slug is None or slug == "index":
                    target = root / section / "index.md"
                else:
                    target = root / section / f"{slug}.md"
                if not target.is_file():
                    errors.append(f"{file.relative_to(repo)}:{line_number}: docs URL '{match.group(0)}' has no page {target.relative_to(repo)}")
    return errors

def package_version(repo: Path) -> str | None:
    try:
        return json.loads((repo / "package.json").read_text(encoding="utf-8"))["version"]
    except (OSError, KeyError, ValueError):
        return None

def validate_diagram_sync(root: Path, repo: Path, architecture: Path, expected_version: str | None) -> list[str]:
    errors: list[str] = []
    if not architecture.is_file():
        return [f"{architecture}: architecture file does not exist"]
    reference_blocks = MERMAID_RE.findall(architecture.read_text(encoding="utf-8"))
    if not reference_blocks:
        return [f"{architecture}: no Mermaid diagram found"]
    reference = ENGINE_LABEL_RE.sub('ENG["WasmGPU"]', reference_blocks[0]).rstrip()
    for relative in DEFAULT_DIAGRAM_COPIES:
        copy = root / relative
        if not copy.is_file():
            errors.append(f"{copy}: diagram copy does not exist")
            continue
        blocks = MERMAID_RE.findall(copy.read_text(encoding="utf-8"))
        if not blocks:
            errors.append(f"{copy}: no Mermaid diagram found")
            continue
        labels = ENGINE_LABEL_RE.findall(blocks[0])
        if expected_version and labels != [expected_version]:
            errors.append(f"{copy}: engine node label should read WasmGPU v{expected_version}; found {['v' + label if label else 'no version' for label in labels]}")
        normalized = ENGINE_LABEL_RE.sub('ENG["WasmGPU"]', blocks[0]).rstrip()
        if normalized != reference:
            reference_lines = reference.splitlines()
            copy_lines = normalized.splitlines()
            differing = [index + 1 for index in range(max(len(reference_lines), len(copy_lines))) if (reference_lines[index] if index < len(reference_lines) else None) != (copy_lines[index] if index < len(copy_lines) else None)]
            errors.append(f"{copy}: Mermaid diagram differs from {architecture.name} at diagram lines {differing[:12]}{' ...' if len(differing) > 12 else ''}")
    return errors

def main() -> int:
    args = parse_args()
    root = args.docs_root.resolve()
    repo = Path.cwd().resolve()
    if not root.is_dir():
        print(f"error: documentation root does not exist: {root}", file=sys.stderr)
        return 2
    try:
        selected = select_files(root, args)
        required_inbound = [
            resolve_inside(root, path) for path in args.require_inbound
        ]
    except ValueError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2
    errors: list[str] = []
    normalization_preflight_failed = False
    if args.normalize_lf:
        prepared: dict[Path, bytes] = {}
        for path in selected:
            try:
                prepared[path] = prepare_normalized_lf(path)
            except ValueError as exc:
                errors.append(str(exc))
        normalization_preflight_failed = bool(errors)
        if not normalization_preflight_failed:
            for path, data in prepared.items():
                path.write_bytes(data)
    if not normalization_preflight_failed and not args.skip_format:
        for path in selected:
            errors.extend(validate_format(path))
    if not normalization_preflight_failed and not args.skip_links:
        link_errors, inbound = build_link_graph(root)
        errors.extend(link_errors)
        for path in required_inbound:
            if not path.is_file():
                errors.append(f"{path}: required inbound page does not exist")
            elif not (inbound.get(path, set()) - {path}):
                errors.append(f"{path}: no inbound Markdown link found from another page")
    if not normalization_preflight_failed and (args.check_naming or args.check_skeleton or args.check_assets):
        for path in selected:
            try:
                text = path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                continue
            if args.check_naming:
                errors.extend(validate_naming(path, text))
            if args.check_skeleton:
                errors.extend(validate_skeleton(path, text))
            if args.check_assets:
                errors.extend(validate_assets(root, repo, path, text))
    if not normalization_preflight_failed and args.check_entrypoints:
        errors.extend(validate_entrypoints(root, repo, args.entrypoint_files))
    if not normalization_preflight_failed and args.check_diagram_sync:
        expected = args.expect_version or package_version(repo)
        errors.extend(validate_diagram_sync(root, repo, args.architecture.resolve(), expected))
    if errors:
        shown_errors = errors if args.max_errors == 0 else errors[: args.max_errors]
        for error in shown_errors:
            print(f"ERROR: {error}", file=sys.stderr)
        omitted = len(errors) - len(shown_errors)
        if omitted:
            print(f"... {omitted} additional error(s) omitted.", file=sys.stderr)
        print(
            f"Validation failed with {len(errors)} error(s) across "
            f"{len(selected)} selected file(s).",
            file=sys.stderr,
        )
        return 1
    action = "Normalized and validated" if args.normalize_lf else "Validated"
    print(f"{action} {len(selected)} Markdown file(s) under {root}.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
