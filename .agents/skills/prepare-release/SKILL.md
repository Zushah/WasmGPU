---
name: prepare-release
description: Audit, prepare, and verify WasmGPU releases with source-backed versioning, release notes, release-facing website and README updates, generated artifacts, current overview-video renders, and final validation. Use for versioned release preparation after engine source and documentation are finalized and the human has bumped the package version. Support audit, prepare, and verify modes. In audit mode, stop for approval after producing the audit and release-note files and before editing tracked release files.
---

# Prepare Release

Prepare a WasmGPU release around engine source that the human considers finalized. Treat current source, tests, examples, and history as evidence; use `./ARCHITECTURE.md` as a map rather than a substitute for inspecting them.

## Select a mode

- Use `audit` to inspect a release delta, identify release-facing work, create the audit and release-note files under `./.cache/`, and stop for approval before editing tracked files.
- Use `prepare` after approval to:
  - update release metadata and release-facing prose;
  - build the finalized source and prepare generated artifacts;
  - make sure the overview videos are current;
  - compute release metrics;
  - validate the candidate release worktree.
- Use `verify` to review an already-prepared release worktree without rebuilding or editing tracked files.

Every mode requires the version precondition below. The target version comes from `./package.json`, the baseline is the previous release tag, and the intended release date comes from the `Latest release` line in `./ARCHITECTURE.md`.

Examples:

```text
$prepare-release release: audit v0.10.0...HEAD for v0.11.0
$prepare-release release: prepare v0.10.0...HEAD for v0.11.0
$prepare-release release: verify v0.10.0...HEAD for v0.11.0
```

If the mode is omitted, infer it from the request and state the choice. Ask only when the distinction would materially change the work. If a version or baseline named in the request disagrees with the precondition results, stop and ask.

## Check the version precondition

Before any other work in every mode, confirm that the human has already updated the release version:

