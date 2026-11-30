# Documentation quality rubric

Use this reference in `refine` mode completely, and in `release`, `maintain`, and `verify` modes as the standard that writing and review aim for. It defines quality, how findings are graded, how passes converge, and the refine ledger format.

## Quality is not quantity

Coverage, meaning which APIs have pages, is quantity. `release` and `maintain` modes own it. Quality is how accurate, complete in contract, correct in example, precise, consistent, and navigable each page and video is. `refine` mode owns quality and never trades it for quantity:

- More words are not better. A page improves when a reader can do more with it correctly, which often means fewer words.
- Add a sentence only when it states something checkable against source: a default, unit, range, layout, error, edge case, ownership duty, lifetime, ordering, or interaction. Never add sentences that only restate the title, praise the API, repeat the signature in prose, or speculate about use cases.
- Removing filler, hedging, duplicate explanations, and placeholder sections is an improvement.
- A page whose prose grows by more than about 25% in one pass needs a ledger justification naming the contracts it added. `docs_stats.py` flags this growth.
- A missing page is not a quality finding. Record it as `out-of-scope: coverage` for `maintain` or `release` mode and do not create it during `refine`.

## Rubric

Judge each page and each video section on these dimensions. Work out the source contract first, then read the prose; see "Source-first review" below.

| Dimension | Pages pass when | Videos pass when |
| --- | --- | --- |
| Accuracy | Every claim matches current source, tests, and examples. Names, signatures, defaults, and types are current. | Every spoken and on-screen claim and API name is current. `# Sources:` comments point at files that exist. |
| Contract completeness | Every item from the contract checklist in [`./conventions.md`](conventions.md) that the caller needs is present. | The video covers what the subsystem is for, how its parts fit, and one workflow. It does not try to be complete. |
| Example correctness | The example would run against the current API and decodes results correctly. | Code panels use current API names and a plausible minimal program. |
| Audience fit | Reads as a user-facing guide, with no release-note language and no unlabelled internals. | Reads as an overview at a level of abstraction that will survive future releases. See [`./videos.md`](videos.md). |
| Precision | No filler, hedging, or restated titles. Each sentence earns its place. | No API inventories read aloud; within the narration budget. |
| Consistency | Namepath, filename, skeleton, terminology, and type names follow conventions and siblings. | Terminology matches the docs and the chapter list matches the chapters. |
| Navigation | `See Also`, hub lists, and section starting points point to the right current pages. | The video's docs path and the section page embed are correct. |

## Severity

Grade every finding with exactly one severity:

- `defect`: wrong, misleading, stale, broken, or unsafe to follow. Examples: a removed API name, a wrong default, an example that would throw or misreport, a broken link, release-note language, a placeholder section, or an unlabelled internal presented as a guarantee.
- `gap`: a contract the caller needs is missing, such as an unstated default, error, edge case, lifetime duty, or encoder or submission behavior.
- `polish`: the page or video is correct and complete, but clarity, concision, or consistency can be improved.

Taste is not a finding. If the only justification for a change is that you would phrase it differently, make no change.

## Source-first review

For each page or video section in scope:

1. Read the owning source, its public declarations, focused tests, and at least one example or caller before reading the page.
2. Write down the contract in the ledger working notes: signature, defaults, errors, edge cases, ownership, and submission behavior.
3. Then read the page or video section and compare it against your contract, not against the previous pass's reasoning.
4. Record findings with severity and source evidence (file and symbol).
5. Fix according to the pass policy, then re-read the whole page for coherence and run the validator on it.

Use earlier ledgers only to find scope. Do not inherit their conclusions; a confident earlier note is not evidence.

## Pass policy and convergence

Pass 1 is the `release` or `maintain` implementation. `refine` passes are numbered from 2.

