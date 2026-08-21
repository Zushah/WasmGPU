# WasmGPU benchmark reports

This branch holds WasmGPU's tracked benchmark reports. It is checked out at `./benchmarks/reports/` inside a working tree of `main`, where `npm run bench -- --tracked` writes each run to `YYYY/MM/DD/HH-MM-SS/` with its `SUMMARY.bench.md` and `logs/*.bench.json`. `releases.json` maps each release to its official report, which the website's performance page reads.

Each commit adds one report and reuses the full commit message of the `main` commit that the report measured. Only add commits on top: never force-push, rebase, tag, or merge this branch. See `./benchmarks/README.md` and `./ARCHITECTURE.md` on `main` for the workflow.
