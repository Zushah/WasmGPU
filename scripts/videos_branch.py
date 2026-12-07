# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

from __future__ import annotations
import argparse
import json
import os
import re
import shlex
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[1]
PACKAGE_JSON_PATH = ROOT_DIR / "package.json"
VIDEO_SCRIPT_PATH = ROOT_DIR / "scripts" / "website_videos.py"
VIDEO_BANNER_PATTERN = re.compile(r"^# =+ Video: ([a-z0-9_-]+) =+$", re.MULTILINE)
BRANCH = "videos"
BRANCH_REF = f"refs/heads/{BRANCH}"
DEFAULT_REMOTE = "origin"
REPOSITORY_URL = "https://github.com/Zushah/WasmGPU.git"
README = """# WasmGPU overview videos

This branch holds the current renders of WasmGPU's narrated documentation overview videos, their WebVTT captions, and their poster title cards, at the same paths they use in the `main` branch's working tree. It always contains exactly one commit with no parent, which `npm run videos:publish` replaces after each render.

Do not tag this branch, merge it into another branch, or base other branches on it. See `./ARCHITECTURE.md` on `main` for how the website uses these files.
"""

def run_git(*args: str, data: bytes | None = None, env: dict[str, str] | None = None) -> subprocess.CompletedProcess[bytes]:
    return subprocess.run(["git", *args], cwd=ROOT_DIR, input=data, capture_output=True, env=env)

def git(*args: str, data: bytes | None = None, env: dict[str, str] | None = None) -> bytes:
    result = run_git(*args, data=data, env=env)
    if result.returncode != 0:
        raise RuntimeError(result.stderr.decode("utf-8", errors="replace").strip() or f"git {' '.join(args)} failed")
    return result.stdout

def git_line(*args: str, data: bytes | None = None, env: dict[str, str] | None = None) -> str:
    return git(*args, data=data, env=env).decode("utf-8").strip()

def resolve_commit(ref: str) -> str | None:
    result = run_git("rev-parse", "--verify", "--quiet", f"{ref}^{{commit}}")
    return result.stdout.decode("utf-8").strip() if result.returncode == 0 else None

def media_paths() -> list[str]:
    names = VIDEO_BANNER_PATTERN.findall(VIDEO_SCRIPT_PATH.read_text(encoding="utf-8"))
    if not names:
        raise RuntimeError(f"No video sections found in {VIDEO_SCRIPT_PATH}")
    return [path for name in names for path in (f"assets/videos/{name}.mp4", f"assets/videos/{name}.vtt", f"assets/images/website-video-{name}.png")]

def ensure_repository_root() -> None:
    top_level = Path(git_line("rev-parse", "--show-toplevel")).resolve()
    if top_level != ROOT_DIR or Path.cwd().resolve() != ROOT_DIR:
        raise RuntimeError(f"Run this from the repository root: {ROOT_DIR}")

def remote_branch_hash(remote: str) -> str | None:
    for line in git("ls-remote", "--heads", remote, BRANCH_REF).decode("utf-8").splitlines():
        commit, ref = line.split("\t", 1)
        if ref == BRANCH_REF:
            return commit
    return None

def write_tree(paths: list[str]) -> str:
    entries = [(git_line("hash-object", "-w", "--", path), path) for path in paths]
    entries.append((git_line("hash-object", "-w", "--stdin", data=README.encode("utf-8")), "README.md"))
    with tempfile.TemporaryDirectory(prefix="wasmgpu-videos-") as directory:
        env = {**os.environ, "GIT_INDEX_FILE": str(Path(directory) / "index")}
        git("update-index", "--add", "--index-info", data="".join(f"100644 {blob}\t{path}\n" for blob, path in entries).encode("utf-8"), env=env)
        return git_line("write-tree", env=env)