- In pass 2, fix `defect`, `gap`, and `polish` findings.
- In pass 3 and later, fix `defect` and `gap` findings. Fix `polish` only when the change makes the text shorter or removes a real ambiguity; otherwise record it as `deferred-polish`.
- Do not reword text that earlier passes settled (visible in `git diff --cached`) unless the finding is a `defect` or `gap`. Never revert an earlier pass's change without stating the defect it introduced.
- "No change needed" is a valid, reportable outcome for a page and for a whole pass.
- A pass that finds no `defect` or `gap` findings means the scope has converged; report that another pass is not recommended. Recommend another pass only when this pass fixed `defect` or `gap` findings, and name the subsystems where they clustered.

## Anti-patterns

These are the anti-patterns that `c30335d` had to clean up across the tree. Treat each as a `defect`:

- placeholder sections such as `## Type Details` with a comment-only code block, or "No additional descriptor expansion is required";
- examples that misread results, such as reading a packed `f32` value as `u32` bits;
- returns described only by type (`StorageBuffer`) when the caller must know the layout, size requirements, or ownership;
- options whose defaults or encoder behavior are omitted;
- titles, filenames, and links that do not follow the namepath convention;
- `See Also` lists that link to removed or renamed pages.

These are drift patterns to prevent. Treat each as a `defect`:

- release-note phrasing ("now supports", "no longer", "replaces the old API", version numbers in member pages);
- implementation detail presented as user guidance (tile sizes, workgroup memory, compiler or SIMD details, internal thresholds) without an implementation-note label and a caller-facing reason;
- section index pages or videos turned into exhaustive API inventories.

## Worked example

`compute.kernels.argReduceF32` before `c30335d`:

```markdown
## Returns
`StorageBuffer` - 8-byte result buffer containing value bits and index.

## Example
const pair = await wgpu.compute.readback.readU32(out, 0, 2);
console.log("valueBits=", pair[0], "index=", pair[1]);
```

After:

```markdown
Ties choose the lowest index, and NaNs are ignored. Non-empty selections must contain at least one finite value; all-NaN and infinity-only extrema are unsupported and need not return an input index. An empty argmin returns positive infinity with index `0xffffffff`, while an empty argmax returns negative infinity with that index.

## Returns
`StorageBuffer` - 8-byte result buffer containing the f32 value in bytes 0–3 and its u32 index in bytes 4–7. A new result enables readback; a supplied `out` needs at least 8 bytes. `opts.count` defaults to full input capacity, and `opts.encoder` records non-empty work without submitting it.

## Example
const bytes = await wgpu.compute.readback.read(out, 0, 8);
const view = new DataView(bytes);
console.log("value=", view.getFloat32(0, true), "index=", view.getUint32(4, true));
```

Every added sentence states a checkable contract (tie rule, NaN handling, empty result, byte layout, size requirement, default, encoder behavior). The example went from wrong to correct without getting longer. That is the target shape of a quality improvement. The API names in this example predate the ndarray kernel redesign; the shape of the improvement is what carries over.

## Refine ledger

Store the ledger at `./.cache/docs-v<version>-refine.md` for release work, or `./.cache/docs-refine-<scope-slug>.md` otherwise. Create it on the first refine pass and append one section per pass. A pass may span several sessions; resume from rows whose status for the current pass is not `done`.

Ledger header:

- target version and baseline release tag, or the non-release scope;
- scope definition and the exact page and video list;
- the staging precondition result for each session;
- links to the release audit ledger when one exists.

Per pass, record:

- pass number, start and end dates, and sessions;
- `docs_stats.py` summaries at the start and end of the pass: this pass's delta against the index, and the cumulative delta against the baseline;
- one row per page or video section:

| Field | Requirement |
| --- | --- |
| Item | Page path or `video:<name>`. |
| Evidence | Source files and symbols read before the page. |
| Findings | Each finding as `defect`, `gap`, or `polish`, with a short description. |
| Action | `fixed`, `deferred-polish`, `no-change`, or `out-of-scope: <owner or reason>`. |
| Words | Prose words before and after this pass. |
| Status | `pending`, `in progress`, or `done`. |

- a pass summary: counts of findings found and fixed by severity, net word change, validator results, re-rendered videos, and the convergence verdict.
