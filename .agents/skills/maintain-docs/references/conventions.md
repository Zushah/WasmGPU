# Documentation conventions

Use this reference in every mode. It describes the conventions the current `./website/docs/` tree already follows, so new and revised pages match the existing ones. When the live tree and this file disagree, inspect sibling pages and report the disagreement instead of silently choosing one.

## Audience and altitude

WasmGPU documentation has three kinds of output, each with its own altitude:

| Output | Reader | Altitude |
| --- | --- | --- |
| Member and factory pages | A developer calling the API | A user-facing reference guide: what the API is, when to use it, how to call it, what it returns, what can fail, what the caller owns and must release, and a minimal working example. |
| Section `index.md` pages and the docs root `index.md` | A developer orienting in a subsystem | An overview: what the subsystem is for, how its parts fit, and where to start. Never an inventory of every API. |
| Overview videos | A newcomer before reading the docs | A fixed-length overview: concepts, how the pieces fit, and one minimal workflow. See [`./videos.md`](videos.md). |

None of these is release notes or implementation notes:

- Write as if no earlier WasmGPU version existed. Do not write "now", "new", "no longer supported", "previously", "since vX", "was renamed", "replaces the old ...", or "migration". History belongs to `./CHANGELOG.md`, which `$prepare-release` owns. When an API is removed, its page is removed; it does not become a migration note.
- Describe behavior a caller can observe or act on. Internals such as workgroup sizes, tiling, dispatch-folding thresholds, SIMD or compiler details, Rust function names, and shader file names appear only when they change what the caller must do. Then label them as implementation notes rather than stable guarantees.
- Public interop surfaces that are pointers, offsets, or memory layouts (for example `shapePtr`, `worldMatrixPtr`, and `math.vec3f` forms) are public contracts, not internals. Document them.
- Version strings belong only where the release state is the content: the docs root title, install and CDN snippets, and the diagram version labels. Do not put version numbers in member pages.

The test for every sentence: can a caller observe this, act on it, or avoid a mistake because of it? If not, cut it.

## Namepaths and titles

Every non-index page starts with exactly one `# <namepath>` title on its first line.

- Pages for root instance surfaces keep the root: `WasmGPU.create`, `WasmGPU.compute`, `WasmGPU.createCamera`, `WasmGPU.frameArena`.
- Members of directly traversable services, namespaces, factories, and statics are dotted and drop the root: `compute.createPipeline`, `compute.kernels.<name>`, `compute.CPUndarray.fromArray`, `createCamera.orthographic`, `colormap.builtin`, `gltf.import`, `math.vec3.normsq`, `frameArena.alloc`.
- Members of returned objects use `#`: `compute.CPUndarray#data`, `compute.createStorageBuffer#read`, `createCamera.orthographic#far`, `colormap#toUniformStops`, `createTransform#worldMatrixPtr`.
- Members shared by every variant a factory returns attach to the factory: `createCamera#lookAt`. Shared base-model members attach to the base: `compute.ndarray#ndim`.
- Nested returned objects chain: `createAnnotation.toolkit#pendingCount`, `animation.createSkin#createInstance#meshWorldMatrixPtr`.
- Keep source spelling, including case and trailing underscores: `compute.CPUndarray#zero_`, `createScene#MAX_LIGHTS`.

The filename is the title, lowercased, with every `.` and `#` replaced by `-`, plus `.md`: `createCamera.orthographic#far` becomes `createcamera-orthographic-far.md`. All current pages follow this rule, and `validate_docs.py --check-naming` enforces it. Put a page in the section directory whose subsystem owns the behavior, matching its siblings.

The `## Summary` paragraph usually opens with the title namepath as its subject (`compute.kernels.argReduceF32 computes ...`). Follow the convention of the page's siblings.

## Page skeleton

Use these `##` sections, in this order, omitting optional sections that would be empty:

