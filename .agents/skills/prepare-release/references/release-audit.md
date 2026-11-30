# Release preparation audit

Use this reference only for `audit` mode.

## Audit header

Record:

- target version, from `./package.json` after the version precondition passed;
- baseline release tag;
- target ref;
- intended release date, from the `Latest release` line in `./ARCHITECTURE.md`;
- audit date;
- version precondition results;
- initial `git status --short`;
- current generated release-output paths;
- overview-video render status from `video_record.py check`;
- website-visual check results and the warnings given to the human;
- whether the human has confirmed that documentation and video narration work is finished;
- expected tracked release write paths.

Store the audit at `./.cache/release-v<target-version>-audit.md`.

Store the GitHub release-note candidate at `./.cache/release-v<target-version>-notes.md`.

## Audit summary

Keep the audit compact. Record:

| Field | Requirement |
| --- | --- |
| Release themes | Name the small set of major release themes in significance order. |
| Expected preparation | Name the release-facing files or categories that should change. |
| Version and path changes | Call out version propagation, human-owned version metadata already verified, and any artifact or CDN path migration. |
| Generated artifacts | Name the expected `./wasm/` and `./release/` outputs. |
| Overview videos | Name stale videos to render during `prepare`, or confirm that all nine are current for the target version. |
| Website visuals | Record each failed website-visual check and the warning given to the human, or state that all checks passed. These are warnings, never blockers. |
| Documentation links | List documentation URLs in release-facing files that `docs_links.py` reports broken, with the intended replacement page. |
| Blockers | Record engine-source defects or other release-blocking failures. |
| Uncertainty | Record concrete unresolved questions; otherwise use `none`. |
| Validation | List the build, video, test, website-build, metric, link, stale-search, weekday, and diff checks expected during `prepare`. |
| Out of scope | Record engine-source repairs, documentation and narration maintenance, benchmarks, publishing, and manual visual website and video approval. |

Then add a commit review table with one row per release commit, oldest first, and one final row for uncommitted release changes when there are any:

| Field | Requirement |
| --- | --- |
| Commit | Full 40-character hash and subject. |
| Paths | Engine-source paths touched, then a short classification of non-source paths, such as tests, examples, website, benchmarks, or dependencies. |
| Source changes | What the engine-source diff actually adds, changes, removes, or fixes for users, in your own words, from reading the diff. Write `none` when the commit touches no engine source. |
| Message check | `matches`, or how the commit message overstates, understates, or omits the diff. |
| Theme | The release-note theme the commit supports, or `none`. |

Do not build a per-file ledger. Use focused source inspection beyond the per-commit diffs where a release claim needs it.

## Evidence passes

Perform all of these passes:

1. **Per-commit source review:** read every release commit's complete engine-source diff as described in "Review every commit's source changes" in `SKILL.md`, and fill in the commit review table. Include staged and unstaged worktree changes when they are part of the release candidate.
2. **Public surface:** inspect `./typescript/index.ts`, `./typescript/core/engine.ts`, and relevant public descriptors, result shapes, classes, factories, and members when release claims depend on them.
3. **Behavior:** inspect owning source, callers, WGSL or Rust when relevant, tests, examples, defaults, errors, ownership, lifetime, and limitations.
4. **Release metadata:** inspect:
   - package, lockfile, and Cargo versions;
   - the release-banner metadata in `./esbuild.config.js`;
   - changelog history;
   - README badges, release metadata, architecture diagram, both platform-compatibility tables, and their review date;
   - website release state and footers, and CDN pins;
   - `./ARCHITECTURE.md` header lines and release metadata;
   - generated-output conventions.

   Check compatibility claims against current first-party browser, platform, standards, and hardware-vendor sources.
5. **Reference migration:** search old version strings, old tags, release URLs, CDN URLs, and historical output paths. Decide whether each match is stale release-facing state, intentional history, documentation-owned content, or uncertainty.
6. **Documentation links:** run `docs_links.py` and map each broken URL to its current page.
7. **Overview videos:** run `video_record.py check` and record which videos need rendering for the target version.
8. **Website visuals:** run the checks in "Check the website visuals" in `SKILL.md`. Compare the APIs that `./assets/website-visuals.html` uses with the release's removed and renamed APIs, and warn the human about each failure.

Do not assume a previous release's file list or path layout is still correct. Extend the audit from the current architecture, source tree, and build configuration.

## Release-note candidate

Write `./.cache/release-v<target-version>-notes.md` in exactly the form given in "Write the release notes" in `SKILL.md`. Before the approval checkpoint, confirm that:

- the Overview is one sentence beginning `This release focuses on`, followed directly by the `Commits:` and `Website:` lines;
- there are five to ten highlights, ordered by significance, one per theme, each beginning with `Added`, `Fixed`, `Removed`, or `Changed`;
- no highlight uses shorthand or abbreviations;
- every highlight ends with full 40-character hashes in parentheses, and every hash appears in the commit review table with that theme;
- every commit whose source changes are user-visible supports some theme, or the commit review table explains why not.

The committed `CHANGELOG.md` entry later reuses the highlights without hashes. The homepage release panel later uses a shorter derivative of the changelog.

## Current release ripple checklist

Check only applicable items, but make an explicit decision for each:

- package and npm lockfile version (human-owned; verify only);
- Rust crate and Cargo lockfile version;
- changelog version, date, ordinal, overview, compare link, and highlights;
- `./README.md`:
  - release badge, tagged artifact links, and minified-size metadata;
  - About bullets;
  - platform-compatibility tables and review date;
  - architecture diagram synced to `./ARCHITECTURE.md` with its version label, and the encoded Mermaid link;
  - documentation links;
- `./scripts/build_website.py` target-version CDN pins and artifact paths;
- homepage version, release date, shortened highlights, bundle link, release link, compare link, npm command, CDN URL, bundle metrics, footer, and documentation links;
- examples, performance, and docs-script footer version chrome;
- `./ARCHITECTURE.md`:
  - `Latest release` line (human-owned; verify only);
  - `Latest commit` and `Parent commit` header lines;
  - unreleased baseline;
- generated `./wasm/` outputs;
- generated `./release/` outputs;
- release-banner version and date in `./esbuild.config.js` and the automatically generated banners on the four textual distributable artifacts;
- overview-video renders for the target version;
- website-visuals page version badge and API compatibility, and the hand-captured `website-visual-*.png` images (human-owned; warn only);
- website build placement of overview videos under the docs output only;
- weekday and date consistency everywhere a release date appears;
- stale old-version or old-path matches in release-prep scope.

Do not assume this list names every future release-facing surface.

## Approval checkpoint

After writing both cache files:

1. summarize the major release themes;
2. summarize the expected tracked write set, including any videos to render;
3. call out blockers, uncertainties, broken documentation links, documentation-owned follow-ups, and website-visual warnings;
4. state the validation sequence expected during `prepare`;
5. state that no tracked release files were edited;
6. stop and request approval.

Do not begin `prepare` from an unapproved or materially stale audit.