1. Read the target version `V` from `./package.json`.
2. Confirm that `./package-lock.json` has `version` and `packages[""].version` both equal to `V`.
3. Find the baseline: the highest `v*` tag other than `v<V>`, from `git tag --list "v*" --sort=-v:refname`. Confirm that `V` is greater than the baseline version and that tag `v<V>` does not exist yet.
4. Confirm that the `./ARCHITECTURE.md` header has a line of the form ``Latest release: <Weekday>, <Month> <day>, <year>, [**`v<V>`**](https://github.com/Zushah/WasmGPU/releases/tag/v<V>).`` and that the weekday matches the date. Check every weekday in this skill with a short Python `datetime` computation; do not reason it out by hand. That date is the intended release date for every release-facing file.

If any check fails, stop. Report exactly which file and line the human must change; do not change `./package.json`, `./package-lock.json`, or that line yourself.

## Preserve boundaries

1. Snapshot `git status --short` before working. Preserve all pre-existing changes, staged and unstaged.
2. You may read and write anywhere in the local checkout and run npm scripts, except as limited below. Use that access only for release housekeeping.
3. Use only read-only git commands, such as `status`, `diff`, `log`, `show`, `ls-files`, `grep`, `blame`, `rev-parse`, `describe`, `merge-base`, `cat-file`, and `tag --list`. The single exception is `git restore` under these limits:
   - only `git restore <explicit paths>`, which restores the working tree from the index;
   - never `--staged`, `--source`, `.`, `:/`, or any pathspec broader than the files you mean;
   - only on paths that had no unstaged changes in your starting snapshot.

   Never run `git add`, `commit`, `stash`, `reset`, `checkout`, `switch`, `clean`, `rm`, `mv`, `merge`, `rebase`, `cherry-pick`, `fetch`, `pull`, `push`, or tag creation.
4. Treat this skill as release housekeeping, not release development. Inspect engine source as evidence, but do not modify TypeScript, Rust, WGSL, Python, tests, examples, or benchmarks source merely to make the release succeed.
5. Treat discovered engine source defects as release blockers. Report them and stop instead of silently repairing them.
6. Keep `$prepare-release` independent from `$maintain-docs`:
   - Do not invoke it, read its workflow or ledgers, delegate to it, or assume it has run.
   - The overview-video render record at `./.cache/videos-v<version>.json` is a shared file format, not a dependency. This skill keeps its own identical copy of `video_record.py` to read and write it.
7. Leave documentation-owned content alone:
   - Do not edit Markdown under `./website/docs/**/*.md`, including its version strings and diagram copies. Only `./website/docs/script.js` is release-owned, because it provides site-wide footer and version information.
   - Do not edit overview-video narration or any other part of `./scripts/website_videos.py`.
   - Report stale documentation-owned content as a follow-up for the human.
8. Never commit, tag, push, publish to npm, create a GitHub release, or otherwise publish the release.
9. Never run `npm run bench`. Do not run `npm run dev` or `npm run restore`: both would discard or overwrite prepared release artifacts.
10. Never use blind repository-wide version replacement. Update release references by surrounding context and preserve intentional historical references.
11. In `prepare` mode, update the release-banner metadata before running `npm run build`, exactly where the release workflow calls for it. The build automatically banners the textual release artifacts.
12. In `verify` mode, do not run `npm run build` or `npm run videos`; they would overwrite the prepared artifacts.
13. Leave `./release/wasm.wasm` as a valid binary. Never prepend a text banner to it.
14. Preserve the repository's current formatting, terminology, release-note voice, and file structure unless release preparation itself requires a contextual path update.
15. Leave the website visuals to the human. `./assets/website-visuals.html` and `./assets/images/website-visual-*.png` are human-owned: the human updates the page for API compatibility and the version badge, and captures the images by hand because automated browser screenshots do not meet the site's image quality. Never edit the page, and never render, capture, or replace the images with Playwright or any other tool. Check them as described in "Check the website visuals", and warn the human instead of stopping.

## Check the website visuals

`./assets/website-visuals.html` renders the homepage feature visuals and wave background with the local release bundle. The human captures them by hand as twelve images, `./assets/images/website-visual-<scene>-<darkmode|lightmode>.png`, for the scenes `latestrelease`, `richrendering`, `scientificcomputing`, `dataorientedruntime`, `flexibleinteroperability`, and `pointcloudwavebackground`. `./website/home/index.html` and `./website/home/style.css` reference them.

Without editing anything, check that:

1. the `Latest Release` badge in `./assets/website-visuals.html` (the spaced `badge.textContent`, such as ` 0 . 1 1 . 0 `) shows the target version;
2. every public API, descriptor field, and option value the page uses still exists in current source. Compare the page against the APIs removed or renamed between the baseline and target;
3. both `website-visual-latestrelease-*.png` images differ from the baseline tag (`git diff --quiet <baseline-tag> -- <path>` exits nonzero), because their version badge changes every release;
4. when the page's scene code changed since the baseline tag, the images for those scenes differ from the baseline tag as well;
5. all twelve images exist and every homepage reference to them resolves.

A changed image only shows that it was recaptured; the human approves its content visually.

When any check fails, warn and continue:

- Tell the human in chat as soon as the check fails. Name the failing check and the files, and say that the human must update the page and recapture the images by hand.
- Note that the images count toward the homepage workspace-diff metrics. Updating them after `prepare` computes those metrics requires another `prepare` run to refresh them.
- Record the warning in the audit, and repeat it in full in the final report of every mode.

Never treat a failed website-visual check as a blocker. Never stop the run or attempt the update yourself.

## Build evidence

Before writing:

1. Read the relevant release, build, website, and video sections of `./ARCHITECTURE.md`, then inspect the live files they describe.
2. Inspect release history, changed paths, renames, and deletions between baseline and target, and review every release commit's engine-source diff as described in "Review every commit's source changes". If the checked-out worktree contains additional release changes, inspect staged and unstaged diffs too.
3. Inspect `./typescript/index.ts`, public factories in `./typescript/core/engine.ts`, and relevant subsystem source when needed to support release claims.
4. Inspect focused tests and representative examples for important user-visible additions, fixes, removals, and changes.
5. Inspect:
   - current package and Cargo metadata, build configuration, and generated artifact paths;
   - `./README.md` release state, its architecture diagram, and its platform-compatibility tables;
   - changelog style, website release panels, version numbers, and current version references.

   Fact-check compatibility claims against current first-party browser, platform, standards, and hardware-vendor sources rather than relying on aggregators.
6. Prefer current source when release-facing prose describes an older release. Mark uncertainty instead of inventing behavior.

## Run audit mode

### Audit

1. Pass the version precondition. Read [`./.agents/skills/prepare-release/references/release-audit.md`](references/release-audit.md) completely.
2. Establish the baseline release tag, target ref, target version, intended release date, and initial worktree state.
3. Review every release commit's source changes as described in "Review every commit's source changes", recording one row per commit. Then group the reviewed changes into five to ten themes as described in "Write the release notes".
4. Inspect enough current source, tests, examples, and history to substantiate each important release claim.
5. Audit contextual release references:
   - Cargo versions;
   - README badges, tagged artifact links, and diagram;
   - website release state and footers;
   - `./scripts/build_website.py` version numbers;
   - `./ARCHITECTURE.md` release metadata and header lines;
   - historical artifact paths that may no longer match the current build layout.
6. Run `python ./.agents/skills/prepare-release/scripts/docs_links.py` and record documentation URLs in release-facing files that no longer resolve.
7. Run `python ./.agents/skills/prepare-release/scripts/video_record.py check` and record which overview videos are stale for the target version. Run the checks in "Check the website visuals", record the results, and warn the human about each failure without stopping.
8. Record whether the human has confirmed that documentation and video narration work is finished. Final metrics depend on the complete workspace, so `prepare` cannot finish while that work is still changing.
9. Identify engine-source defects, unsupported release claims, broken release paths, and material uncertainties as blockers or follow-ups. Do not repair engine source.
10. Write only `./.cache/release-v<target-version>-audit.md` and `./.cache/release-v<target-version>-notes.md`.
11. Do not edit tracked release files during the audit turn.
12. Report release themes, expected write scope, video status, blockers, uncertainties, and validation expectations. Stop and request approval.

### Review every commit's source changes

Release notes describe what the source actually changed. Commit messages are only a starting point: they can overstate, understate, or omit changes.

1. List the release commits, oldest first, with full 40-character hashes:

   ```bash
   git rev-list --reverse --no-merges <baseline-tag>..HEAD
   ```

2. For each commit, run `git show --stat <hash>` to see which paths it touched. Then read its complete engine-source diff:

   ```bash
   git show <hash> -- typescript wgsl rust/src rust/Cargo.toml python tests
   ```

   - Engine source means `./typescript/`, `./wgsl/`, `./rust/src/`, `./python/`, `./tests/`, and feature or build changes in `./rust/Cargo.toml`.
   - Read every hunk. Read a very large diff in parts until every file is covered.
   - When a hunk is unclear, read the surrounding current file, or the file at that commit with `git show <hash>:<path>`.
3. From the diff itself, record what the commit added, changed, removed, or fixed for users of the engine, including public API names and behavior. Note where the diff and the commit message disagree.
4. Treat everything else as non-source: `./benchmarks/`, `./examples/`, `./website/`, `./assets/`, `./scripts/`, `./.github/`, `./.agents/`, Markdown documentation, package metadata, development dependencies, lockfiles, and the generated `./wasm/` and `./release/` artifacts.
   - Classify non-source changes from `--stat` and the message.
   - Open them only to decide whether they form a user-visible theme of their own, such as new examples, a website redesign, or new testing infrastructure.
   - Never let them displace themes the source supports.
5. Review uncommitted release changes the same way with `git diff HEAD -- typescript wgsl rust/src rust/Cargo.toml python tests`. They have no commit hash yet, so do not cite one. Report any highlight that rests only on them.
6. Record one row per commit in the audit's commit review table (see the audit reference).

### Write the release notes

Group the reviewed commits into five to ten themes. Write one highlight per theme, never one per commit. Order the highlights from most significant to least significant for users of the engine. Repository, website, testing, and benchmarking themes usually come last.

Write `./.cache/release-v<target-version>-notes.md` in exactly this form:

```markdown
## Overview

This release focuses on <one sentence naming the release's themes>.
Commits: [`v<baseline-version>...v<target-version>`](https://github.com/Zushah/WasmGPU/compare/v<baseline-version>...v<target-version>).
Website: [https://zushah.github.io/WasmGPU](https://zushah.github.io/WasmGPU).

## Highlights

- <Added|Fixed|Removed|Changed> <what changed and why it matters to users> (<full-hash>, <full-hash>).
- <Added|Fixed|Removed|Changed> <next theme> (<full-hash>).
```

**Overview:**

- Write exactly one sentence that begins with `This release focuses on` and names the themes in highlight order.
- Put the `Commits:` and `Website:` lines directly below it, each ending with a period, with no blank lines between the three lines.

**Highlights:**

- Write five to ten bullets. Each bullet is one sentence that begins with exactly one of `Added`, `Fixed`, `Removed`, or `Changed`.
- A bullet may chain clauses that each begin with one of those verbs, such as "Added ..., added ..., and fixed ...".
- State what changed and why it matters. Name public APIs, behaviors, and supported formats concretely. Do not mention file paths, internal function names, or "this commit".
- Do not use shorthand or abbreviations. Spell terms out, for example "percentage-closer filtering", not "PCF", and "WebAssembly", not "WASM". Established names that earlier WasmGPU releases use, such as WebGPU, glTF 2.0, ndarray, and Rust ABI, are fine.
- Call out breaking renames and removals explicitly, with a `Removed` or `Changed` highlight that names what callers must use instead.
- End every bullet with the supporting commit hashes in parentheses, followed by a period.

**Commit hashes:**

- Use full 40-character hashes from the commit review, without backticks, separated by a comma and a space, oldest first.
- Cite every commit whose reviewed changes contribute to that theme.
- Never abbreviate, invent, or reuse a hash for a theme it did not contribute to.

The committed `CHANGELOG.md` entry reuses these highlights in the same order and wording, without the hash parentheses and without the Overview sentence (see the prepare steps). The homepage release highlights are a shorter derivative of the changelog, not independent release copy.

## Run prepare mode

### Reconcile the audit

1. Pass the version precondition. Re-read the approved cache audit and release-note files.
2. Re-check `git status --short`, the baseline, target, target version, and intended release date.
3. Reconcile intervening worktree changes.
4. If engine-source changes materially changed the audited release semantics, refresh the audit and stop for renewed approval instead of silently preparing a different release.

### Update release metadata and prose

1. Confirm, but do not edit, the human-owned version metadata in `./package.json` and `./package-lock.json`. Update WasmGPU's own version in:
   - `./rust/Cargo.toml`
   - `./rust/Cargo.lock`

   Do not disturb dependency versions.

2. Update the `releaseBanner` literal in `./esbuild.config.js` with the target version and intended release date. Preserve the rest of this exact banner content:

   ```text
   /*!
    * WasmGPU v<target-version>
    * Released on <weekday-name>, <month-name> <month-day-number>, <year-number>
    * WebGPU × WebAssembly rendering and computing engine for scientific workloads in the browser
    * Copyright (c) Zushah and contributors
    * SPDX-License-Identifier: MPL-2.0
    * Source: https://github.com/Zushah/WasmGPU
    * Website: https://zushah.github.io/WasmGPU
    */
   ```

3. Add the new release entry to `./CHANGELOG.md`.
   - Preserve the established changelog structure, release ordinal when it can be confidently derived, release date style, compare link, thematic ordering, and mandatory `Added` / `Fixed` / `Removed` / `Changed` prefixes.
   - Keep SHA annotations out of the committed changelog.

4. Update `./README.md`:
   - latest-release badge, links, tagged artifact paths, and release-size metadata;
   - the architecture-section Mermaid diagram: make it match the current `./ARCHITECTURE.md` diagram exactly, except that the engine node reads `WasmGPU v<target-version>`, and update release-version labels;
   - the encoded Mermaid link whenever the diagram content changes;
   - documentation links that `docs_links.py` reports broken: point each at the current page for the same API, or at the nearest hub page when the API was removed;
   - small, integrated refinements to the existing `## About` bullets under `WebGPU engine in TypeScript` and `WebAssembly driver in Rust`;
   - both `## Platform Compatibility` tables, fact-checked against current first-party sources, and their `as of` date.

   Keep `About` an overview of WasmGPU as a whole. Prefer adding or refactoring small relevant phrases over removing existing capabilities. Do not rewrite it as release notes. In the compatibility tables, preserve supported rows and wording; make only source-backed, row-level corrections needed at the intended release date.

5. Update `./scripts/build_website.py` release-specific CDN imports.
   - Derive tagged artifact paths from the current build and output layout rather than preserving historical paths blindly. New release URLs use `release/` rather than the old `dist/` layout.
   - Do not change its asset-copy rules, such as the exclusion of `./assets/videos/` from the site root.

6. Update `./website/home/index.html` without redesigning the panel:
   - target version and full release date;
   - shortened changelog-derived release highlights;
   - tagged JavaScript bundle link;
   - release-notes link;
   - compare link;
   - npm install command;
   - CDN bundle URL;
   - footer release version;
   - documentation links that `docs_links.py` reports broken.

   Defer final bundle-size, line-count, and workspace-diff numbers until after the build, the video check, and the final tracked edits.

7. Update only contextual release chrome and broken documentation links in:
   - `./website/examples/index.html`
   - `./website/performance/index.html`
   - `./website/docs/script.js`

   Also set `BENCHMARK_VERSION` in `./website/performance/script.js` to `v<target-version>`. Until the human publishes that release's report on the `benchmarks` branch, the performance page shows the newest earlier release's report with a short note.

   Do not rewrite example descriptions, benchmark report data, benchmark dates, documentation prose, or benchmark claims.

8. Update only release-state metadata in `./ARCHITECTURE.md`:
   - the `Latest commit` header line: the intended release date, linking `current`;
   - the `Parent commit` header line: the date and seven-character SHA of the current `HEAD` commit;
   - the unreleased comparison baseline (`v<target-version>...main`);
   - statements about which release README and website metadata reflect;
   - release-version labels in diagrams, and encoded Mermaid links when those labels change;
   - release and output path descriptions when current release mechanics changed.

   The `Latest release` line is human-owned and already verified. Do not use release preparation to catch up substantive architecture prose.

9. Search for old versions, tags, release URLs, CDN URLs, historical output paths, and "latest release" labels. Update stale release-facing references in this skill's scope. Classify remaining matches as intentional history, documentation-owned content (report it), or uncertainty.

### Build and prepare artifacts

1. Run:

   ```bash
   npm run build
   ```

2. Treat generated `./wasm/` files as build outputs. Do not manually release-edit:
   - `./wasm/wasm.d.ts`
   - `./wasm/wasm.js`
   - `./wasm/wasm.wasm`
   - `./wasm/wasm.wat`

3. Treat these as generated release outputs:
   - `./release/WasmGPU.js`
   - `./release/WasmGPU.min.js`
   - `./release/WasmGPU.iife.min.js`
   - `./release/wasm.js`
   - `./release/wasm.wasm`

4. `npm run build:js`, invoked by the full build, automatically prepends the configured `releaseBanner` followed by exactly one empty line to:
   - `./release/WasmGPU.js`
   - `./release/WasmGPU.min.js`
   - `./release/WasmGPU.iife.min.js`
   - `./release/wasm.js`

   Do not manually prepend or edit these generated artifacts. Verify the automatic banner after the build.

5. The build must not add a banner to `./release/wasm.wasm` or to files under `./wasm/`.

### Make sure the overview videos are current

The overview videos show the package version on their title and end cards, so every release needs a current render of all nine. The rendered files are ignored on `main` and do not count toward the release metrics. Finish this step before metrics anyway, so that the human can publish the renders to the `videos` branch before pushing the release commit.

1. Run:

   ```bash
   python ./.agents/skills/prepare-release/scripts/video_record.py check
   ```

2. If it reports stale videos, run the `npm run videos -- <stale names>` command it prints, in the foreground with a generous timeout. First use bootstraps a virtual environment and downloads a speech model under the gitignored `./tools/videos/`, which needs network access.
3. Treat any `FAIL` row in the render summary as a release blocker: a duration outside 180–300 seconds, card mismatches, or codec and resolution problems. Do not edit `./scripts/website_videos.py` to fix it. Report it as documentation-owned work for the human.
4. After a successful render, run `python ./.agents/skills/prepare-release/scripts/video_record.py write <rendered names>` and re-run `check`.
5. If rendering cannot run in this environment, stop before computing metrics. Report the exact error and ask the human to run the command; resume from this step afterward.
6. Never hand-edit `./assets/videos/`, the `website-video-*.png` posters, or the render record.
7. Never run `npm run videos:publish` or `npm run videos:fetch`, or push the `videos` branch. Publishing the renders belongs to the human.


### Check the website visuals before metrics

Repeat the checks in "Check the website visuals" immediately before computing metrics, because the human may have updated the visuals since the audit. Warn the human about each failure in chat and continue.

### Validate the candidate release

1. Run:

   ```bash
   npm run test
   ```

   If testing exposes an engine defect, report a release blocker instead of repairing engine source. Distinguish environment and toolchain failures from source defects.

2. Compute final bundle metrics from the bannered artifacts:
   - physical line count from `./release/WasmGPU.js`;
   - byte size from `./release/WasmGPU.min.js`.

   Use four significant figures and preserve the surrounding `k` / `mb` presentation conventions.

3. Use the final minified size consistently in the README and homepage.

4. Compute release-diff metrics from the baseline release to the complete current workspace:
   - Include committed changes, staged and unstaged tracked changes, and intended nonignored untracked release files.
   - Include documentation.
   - Exclude cache files and ignored output, including the overview videos, captions, and posters.

5. Record additions and deletions to four significant figures and changed-file count as a whole integer in the homepage compare row.

6. Because editing that row changes the workspace diff, recalculate after writing it and correct the displayed numbers once if necessary. Confirm the result is stable.

7. Run:

   ```bash
   npm run website
   ```

   Treat this only as build-process verification; the human performs manual visual website inspection. Confirm that every overview video and caption exists under `./website/build/docs/assets/videos/` and that `./website/build/assets/videos/` does not exist.

8. Run contextual stale-version and stale-path searches, `python ./.agents/skills/prepare-release/scripts/docs_links.py`, and then:

   ```bash
   git diff --check
   ```

9. Verify every weekday and date pair you wrote or kept with Python `datetime`: changelog, homepage, banner, and `./ARCHITECTURE.md` header lines.

10. Inspect `git diff --name-status`, the complete final diff, and final `git status --short`.

11. Report:
    - changed files and generated artifacts;
    - video render results;
    - validation results;
    - intentional old-version matches, including documentation-owned version strings left for the human;
    - blockers, uncertainties, and out-of-scope follow-ups;
    - a reminder that the human reviews the renders, runs `npm run videos:publish`, and pushes the `videos` branch with the command it prints before pushing the release commit, because the website deploys the videos from that branch;
    - the human's next steps after pushing the release commit: run `npm run build && npm run bench -- --tracked --full && npm run restore` on that commit, which registers the report in `releases.json` on the `benchmarks` branch, then commit it there with the commands the harness prints, so that its message is `chore(release): v<target-version>`, and push `benchmarks`;
    - every website-visual warning, repeated in full under a `Website visuals` heading, or a statement that all website-visual checks passed.

    State explicitly that the skill did not commit, tag, push, publish, create a GitHub release, run benchmarks, edit or capture the website visuals, or visually approve the website, website visuals, or videos.

## Run verify mode

1. Keep the pass free of tracked edits unless the user explicitly asks to prepare fixes in a separate `prepare` run.
2. Pass the version precondition. Re-read the release cache files when available and establish the baseline, target, version, and intended date.
3. Verify:
   - package, lockfile, and Cargo version consistency;
   - changelog structure and style;
   - README release state, its diagram against `./ARCHITECTURE.md`, and its platform-compatibility tables and review date against current first-party sources;
   - homepage release state, website footers, CDN pins, and `BENCHMARK_VERSION` in `./website/performance/script.js`;
   - architecture release metadata and header lines;
   - weekday and date consistency, computed with Python `datetime`.
4. Verify that all expected generated files exist.
5. Verify the exact target banner and one empty line at the start of:
   - `./release/WasmGPU.js`
   - `./release/WasmGPU.min.js`
   - `./release/WasmGPU.iife.min.js`
   - `./release/wasm.js`
6. Verify that `./release/wasm.wasm` has no text banner and remains a binary WebAssembly artifact.
7. Run `python ./.agents/skills/prepare-release/scripts/video_record.py check` and confirm that all nine videos are current for the target version. Run the checks in "Check the website visuals" and warn the human about each failure without stopping.
8. Verify README and homepage bundle metrics and homepage workspace-diff metrics against the current prepared worktree.
9. Run contextual stale-version and stale-path searches and `python ./.agents/skills/prepare-release/scripts/docs_links.py`.
10. Run:

    ```bash
    npm run test
    npm run website
    git diff --check
    ```

    Confirm the video placement in `./website/build/` as in `prepare`.
11. Do not run `npm run build`, `npm run videos`, `npm run bench`, `npm run restore`, or `npm run dev`.
12. Treat failures as findings and engine defects as release blockers; do not repair engine source.
13. Report findings, validation results, remaining intentional old-version matches, and release readiness.

## Expected release write set

For the current repository, expect release preparation to touch some or all of:

- `./esbuild.config.js`
- `./rust/Cargo.toml`
- `./rust/Cargo.lock`
- `./CHANGELOG.md`
- `./README.md`
- `./scripts/build_website.py`
- `./website/home/index.html`
- `./website/examples/index.html`
- `./website/performance/index.html`
- `./website/performance/script.js`
- `./website/docs/script.js`
- `./ARCHITECTURE.md`
- `./wasm/wasm.d.ts`
- `./wasm/wasm.js`
- `./wasm/wasm.wasm`
- `./wasm/wasm.wat`
- `./release/WasmGPU.js`
- `./release/WasmGPU.min.js`
- `./release/WasmGPU.iife.min.js`
- `./release/wasm.js`
- `./release/wasm.wasm`

It also renders stale overview videos through `npm run videos`. Their outputs, `./assets/videos/<name>.mp4`, `./assets/videos/<name>.vtt`, and `./assets/images/website-video-<name>.png`, are ignored on `main`, and the human publishes them on the `videos` branch.

The human owns `./package.json`, `./package-lock.json`, and the `Latest release` line of `./ARCHITECTURE.md`, and updates them before any mode runs. The human also owns `./assets/website-visuals.html` and `./assets/images/website-visual-*.png`, which this skill only checks.

Treat this as the current expected set, not a permanent whitelist. Derive future release-facing additions or removals from the current tree and release mechanics.
