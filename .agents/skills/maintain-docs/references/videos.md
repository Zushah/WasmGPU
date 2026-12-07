# Overview videos

Use this reference whenever the scope includes the documentation overview videos: in `release` mode always, and in `maintain`, `refine`, and `verify` modes when the request or scope names them.

## What the videos are

`./scripts/website_videos.py` renders nine narrated overview videos with Manim and offline Kokoro text-to-speech: `wasmgpu`, `architecture`, `compute`, `interact`, `interop`, `math`, `objects`, `render`, and `world`. Each video is embedded at the top of the docs root or a section `index.md` page. Read `./ARCHITECTURE.md` §2.14, §2.16, and §3.9 for the current build and asset rules before editing.

Each video has its own section in the script, starting at a banner line `# ===... Video: <name> ===...` and ending before the next banner (the last section ends with its scene class). A section contains:

- a `# Sources:` comment naming the evidence files for that video;
- module-level data for the video, such as on-screen lists;
- the scene class, with its `CHAPTERS` list and `construct` body of `self.say(...)` narration lines, on-screen text, and code panels.

Outputs per video, all generated and never hand-edited:

- `./assets/videos/<name>.mp4`
- `./assets/videos/<name>.vtt` (captions generated from the narration)
- `./assets/images/website-video-<name>.png` (poster title card)

The outputs are generated locally, ignored by Git on `main`, and published on the `videos` branch, which always holds one commit with the current set. After reviewing a render, the human publishes it with `npm run videos:publish` and pushes `videos`. `$maintain-docs` never publishes or fetches.

The title and end cards show `v<version>` read from `./package.json`, so every video must be re-rendered once for each release after the version is bumped.

## Altitude: a fixed sample of a growing surface

A video is a fixed-length sample of its subsystem's breadth and depth. The subsystem grows every release; the video does not. As the surface grows, choose the samples differently and space them further apart; do not add more samples.

- **Budget.** Each video keeps its current chapter count and stays within ±10% of its committed narration word count (`HEAD`, the last committed narration, never the staged index), cumulatively across every pass of a release. Exceeding the budget or changing the chapter count needs the human's explicit approval. The 180–300 second render limits are hard limits, not targets.
- **Resample, do not append.** When a subsystem gains capabilities, revise which concepts the existing beats represent, or generalize a beat so it covers the new breadth at the same length. Replace an inventory of names with the categories they belong to, and name one or two representative APIs at most.
- **Overview, not reference.** Cover what the subsystem is for, how its parts fit together, and one minimal workflow. Leave options, edge cases, and exhaustive API lists to the pages.
- **Evergreen.** No release-note language: no "new", "now", "no longer", "replaces", or version numbers in narration. The only version shown is the generated card badge.
- **No internals.** Tile sizes, workgroup-memory staging, thresholds, compiler and SIMD details, and Rust or shader file names are implementation detail. Generalize them to the caller-visible idea (for example, "matrix multiplication runs as a tiled GPU kernel" becomes "matrix multiplication runs on the GPU") or cut them.
- **Accuracy.** Every API name spoken or shown must exist in current source. On-screen code panels follow the page example conventions. `# Sources:` comments must name files that exist and that you actually used.

Test each beat: does a newcomer need this before opening the docs? If not, generalize it or cut it.

## What `$maintain-docs` may edit

Edit only inside the video sections:

- narration strings, on-screen text, chapter titles (keeping the count), code panels, and module-level data used only by that video;
- layout values inside that video's section when a text change needs them to fit;
- the `# Sources:` comment;
- `docs_path` values in `VIDEOS` if a section directory is renamed.

Do not edit shared infrastructure: the virtual-environment bootstrap, pinned requirements, voice settings, pronunciation tables, fonts, colors, card layout, `WasmGPUVideoScene`, rendering, captions, QA code, or `main`. If a correct video cannot be produced without a shared change, stop and report it.

When a spoken term needs a pronunciation entry that is missing, report it as a follow-up instead of editing the shared table.

## Checking narration before rendering

1. Run `python -m py_compile ./scripts/website_videos.py`.
2. Run `python ./.agents/skills/maintain-docs/scripts/docs_stats.py --no-pages`. Confirm that every edited video is within budget, keeps its chapter count, has no release-language, internal-detail, stale-identifier, or stale-source-path flags you introduced, and that each flag left over from before is either fixed or recorded.
3. The narration word count is an estimate from the script; the rendered `.vtt` captions are the ground truth after rendering.

## Rendering

`npm run videos` bootstraps its own Python 3.11–3.13 virtual environment and downloads the Kokoro model under the gitignored `./tools/videos/` on first use. That needs network access and takes time; later runs reuse the cache. Rendering at final quality is slow, so render only what is stale.

1. Run `python ./.agents/skills/maintain-docs/scripts/video_record.py check` to list videos that are stale for the current `./package.json` version.
2. While iterating, use `npm run videos -- --draft <name>`. It writes a fast preview under `./tools/videos/` and leaves `./assets/` untouched.
3. Render final outputs with `npm run videos -- <name>...` for the stale videos only, in the foreground with a generous timeout. Without names it renders all nine.
4. Treat any reported problem as a failure: a duration outside 180–300 seconds, layout warnings (`Layout: ... spans ...`), or card mismatches. Fix the video section and re-render.
5. Inspect the contact sheets the script writes under `./tools/videos/qa/` when your environment can view images. Look for overlapping, clipped, or off-frame text. Otherwise, list the sheets for the human to inspect.
6. After each successful final render, run `python ./.agents/skills/maintain-docs/scripts/video_record.py write <name>...` for exactly the videos that rendered. Rendering any video also rewrites the general `website-video-wasmgpu.png` card; `write` refreshes that poster's recorded hash when the recorded `wasmgpu` render is otherwise current.
7. If the bootstrap or render cannot run, for example because of missing network access, an unsupported Python, or missing system libraries, report the exact error and the command for the human to run. Do not work around it by editing shared infrastructure.

The render record at `./.cache/videos-v<version>.json` is a shared format. `$prepare-release` keeps an identical copy of `video_record.py` and uses the same record to decide whether videos are current. Never edit the record by hand.

## Release work

In `release` mode, audit every video against the release delta with one ledger row per video, even when the disposition is `no-op`. Edit narration in its own batch after the page batches, because the pages settle the vocabulary. Then render all nine videos once at the end of implementation, since the version badge changed. In `refine` passes, re-render only the videos whose sections the pass changed.