def publish(remote: str) -> None:
    if run_git("symbolic-ref", "--quiet", "HEAD").stdout.decode("utf-8").strip() == BRANCH_REF:
        raise RuntimeError(f"The {BRANCH} branch is checked out. Switch to another branch first.")
    paths = media_paths()
    missing = [path for path in paths if not (ROOT_DIR / path).is_file()]
    if missing:
        raise FileNotFoundError("Missing video outputs:\n" + "\n".join(f"  ./{path}" for path in missing) + "\nRender them with 'npm run videos', or get the published ones with 'npm run videos:fetch'.")
    version = json.loads(PACKAGE_JSON_PATH.read_text(encoding="utf-8"))["version"]
    remote_hash = remote_branch_hash(remote)
    commit = git_line("commit-tree", write_tree(paths), "-m", f"chore(videos): v{version}")
    git("update-ref", "-m", "videos:publish", BRANCH_REF, commit)
    lease = [] if remote_hash is None else [f"--force-with-lease={BRANCH_REF}:{remote_hash}"]
    print(f"The local {BRANCH} branch is now commit {commit} with {len(paths) + 1} files for v{version}.")
    print("Nothing was pushed. Push it with:")
    print(f"  {shlex.join(['git', 'push', *lease, remote, BRANCH])}")

def fetch_commit(remote: str) -> str:
    if remote_branch_hash(remote) is None:
        raise RuntimeError(f"{remote} has no {BRANCH} branch. Get the videos from the main repository with: npm run videos:fetch -- --remote {REPOSITORY_URL}")
    print(f"Fetching the {BRANCH} branch from {remote}", flush=True)
    if remote in git("remote").decode("utf-8").splitlines():
        tracking_ref = f"refs/remotes/{remote}/{BRANCH}"
        git("fetch", remote, f"+{BRANCH_REF}:{tracking_ref}")
        return git_line("rev-parse", "--verify", f"{tracking_ref}^{{commit}}")
    git("fetch", remote, BRANCH_REF)
    return git_line("rev-parse", "--verify", "FETCH_HEAD^{commit}")

def local_commit() -> str:
    for ref in (BRANCH_REF, f"refs/remotes/{DEFAULT_REMOTE}/{BRANCH}"):
        commit = resolve_commit(ref)
        if commit is not None:
            return commit
    raise RuntimeError(f"No local {BRANCH} branch found. Run 'npm run videos:fetch' without --offline.")

def fetch(remote: str, offline: bool) -> None:
    commit = local_commit() if offline else fetch_commit(remote)
    paths = media_paths()
    blobs: dict[str, str] = {}
    for entry in git("ls-tree", "-r", "-z", commit).decode("utf-8").split("\0"):
        if entry:
            details, path = entry.split("\t", 1)
            blobs[path] = details.split()[2]
    missing = [path for path in paths if path not in blobs]
    if missing:
        raise RuntimeError(f"Commit {commit} on the {BRANCH} branch is missing:\n" + "\n".join(f"  ./{path}" for path in missing))
    for path in paths:
        destination = ROOT_DIR / path
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(git("cat-file", "blob", blobs[path]))
    print(f"Copied {len(paths)} files from commit {commit} on the {BRANCH} branch into ./assets/.")

def main() -> int:
    parser = argparse.ArgumentParser(description="Publish the generated overview videos to the videos branch, or fetch them from it.")
    commands = parser.add_subparsers(dest="command", required=True)
    publish_parser = commands.add_parser("publish", help="replace the local videos branch with one parentless commit of the current renders, without pushing it")
    publish_parser.add_argument("--remote", default=DEFAULT_REMOTE, help="remote that the printed push command targets (default: origin)")
    fetch_parser = commands.add_parser("fetch", help="copy the published videos, captions, and posters into ./assets/")
    fetch_parser.add_argument("--remote", default=DEFAULT_REMOTE, help="remote name or URL to fetch from (default: origin)")
    fetch_parser.add_argument("--offline", action="store_true", help="read the local videos branch or origin/videos without fetching")
    args = parser.parse_args()
    ensure_repository_root()
    if args.command == "publish":
        publish(args.remote)
    else:
        fetch(args.remote, args.offline)
    return 0

if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as exc:
        print(f"Videos branch command failed: {exc}", file=sys.stderr)
        raise SystemExit(1) from exc
