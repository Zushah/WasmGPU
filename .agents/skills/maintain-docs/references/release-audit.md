# Release documentation audit

Use this reference only for `release` mode.

## Ledger header

Record:

- target version, from `./package.json` after the version precondition passed;
- baseline release tag;
- target ref (`HEAD` plus the uncommitted release worktree);
- intended release date, from the `Latest release` line in `./ARCHITECTURE.md`;
- audit date;
- version precondition results;
- initial `git status --short`;
- documentation sections present at audit time;
- overview videos present at audit time, with their committed narration word estimates and chapter counts and their published caption durations from `docs_stats.py --no-pages`;
- the paths this release run will change (see "Preserve boundaries" in `SKILL.md`);
- explicit out-of-scope release files.

Store the ledger at `./.cache/docs-v<target-version>-audit.md`.

## Ledger rows

Group rows by the documentation sections and cross-cutting systems visible in the current tree. Use these columns:

| Field | Requirement |
| --- | --- |
| ID | Assign a unique, stable identifier such as `R-01`, `OBJ-03`, or `VID-compute`. |
| Change | Name the public feature, API, rename, removal, or behavior. |
| Source evidence | Give file paths and exact symbols. |
| Runtime connections | Name important callers, render/compute/interop paths, or ownership interactions. |
| Tests and examples | Give the focused evidence to inspect. |
| Documentation impact | Name existing, new, renamed, or removed pages, indexes, hub pages, and video sections. |
| Disposition | Use `add`, `update`, `remove`, `rename`, `group`, `resample` (videos only), or `no-op`. |
| Priority | Use `release-blocking`, `important`, or `optional`. |
| Stale or missing topic | Quote stale text or name the exact missing contract. |
| Uncertainty | Use `none` or a concrete `TODO(source needed: ...)`. |
| Batch | Assign one coherent writing batch. |
| Status | Use `pending`, `in progress`, `complete`, or `follow-up`. |

Require a row for every public-surface delta and one row per overview video. Keep row IDs stable after the audit checkpoint so implementation reports, refine ledgers, and batch plans can refer to them. For a grouped page, enumerate every exact API it covers. For a rename, give the old and new namepaths and filenames. For a no-op, explain why public documentation should not change.

## Evidence passes

Perform all of these passes:

1. **History and diff:** inspect commit subjects, changed paths, renames, deletions, and focused diffs between the baseline tag and the target. Inspect staged and unstaged worktree changes when they are part of the release.
2. **Public surface:** compare `./typescript/index.ts`, `./typescript/core/engine.ts`, public descriptors, result shapes, exported classes, and public members between baseline and target.
3. **Behavior:** inspect owners, callers, shaders or Rust where relevant, tests, examples, default values, validation, errors, ownership, and lifetime.
4. **Documentation topology:** inventory section indexes, hub pages, factory pages, member-page families, grouped references, and current inbound links.
5. **Sibling parity:** compare a new or changed family with its closest documented siblings. Check factories, scene storage, traversal, bounds, picking, selection, overlays, scaling, upload, records, disposal, and indexes when applicable.
6. **Removal and rename:** identify obsolete pages, links, unions, result fields, examples, and terminology. Run `docs_stats.py --all --no-videos --against <baseline-tag>` and treat every `stale-identifier` as a candidate row.
7. **Overview videos:** run `docs_stats.py --no-pages` and compare each video section's narration, on-screen text, code panels, chapters, and `# Sources:` comment with the release delta. Decide `resample` or `no-op` for each video under the rules in [`./videos.md`](videos.md).
8. **Outward links:** run `validate_docs.py --all --check-entrypoints` after planning renames and removals, and list every README, homepage, website, or script URL that the plan would break.

## Cross-cutting ripple checklist

Check only applicable items, but make an explicit decision for each:

- docs root `index.md`: release-version title, feature summary, install and CDN snippets, the Mermaid diagram copy and its version label, and the diagram's prose version reference;
- `architecture/index.md`: diagram copy, version label, and per-subsystem overview sections compared with `./ARCHITECTURE.md`;
- runtime creation, renderer configuration, frame behavior, warmup, statistics, and performance notes;
- scene membership, queries, traversal, bounds, transforms, cameras, controls, and lights;
- object factories, descriptors, methods, ownership, upload, records, and destruction;
- picking, region picking, selection stores, annotations, and attribute availability;
- scaling, colormaps, palettes, legends, overlays, and data-source unions;
- materials, textures, asset import, metadata, variants, animation, skinning, and morphing;
- compute buffers, ndarrays, data types, layouts, dispatch, readback, kernels, numerical limitations, and encoder restrictions;
- WebAssembly driver memory, external-module memory, Python interop, allocation kinds, epochs, and lifetime;
- section indexes, suggested starting points, hub `Available APIs` lists, `See Also` links, filenames, deleted pages, and discoverability;
- overview video narration, on-screen API names, code panels, `# Sources:` comments, and the `<video>` embeds;
- outward docs URLs in `./README.md`, `./website/home/`, `./website/examples/`, `./website/performance/`, and `./scripts/website_videos.py`.

Do not assume this list names every future subsystem. Extend it from the current architecture and source.

## Batch plan

Give each batch:

- one subsystem goal;
- an exact documentation allowlist;
- source, test, and example evidence;
- audit row identifiers;
- expected additions, updates, renames, removals, and grouped pages;
- focused verification searches.

Prefer a few existing pages or one coherent reference family. Permit a larger family only when the established documentation convention requires it. Never trade accuracy for an arbitrary file-count limit. Order the batches so that:

1. page batches come first, by subsystem;
2. the docs root, `architecture/index.md`, section index, and diagram sync batch comes next;
3. the overview-video narration batch comes last, after the pages have settled the vocabulary, followed by one final render of all nine videos.

## Approval checkpoint

After writing the ledger:

1. summarize release-blocking rows;
2. call out uncertain rows, grouping choices, and every rename or removal that breaks an outward link (these are follow-ups for `$prepare-release`);
3. summarize the per-video resample plans and any request to exceed a video budget or change a chapter count;
4. propose batch order;
5. state that no documentation, video script, or asset was edited or normalized;
6. stop and request approval.

Do not begin release implementation from an unapproved ledger.
