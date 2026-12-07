#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Report quality-versus-quantity statistics for WasmGPU documentation and overview videos.

The report is advisory. It measures growth, flags release-note language, placeholder text,
implementation-detail vocabulary, identifiers that no longer exist in source, stale source
paths in video section comments, and overview-video narration budgets. It never writes to the
repository unless --json names an output file, and it only runs read-only git commands.
"""

from __future__ import annotations

import argparse
import ast
import json
import re
import subprocess
import sys
from dataclasses import dataclass, field
from pathlib import Path

DOCS_ROOT = Path("website/docs")
VIDEO_SCRIPT = Path("scripts/website_videos.py")
VIDEOS_DIR = Path("assets/videos")
VIDEOS_REFS = ["refs/heads/videos", "refs/remotes/origin/videos"]
SOURCE_DIRS = [Path("typescript"), Path("python"), Path("wgsl")]
LIB_DECLARATIONS = [
    Path("node_modules/typescript/lib"),
    Path("node_modules/@webgpu/types/dist"),
]
FENCE_RE = re.compile(r"^(```|~~~).*?^\1\s*$", re.DOTALL | re.MULTILINE)
CODE_BLOCK_RE = re.compile(r"^(```|~~~)[^\n]*\n(.*?)^\1\s*$", re.DOTALL | re.MULTILINE)
INLINE_CODE_RE = re.compile(r"`([^`\n]+)`")
WORD_RE = re.compile(r"[A-Za-z0-9][A-Za-z0-9'’_-]*")
IDENT_RE = re.compile(r"[A-Za-z_$][\w$]*")
MEMBER_RE = re.compile(r"\.\s*([A-Za-z_$][\w$]*)")
API_TOKEN_RE = re.compile(r"\b(?:[a-z][a-z0-9]*[A-Z][\w$]*|[A-Z][a-z0-9]+[A-Z][\w$]*|[a-z][a-z0-9]*_[a-z0-9_]+)\b")
BANNER_RE = re.compile(r"^# =+ Video: ([a-z0-9_-]+) =+$", re.MULTILINE)
SOURCE_PATH_RE = re.compile(r"\./[A-Za-z0-9_./{},*-]+")
VTT_TIME_RE = re.compile(r"(\d{2}):(\d{2}):(\d{2})\.(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})\.(\d{3})")
RELEASE_LANGUAGE = [
    re.compile(r"\bv\d+\.\d+(?:\.\d+)?\b"),
    re.compile(r"\b(?:new|newly) (?:in|added|API|APIs|method|methods|option|options|feature|features)\b", re.IGNORECASE),
    re.compile(r"\bnow (?:supports?|accepts?|returns?|uses?|requires?|takes?|works?|runs?|has|have|provides?)\b", re.IGNORECASE),
    re.compile(r"\bno longer (?:supported|available|exists?|accepts?|returns?|required|needed to|uses?|takes?)\b", re.IGNORECASE),
    re.compile(r"\b(?:was|were|has been|have been) (?:renamed|replaced|deprecated|reworked|redesigned)\b", re.IGNORECASE),
    re.compile(r"\b(?:old|previous|former|legacy) (?:API|APIs|name|names|signature|signatures|behavior|behaviour|version|kernel|kernels)\b", re.IGNORECASE),
    re.compile(r"\binstead of the (?:old|previous|former)\b", re.IGNORECASE),
    re.compile(r"\b(?:breaking change|migration|migrate|migrating|deprecated|this release|the latest release)\b", re.IGNORECASE),
]
PLACEHOLDERS = [
    re.compile(r"No additional descriptor expansion", re.IGNORECASE),
    re.compile(r"TODO\(source needed[^)]*\)"),
    re.compile(r"\b(?:TODO|TBD|FIXME)\b"),
]
INTERNAL_DETAIL = [
    re.compile(r"\binternally\b", re.IGNORECASE),
    re.compile(r"\b(?:under the hood|behind the scenes)\b", re.IGNORECASE),
    re.compile(r"\b(?:SIMD128|SIMD|LLVM|Binaryen)\b"),
    re.compile(r"\b(?:sixteen-by-sixteen|\d+\s*[x×]\s*\d+) tiles?\b", re.IGNORECASE),
    re.compile(r"\btiles? in (?:workgroup|shared) memory\b", re.IGNORECASE),
    re.compile(r"\b(?:workgroup|shared) memory\b", re.IGNORECASE),
    re.compile(r"\b[\w/-]+\.rs\b"),
    re.compile(r"\bRust (?:function|module|struct|code)\b", re.IGNORECASE),
    re.compile(r"\bimplementation detail\b", re.IGNORECASE),
]
GLOBAL_ALLOWLIST = set("""
console log warn error info debug assert table document window globalThis querySelector querySelectorAll getElementById
createElement appendChild addEventListener removeEventListener getContext getBoundingClientRect clientWidth clientHeight
width height style devicePixelRatio requestAnimationFrame cancelAnimationFrame performance now setTimeout setInterval
clearTimeout clearInterval fetch json text arrayBuffer blob then catch finally Promise resolve reject all allSettled async
await Math PI E sin cos tan asin acos atan atan2 sqrt cbrt abs min max floor ceil round trunc sign random hypot pow exp log2
log10 fround clz32 imul Number Infinity NaN isFinite isNaN parseFloat parseInt toFixed toPrecision toString valueOf String
padStart padEnd repeat split join includes indexOf lastIndexOf startsWith endsWith replace replaceAll trim toUpperCase
toLowerCase charCodeAt fromCharCode Array isArray from of push pop shift unshift slice splice concat map filter reduce
reduceRight forEach find findIndex findLast some every sort reverse fill keys values entries flat flatMap at length Object
assign freeze create defineProperty Map Set WeakMap WeakRef get has delete clear size Symbol iterator JSON parse stringify
Error TypeError RangeError undefined null true false BigInt Boolean Date ArrayBuffer SharedArrayBuffer DataView buffer
byteLength byteOffset subarray set Float32Array Float64Array Int8Array Int16Array Int32Array Uint8Array Uint8ClampedArray
Uint16Array Uint32Array BigInt64Array BigUint64Array getFloat32 getFloat64 getUint8 getUint16 getUint32 getInt32 setFloat32
setFloat64 setUint32 setInt32 WebAssembly Memory Instance Module instantiate instantiateStreaming compile exports grow
navigator gpu requestAdapter requestDevice GPUBuffer GPUDevice GPUQueue GPUTexture GPUTextureView GPUSampler GPUBindGroup
GPUBindGroupLayout GPUComputePipeline GPURenderPipeline GPUCommandEncoder GPUComputePassEncoder GPURenderPassEncoder
GPUBufferUsage GPUShaderStage GPUTextureUsage GPUMapMode GPUCanvasContext GPUAdapter mapAsync getMappedRange unmap
createBuffer writeBuffer submit finish beginComputePass dispatchWorkgroups setPipeline setBindGroup end destroy label
HTMLCanvasElement HTMLElement PointerEvent MouseEvent KeyboardEvent Event preventDefault clientX clientY offsetX offsetY
button buttons key code deltaY onload src Image ImageBitmap createImageBitmap OffscreenCanvas loadPyodide pyodide
runPython runPythonAsync loadPackage globals toJs toPy numpy np asarray float32 float64 uint32 int32 complex64 complex128
reshape shape dtype strides print len range import from as def return lambda self cls
altKey shiftKey ctrlKey metaKey pointerId pointerType localhost dom jsDelivr WebGPU WebAssembly JavaScript TypeScript glTF Pyodide NumPy MkDocs GitHub SoA AoS LaTeX WebVTT
""".split())

@dataclass
class PageStats:
    path: str
    status: str
    before_words: int | None
    after_words: int | None
    flags: list[str] = field(default_factory=list)
    details: dict[str, list[str]] = field(default_factory=dict)

@dataclass
class VideoStats:
    name: str
    before_words: int | None
    after_words: int | None
    before_chapters: list[str] | None
    after_chapters: list[str] | None
    caption_words: int | None
    caption_seconds: float | None
    head_caption_seconds: float | None
    narration_changed: bool
    outputs_changed: bool | None
    flags: list[str] = field(default_factory=list)
    details: dict[str, list[str]] = field(default_factory=dict)

def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Report WasmGPU documentation and overview-video quality statistics.")
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--all", action="store_true", help="Analyze every page under ./website/docs/.")
    selection.add_argument("--files", nargs="+", type=Path, help="Analyze explicit pages.")
    parser.add_argument("--against", default="index", help="Baseline for page word counts and default page selection: index, HEAD, or any git ref (default: index).")
    parser.add_argument("--video-against", default="HEAD", help="Baseline for overview-video narration budgets: index, HEAD, or any git ref (default: HEAD).")
    parser.add_argument("--growth-threshold", type=float, default=0.25, help="Flag pages whose prose grows by more than this fraction (default: 0.25).")
    parser.add_argument("--min-growth-words", type=int, default=40, help="Ignore growth smaller than this many words (default: 40).")
    parser.add_argument("--video-budget", type=float, default=0.10, help="Allowed narration word-count change per video as a fraction (default: 0.10).")
    parser.add_argument("--no-pages", action="store_true", help="Skip page analysis.")
    parser.add_argument("--no-videos", action="store_true", help="Skip overview-video analysis.")
    parser.add_argument("--max-rows", type=int, default=200, help="Maximum page rows to print; use 0 for no limit (default: 200).")
    parser.add_argument("--json", type=Path, help="Also write the full report as JSON to this path (use ./.cache/).")
    parser.add_argument("--fail-on-flags", action="store_true", help="Exit with status 1 when any flag is reported.")
    return parser.parse_args()

def git(*args: str, check: bool = True) -> str:
    result = subprocess.run(["git", *args], capture_output=True, text=True, encoding="utf-8", errors="replace")
    if check and result.returncode != 0:
        raise RuntimeError(result.stderr.strip() or f"git {' '.join(args)} failed")
    return result.stdout

def baseline_spec(ref: str, path: Path) -> str:
    posix = path.as_posix()
    return f":{posix}" if ref == "index" else f"{ref}:{posix}"

def read_baseline(ref: str, path: Path) -> str | None:
    result = subprocess.run(["git", "show", baseline_spec(ref, path)], capture_output=True)
    if result.returncode != 0:
        return None
    return result.stdout.decode("utf-8", errors="replace")

def changed_pages(ref: str) -> tuple[list[Path], list[Path], dict[Path, Path]]:
    diff_args = ["diff", "--name-status", "-M"]
    if ref != "index":
        diff_args.append(ref)
    diff_args += ["--", DOCS_ROOT.as_posix()]
    current: set[Path] = set()
    deleted: set[Path] = set()
    renamed: dict[Path, Path] = {}
    for line in git(*diff_args).splitlines():
        parts = line.split("\t")
        status = parts[0]
        if status.startswith("R") and len(parts) == 3:
            old, new = Path(parts[1]), Path(parts[2])
            if new.suffix == ".md":
                current.add(new)
                renamed[new] = old
            continue
        path = Path(parts[-1])
        if path.suffix != ".md":
            continue
        if status.startswith("D"):
            deleted.add(path)
        else:
            current.add(path)
    for name in git("ls-files", "--others", "--exclude-standard", "--", DOCS_ROOT.as_posix()).splitlines():
        if name.endswith(".md"):
            current.add(Path(name))
    return sorted(current), sorted(deleted), renamed

def strip_code(text: str) -> str:
    text = FENCE_RE.sub("", text)
    return re.sub(r"<!--.*?-->", "", text, flags=re.DOTALL)

def prose_words(text: str) -> int:
    prose = INLINE_CODE_RE.sub(" code ", strip_code(text))
    return len(WORD_RE.findall(prose))

def source_identifiers() -> set[str]:
    names: set[str] = set(GLOBAL_ALLOWLIST)
    for directory in SOURCE_DIRS:
        if not directory.is_dir():
            continue
        for path in directory.rglob("*"):
            if path.is_file() and path.suffix in {".ts", ".py", ".wgsl", ".js"}:
                names.update(IDENT_RE.findall(path.read_text(encoding="utf-8", errors="replace")))
    for directory in LIB_DECLARATIONS:
        if not directory.is_dir():
            continue
        for path in directory.glob("*.d.ts"):
            if path.name.startswith("lib.") and not any(part in path.name for part in ("dom", "es20", "es5", "webworker", "decorators", "scripthost")):
                continue
            names.update(IDENT_RE.findall(path.read_text(encoding="utf-8", errors="replace")))
    return names

def page_identifiers(text: str) -> set[str]:
    found: set[str] = set()
    title = text.split("\n", 1)[0]
    if title.startswith("# ") and " " not in title[2:].strip():
        found.update(part for part in re.split(r"[.#]", title[2:].strip()) if part)
    for _, block in CODE_BLOCK_RE.findall(text):
        block = re.sub(r"//[^\n]*", "", block)
        block = re.sub(r"\"(?:[^\"\\\n]|\\.)*\"|'(?:[^'\\\n]|\\.)*'", "\"\"", block)
        found.update(MEMBER_RE.findall(block))
    for span in INLINE_CODE_RE.findall(strip_code(text)):
        span = span.strip()
        if re.fullmatch(r"[A-Za-z_$][\w$]*(?:[.#][A-Za-z_$][\w$]*)*(?:\(\))?", span):
            found.update(part for part in re.split(r"[.#()]", span) if part)
    return {name for name in found if len(name) > 2}

def scan(patterns: list[re.Pattern[str]], text: str) -> list[str]:
    hits: list[str] = []
    for line in text.splitlines():
        if line.lstrip().lower().startswith(("implementation note", "> implementation note", "**implementation note")):
            continue
        for pattern in patterns:
            match = pattern.search(line)
            if match:
                hits.append(f"'{match.group(0)}' in: {line.strip()[:140]}")
                break
    return hits

def analyze_pages(args: argparse.Namespace, identifiers: set[str]) -> tuple[list[PageStats], list[str]]:
    if args.all:
        selected = sorted(DOCS_ROOT.rglob("*.md"))
        deleted: list[Path] = []
        renamed: dict[Path, Path] = {}
    elif args.files:
        selected = [path for path in args.files]
        deleted = []
        renamed = {}
    else:
        selected, deleted, renamed = changed_pages(args.against)
    rows: list[PageStats] = []
    for path in selected:
        if not path.is_file():
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        before_text = read_baseline(args.against, renamed.get(path, path))
        before = prose_words(before_text) if before_text is not None else None
        after = prose_words(text)
        status = "added" if before_text is None else ("renamed" if path in renamed else "changed")
        row = PageStats(path.as_posix(), status, before, after)
        visible = INLINE_CODE_RE.sub(" ", strip_code(text))
        before_visible = INLINE_CODE_RE.sub(" ", strip_code(before_text)) if before_text is not None else ""
        if before is not None and before > 0 and after - before >= args.min_growth_words and (after - before) / before > args.growth_threshold:
            row.flags.append("growth")
            row.details["growth"] = [f"{before} -> {after} prose words (+{(after - before) / before:.0%})"]
        for flag, patterns in (("release-language", RELEASE_LANGUAGE), ("placeholder", PLACEHOLDERS), ("internal-detail", INTERNAL_DETAIL)):
            hits = scan(patterns, visible)
            if flag != "placeholder" and before_text is not None:
                previous = set(scan(patterns, before_visible))
                hits = [hit for hit in hits if hit not in previous]
            if flag == "placeholder":
                hits += [f"'{match.group(0)}'" for match in PLACEHOLDERS[1].finditer(text)]
            if hits:
                row.flags.append(flag)
                row.details[flag] = sorted(set(hits))
        stale = sorted(name for name in page_identifiers(text) if name not in identifiers)
        if stale:
            row.flags.append("stale-identifier")
            row.details["stale-identifier"] = stale
        rows.append(row)
    return rows, [path.as_posix() for path in deleted]

def video_sections(source: str) -> dict[str, tuple[int, int]]:
    tree = ast.parse(source)
    class_end = {node.name: node.end_lineno or node.lineno for node in tree.body if isinstance(node, ast.ClassDef)}
    lines = source.splitlines()
    banners = [(match.group(1), source.count("\n", 0, match.start()) + 1) for match in BANNER_RE.finditer(source)]
    specs = video_specs(tree)
    sections: dict[str, tuple[int, int]] = {}
    for index, (name, start) in enumerate(banners):
        if index + 1 < len(banners):
            end = banners[index + 1][1] - 1
        else:
            scene = specs.get(name)
            end = class_end.get(scene, len(lines)) if scene else len(lines)
        sections[name] = (start, end)
    return sections

def video_specs(tree: ast.Module) -> dict[str, str]:
    specs: dict[str, str] = {}
    for node in ast.walk(tree):
        if isinstance(node, ast.Call) and getattr(node.func, "id", None) == "VideoSpec" and len(node.args) >= 2:
            name, scene = node.args[0], node.args[1]
            if isinstance(name, ast.Constant) and isinstance(scene, ast.Constant):
                specs[str(name.value)] = str(scene.value)
    return specs

def section_strings(tree: ast.Module, start: int, end: int) -> list[str]:
    strings: list[str] = []
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str) and start <= getattr(node, "lineno", 0) <= end:
            strings.append(node.value)
    return strings

def is_narration(text: str) -> bool:
    stripped = text.strip()
    return (
        "\n" not in stripped
        and len(stripped.split()) >= 4
        and stripped[-1:] in {".", "!", "?"}
        and not any(token in stripped for token in (";", "=>", " = ", "{", "}"))
    )

def chapters_for(tree: ast.Module, scene: str | None) -> list[str] | None:
    for node in tree.body:
        if isinstance(node, ast.ClassDef) and node.name == scene:
            for statement in node.body:
                targets = [target.id for target in getattr(statement, "targets", []) if isinstance(target, ast.Name)]
                target = getattr(statement, "target", None)
                if isinstance(target, ast.Name):
                    targets.append(target.id)
                if "CHAPTERS" in targets and isinstance(statement.value, ast.List):
                    return [element.value for element in statement.value.elts if isinstance(element, ast.Constant)]
    return None

def video_identifiers(strings: list[str]) -> set[str]:
    found: set[str] = set()
    for text in strings:
        if "\\" in text or "^" in text:
            continue
        if "\n" in text or any(token in text for token in (";", "=>", " = ", "{", "await ")):
            body = re.sub(r"//[^\n]*|#[^\n]*", "", text)
            body = re.sub(r"\"(?:[^\"\\\n]|\\.)*\"|'(?:[^'\\\n]|\\.)*'", "\"\"", body)
            found.update(name for name in MEMBER_RE.findall(body) if len(name) > 2)
        else:
            found.update(API_TOKEN_RE.findall(text))
    return {name for name in found if not re.fullmatch(r"[A-Za-z]_[A-Za-z0-9]+", name)}

def video_model(source: str | None) -> dict[str, dict[str, object]]:
    if source is None:
        return {}
    tree = ast.parse(source)
    specs = video_specs(tree)
    lines = source.splitlines()
    model: dict[str, dict[str, object]] = {}
    for name, (start, end) in video_sections(source).items():
        strings = section_strings(tree, start, end)
        narration = [text for text in strings if is_narration(text)]
        comments = "\n".join(line for line in lines[start - 1 : end] if line.lstrip().startswith("#"))
        model[name] = {
            "words": sum(len(WORD_RE.findall(text)) for text in narration),
            "narration": narration,
            "strings": strings,
            "chapters": chapters_for(tree, specs.get(name)),
            "section": "\n".join(lines[start - 1 : end]),
            "comments": comments,
        }
    return model

def parse_vtt(text: str | None) -> tuple[int | None, float | None]:
    if text is None:
        return None, None
    words = 0
    seconds = 0.0
    for line in text.splitlines():
        match = VTT_TIME_RE.search(line)
        if match:
            h, m, s, ms = (int(value) for value in match.groups()[4:])
            seconds = max(seconds, h * 3600 + m * 60 + s + ms / 1000)
        elif line.strip() and line.strip() != "WEBVTT" and not line.strip().isdigit():
            words += len(WORD_RE.findall(line))
    return words, seconds

def expand_braces(path: str) -> list[str]:
    match = re.search(r"\{([^{}]+)\}", path)
    if not match:
        return [path]
    return [expanded for option in match.group(1).split(",") for expanded in expand_braces(path[: match.start()] + option + path[match.end() :])]

def stale_source_paths(comments: str) -> list[str]:
    stale: list[str] = []
    for raw in SOURCE_PATH_RE.findall(comments):
        candidate = raw.rstrip(".,;:)")
        if candidate in {"./", "."}:
            continue
        for expanded in expand_braces(candidate):
            if "*" in expanded:
                if not list(Path(".").glob(expanded[2:])):
                    stale.append(expanded)
            elif not Path(expanded).exists():
                stale.append(expanded)
    return sorted(set(stale))

def published_videos_ref() -> str | None:
    for ref in VIDEOS_REFS:
        if git("rev-parse", "--verify", "--quiet", f"{ref}^{{commit}}", check=False).strip():
            return ref
    return None

def outputs_changed(name: str, videos_ref: str | None) -> bool | None:
    if videos_ref is None:
        return None
    paths = [VIDEOS_DIR / f"{name}.mp4", VIDEOS_DIR / f"{name}.vtt", Path("assets/images") / f"website-video-{name}.png"]
    for path in paths:
        if path.is_file() and git("hash-object", "--", path.as_posix()).strip() != git("rev-parse", "--verify", "--quiet", f"{videos_ref}:{path.as_posix()}", check=False).strip():
            return True
    return False

def analyze_videos(args: argparse.Namespace, identifiers: set[str]) -> list[VideoStats]:
    if not VIDEO_SCRIPT.is_file():
        return []
    after_source = VIDEO_SCRIPT.read_text(encoding="utf-8")
    after = video_model(after_source)
    before_source = read_baseline(args.video_against, VIDEO_SCRIPT)
    try:
        before = video_model(before_source)
    except SyntaxError:
        before = {}
    videos_ref = published_videos_ref()
    rows: list[VideoStats] = []
    for name, current in after.items():
        previous = before.get(name)
        caption_words, caption_seconds = parse_vtt((VIDEOS_DIR / f"{name}.vtt").read_text(encoding="utf-8") if (VIDEOS_DIR / f"{name}.vtt").is_file() else None)
        head_captions = read_baseline(args.video_against, VIDEOS_DIR / f"{name}.vtt")
        if head_captions is None and videos_ref is not None:
            head_captions = read_baseline(videos_ref, VIDEOS_DIR / f"{name}.vtt")
        _, head_seconds = parse_vtt(head_captions)
        narration_changed = previous is None or previous["section"] != current["section"]
        row = VideoStats(
            name=name,
            before_words=int(previous["words"]) if previous else None,
            after_words=int(current["words"]),
            before_chapters=previous["chapters"] if previous else None,
            after_chapters=current["chapters"],
            caption_words=caption_words,
            caption_seconds=caption_seconds,
            head_caption_seconds=head_seconds,
            narration_changed=narration_changed,
            outputs_changed=outputs_changed(name, videos_ref),
        )
        if row.before_words:
            change = (row.after_words - row.before_words) / row.before_words
            if abs(change) > args.video_budget:
                row.flags.append("narration-budget")
                row.details["narration-budget"] = [f"{row.before_words} -> {row.after_words} estimated narration words ({change:+.1%}; budget ±{args.video_budget:.0%})"]
        if previous and previous["chapters"] is not None and current["chapters"] is not None and len(previous["chapters"]) != len(current["chapters"]):
            row.flags.append("chapter-count")
            row.details["chapter-count"] = [f"{len(previous['chapters'])} -> {len(current['chapters'])} chapters: {current['chapters']}"]
        if caption_seconds is not None and not 180.0 <= caption_seconds <= 300.0:
            row.flags.append("duration")
            row.details["duration"] = [f"rendered captions end at {caption_seconds:.1f} s (allowed 180-300 s)"]
        narration_text = "\n".join(str(text) for text in current["narration"])
        previous_text = "\n".join(str(text) for text in previous["narration"]) if previous else ""
        for flag, patterns in (("release-language", RELEASE_LANGUAGE), ("internal-detail", INTERNAL_DETAIL)):
            hits = [hit for hit in scan(patterns, narration_text) if hit not in set(scan(patterns, previous_text))]
            if hits:
                row.flags.append(flag)
                row.details[flag] = hits
        tokens = video_identifiers([str(text) for text in current["strings"]])
        stale = sorted(token for token in tokens if token not in identifiers)
        if stale:
            row.flags.append("stale-identifier")
            row.details["stale-identifier"] = stale
        paths = stale_source_paths(str(current["comments"]))
        if paths:
            row.flags.append("stale-source-path")
            row.details["stale-source-path"] = paths
        if narration_changed and row.outputs_changed is False:
            row.flags.append("unrendered")
            row.details["unrendered"] = [f"section differs from {args.video_against} but its MP4, VTT, and poster match {videos_ref} or are missing"]
        rows.append(row)
    return rows

def print_report(args: argparse.Namespace, pages: list[PageStats], deleted: list[str], videos: list[VideoStats]) -> int:
    flags = 0
    if not args.no_pages:
        print(f"# Pages (baseline: {args.against})")
        added = [row for row in pages if row.status == "added"]
        changed = [row for row in pages if row.status in {"changed", "renamed"}]
        before_total = sum(row.before_words or 0 for row in changed)
        after_total = sum(row.after_words or 0 for row in changed)
        print(f"analyzed={len(pages)} added={len(added)} changed={sum(row.status == 'changed' for row in pages)} renamed={sum(row.status == 'renamed' for row in pages)} deleted={len(deleted)}")
        print(f"changed-page prose words: {before_total} -> {after_total} ({after_total - before_total:+d}); added-page prose words: {sum(row.after_words or 0 for row in added)}")
        flagged = [row for row in pages if row.flags]
        flags += sum(len(row.flags) for row in flagged)
        shown = flagged if args.max_rows == 0 else flagged[: args.max_rows]
        for row in shown:
            words = f"{row.before_words}->{row.after_words}" if row.before_words is not None else f"new:{row.after_words}"
            if row.status == "renamed":
                words += " renamed"
            print(f"- {row.path} [{words}] {', '.join(row.flags)}")
            for flag in row.flags:
                for detail in row.details.get(flag, [])[:8]:
                    print(f"    {flag}: {detail}")
        if len(flagged) > len(shown):
            print(f"... {len(flagged) - len(shown)} additional flagged page(s) omitted.")
        for path in deleted:
            print(f"- deleted: {path}")
    if not args.no_videos and videos:
        videos_ref = published_videos_ref()
        print(f"\n# Overview videos (baseline: {args.video_against}; outputs: {videos_ref or 'unknown'})")
        if videos_ref is None:
            print("No videos branch found locally, so rendered outputs were not compared. Ask the human to run 'npm run videos:fetch'.")
        for row in videos:
            change = f"{(row.after_words - row.before_words) / row.before_words:+.1%}" if row.before_words else "n/a"
            duration = f"{row.caption_seconds:.1f}s" if row.caption_seconds is not None else "n/a"
            print(f"- {row.name}: narration {row.before_words}->{row.after_words} ({change}), chapters {len(row.after_chapters or [])}, captions {row.caption_words} words / {duration}, narration-changed={row.narration_changed}, outputs-changed={'unknown' if row.outputs_changed is None else row.outputs_changed}{' | ' + ', '.join(row.flags) if row.flags else ''}")
            flags += len(row.flags)
            for flag in row.flags:
                for detail in row.details.get(flag, [])[:12]:
                    print(f"    {flag}: {detail}")
    print(f"\nTotal flags: {flags}. Flags are review prompts, not verdicts; confirm each against source.")
    return flags

def main() -> int:
    args = parse_args()
    if not DOCS_ROOT.is_dir():
        print("error: run from the repository root", file=sys.stderr)
        return 2
    identifiers = source_identifiers()
    try:
        pages, deleted = ([], []) if args.no_pages else analyze_pages(args, identifiers)
        videos = [] if args.no_videos else analyze_videos(args, identifiers)
    except RuntimeError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2
    flags = print_report(args, pages, deleted, videos)
    if args.json:
        args.json.parent.mkdir(parents=True, exist_ok=True)
        args.json.write_text(json.dumps({"pages": [row.__dict__ for row in pages], "deleted": deleted, "videos": [row.__dict__ for row in videos]}, indent=2) + "\n", encoding="utf-8")
    return 1 if args.fail_on_flags and flags else 0

if __name__ == "__main__":
    raise SystemExit(main())