1. `## Summary` (required): what it is and when to use it, in a few sentences.
2. `## Syntax` (required): a `ts` code block with the declared signature first, then one typical call; for properties, read and write forms.
3. `## Precision-Specific Wasm Forms` (math pages that have `f`/`d` pointer forms) or `## Available APIs` (hub pages for factories and namespaces).
4. `## Parameters`: a `| Name | Type | Required | Description |` table. For properties, one sentence explaining how to assign the value.
5. `## Returns`: `` `Type` - `` followed by what the value means, its byte layout when the caller decodes it, and ownership.
6. `## Type Details`: only for real descriptor, option, or result types the caller constructs or reads. Never keep a placeholder, a comment-only code block, or "no expansion required". `validate_docs.py --check-skeleton` rejects those.
7. `## Example`: a minimal, correct program fragment. Most pages start from `const wgpu = await WasmGPU.create(canvas);`.
8. `## Notes` (optional): contracts that do not fit above, such as edge cases, errors, lifetime, and labelled implementation notes. A few interop pages put Notes before Example; match siblings.
9. `## See Also` (required): usually two to six links to the nearest siblings, the owning factory or hub page, and the next step in a workflow.

Pages always start with Summary and Syntax and end with See Also. No section may be empty or duplicated.

## Contract checklist

A page is complete in quality, not in length, when it states every item a caller needs from this list and nothing else:

- defaults for every optional parameter and option field;
- accepted shapes, data types, units, ranges, and coordinate or memory layouts;
- return value meaning, including byte layout when the caller must decode bytes;
- validation errors and other failure behavior;
- edge cases the source handles explicitly, such as empty input, NaN, ties, overflow, aliasing, zero-size dispatch, and out-of-range indices;
- ownership, lifetime, `destroy`/`dispose` duties, and what the engine destroys for the caller;
- asynchrony, submission, and encoder behavior, such as whether work is submitted or only recorded on a supplied encoder;
- interactions with closely related APIs that a caller must sequence correctly.

Every stated item must come from current source, tests, or examples. If a contract cannot be confirmed, leave it out of the page and record `TODO(source needed: ...)` in the ledger, never in the page.

## Examples

- Use the current public API names exactly as `./typescript/index.ts` and the owning source expose them.
- Decode results correctly. For example, a packed `f32` value plus `u32` index is read with a `DataView`, not as two `u32` values.
- Keep examples short and adaptable: create only what the example needs, and destroy what it creates when lifetime is part of the contract.
- Do not invent helper functions, data files, or globals. Use `canvas` from `document.querySelector("canvas")` like the existing pages.

## Hub and index pages

- Factory and namespace hub pages (`WasmGPU.compute`, `WasmGPU.createCamera`, `WasmGPU.createOverlay`, and similar) use `## Available APIs` to point at representative members. They state the namepath convention for their family when it is not obvious.
- Section `index.md` pages keep their structure: intro paragraph, `## In This Section`, `## Overview Video` with the `<video>` embed, and `## Suggested Starting Points`. Starting points name current APIs and stay a short sample, not a full list. `architecture/index.md` instead has `## Overview Video`, `## Diagram`, and one short overview section per subsystem.
- The docs root `index.md` and `architecture/index.md` carry copies of the Mermaid diagram from `./ARCHITECTURE.md`. During release work, the copies must match `./ARCHITECTURE.md` exactly, except that the engine node reads `WasmGPU v<version>`. `validate_docs.py --check-diagram-sync` enforces this.

## Links and renames

- Link between pages with inline relative `.md` links, or with a relative directory link such as `./architecture/` for a section index.
- When renaming or removing a page, update every inbound link, section starting points, hub `Available APIs` lists, and `See Also` lists in the same batch.
- Links into the docs from outside `./website/docs/` (README, homepage, other website pages, and video scripts) use URLs such as `docs/<section>/<slug>/`. `validate_docs.py --check-entrypoints` finds broken ones. `$maintain-docs` reports them rather than editing files that `$prepare-release` owns; it may fix the `docs_path` values in `./scripts/website_videos.py`.
- Section index `<video>` embeds use `../assets/...` paths and the root page uses `./assets/...`. `validate_docs.py --check-assets` resolves them the way MkDocs serves them.

## Formatting

- UTF-8, LF line endings, exactly one final newline.
- Tables use `| --- |` separators; code blocks use `ts` for signatures and `js` for examples, matching siblings.
- Use backticks for code identifiers, option names, literal values, and types. Do not wrap the page's own namepath in backticks inside its Summary.
