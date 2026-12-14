# WasmGPU benchmarks

WasmGPU's benchmark suite in `./benchmarks/` measures performance-sensitive engine paths in a native Chromium-based browser. Runs require a verified hardware WebGPU adapter, as software, fallback, and unidentified adapters are rejected.

## Setup

Build the production bundle in `./release/`, copy `./benchmarks/machine.example.json` to `./benchmarks/machine.local.json`, and replace every value with the machine's actual facts. The browser-reported WebGPU adapter is captured separately and fallback/software adapters are rejected by normal runs.

```sh
npm run build
npm run bench
npm run restore
```

## Browser execution

On native hosts, Playwright launches the local Chromium browser with platform-appropriate WebGPU options. Adapter validation, rather than the launch path, determines whether a run is acceptable for performance reporting.

### WSL compatibility

In the Windows Subsystem for Linux (WSL), the launcher automatically bridges to native Windows Chrome or Edge over CDP so WebGPU can use the Windows graphics stack. Chrome's debugging endpoint remains on Windows loopback, and the bridge listens only on the private Windows WSL interface needed by the controller. Node, Playwright, the static server, repository files, and reports remain inside WSL, as the Windows browser loads the WSL-served page without another checkout or copied benchmark files. The launcher removes its isolated Windows browser profile and managed processes after the run.

The launcher checks system and per-user Chrome locations before Edge. If autodetection fails, pass a Windows or WSL executable path directly, or set the equivalent environment variable:

```sh
npm run bench -- --windows-browser="C:\Program Files\Google\Chrome\Application\chrome.exe"
WASMGPU_WINDOWS_BROWSER="/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" npm run bench
```

Pass `--linux-browser` to force local Linux Chromium instead of the automatic Windows bridge. The same hardware/fallback adapter verification applies to this path, so it can produce a normal result whenever the Linux browser exposes a verifiable native adapter:

```sh
npm run bench -- --linux-browser
```

Add `--allow-fallback` only when intentionally diagnosing the harness with a software adapter.

## Modes

`npm run bench` uses the quick workloads. Use `npm run bench -- --full` for larger workloads and more samples. Subsystem commands include `npm run bench:render`, `npm run bench:compute`, `npm run bench:math`, `npm run bench:objects`, `npm run bench:scaling`, `npm run bench:gltf`, `npm run bench:interop`, and `npm run bench:interact`, and each one also accepts `--full`.

Benchmarks are located in `./benchmarks/<subsystem>/<owner>-<operation>-<type>.bench.js`. Each file contains its own setup, quick/full sizes, timed operation, metric, and cleanup. The manifest only registers those definitions; shared harness modules contain generic execution, statistics, and deterministic data helpers.

## Reports

Runs are located in `./benchmarks/reports/YYYY/MM/DD/HH-MM-SS/`. JSON logs, including the environment manifest and one file per benchmark, are stored under `logs/`, and the Markdown summary is at the root. Tracked artifacts use `.bench` before their file extension, while ordinary untracked artifacts use `.bench.local` and are ignored by Git. For example, a local report contains `logs/*.bench.local.json` and `SUMMARY.bench.local.md`. Running with `--tracked` produces the corresponding `.bench` filenames without `.local`, and only `logs/*.bench.json` and `SUMMARY.bench.md` are committed. Note that `--tracked` cannot be combined with `--allow-fallback`.

PNG charts are optional. Running with `--plots` also generates them under `plots/`, which is always local and ignored by Git, even for tracked runs, because the charts can be regenerated from the JSON logs at any time:

```sh
npm run bench -- --plots
```

Each result preserves raw samples plus count, median, mean, p95, standard deviation, minimum, and maximum. Throughput and microbenchmarks batch repeated work until a meaningful minimum measurement interval is reached, whereas latency, frame, and end-to-end measurements are single-operation samples. Prefer the median for comparisons, inspect scaling across sizes, and remember that browser, backend, drivers, thermals, and machine load affect results.

Note that `--allow-fallback` exists only to diagnose the harness on machines without native WebGPU. The local run manifest records the override, as software-adapter results are not comparable performance baselines and cannot be tracked by the benchmark command. Reports also distinguish the controller environment from the browser host and record whether Playwright launched locally or attached over CDP.

## Tracked reports

Reports are never committed on `main`, which ignores `./benchmarks/reports/` entirely. Tracked reports are committed on the `benchmarks` branch instead, which is checked out at `./benchmarks/reports/` as a Git worktree inside the `main` working tree. Its root holds the report folders, a short `README.md`, a `.gitignore` that keeps local artifacts and plots out of it, and `releases.json`. Set up the checkout once, after moving any existing `./benchmarks/reports/` folder elsewhere:

```sh
git fetch origin benchmarks
git worktree add benchmarks/reports benchmarks
```

Untracked runs work with or without the checkout, so contributors do not need it.

A tracked report measures a commit that is already on `main`, so commit and push the code first, and then run:

```sh
npm run build
npm run bench -- --tracked --full
npm run restore
```

At the end, the harness prints the exact commands that commit the report on `benchmarks` and push it:

```sh
git -C benchmarks/reports add -A
git log -1 --format=%B <commit> | git -C benchmarks/reports commit -F -
git -C benchmarks/reports push origin benchmarks
```

Each commit on `benchmarks` adds exactly one report and reuses the full commit message of the `main` commit that the report measured, so a release report's message is `chore(release): v<version>`. Only add commits on top of the branch: never force-push, rebase, tag, or merge it.

Every run's manifest records the measured commit and whether the working tree had uncommitted changes outside the `./release/` and `./wasm/` build outputs, and the summary links that commit, such as ``- Commit: [`db34e93`](https://github.com/Zushah/WasmGPU/commit/db34e930dd5f528c7350c7ad1c4365b1fff8872b)``, followed by `, with uncommitted changes` when the tree was dirty. Tracked runs are never refused because of Git, but they warn at the start and again at the end when the tree has uncommitted changes, when the commit is not on `origin/main` as of the last fetch so that its link would not resolve until it is pushed, and when `./benchmarks/reports/` is not the `benchmarks` checkout.

`releases.json` maps each release to its official report folder, such as `"v0.11.0": "2026/11/30/11-30-26"`, and the website's performance page reads it. A tracked run registers itself there automatically when the measured commit is the release named by the version in `./package.json`, which means that either its subject is exactly `chore(release): v<version>` or the tag `v<version>` points at it. Registering a version again overwrites its entry and prints a note.

Reports from before the `benchmarks` branch were committed on `main` at `./benchmarks/reports/YYYY-MM-DD/HH-MM-SS/`, where `main`'s history still holds them. The `benchmarks` branch holds the same files at the new paths, and these older reports record no commit.

## Analysis

Python analysis automatically occurs after benchmarking is complete, but JSON measurement succeeds independently of it. The summary needs only Python, and it can be regenerated for any run:

```sh
python benchmarks/analysis/report.py benchmarks/reports/YYYY/MM/DD/HH-MM-SS
```

Only plotting needs NumPy and Matplotlib. Pass `--plots` to generate the summary and the plots, or `--plots-only` to generate only the plots without touching the summary, such as for a tracked run whose plots are not on the `benchmarks` branch:

```sh
python -m pip install numpy matplotlib
python benchmarks/analysis/report.py benchmarks/reports/YYYY/MM/DD/HH-MM-SS --plots-only
```

Tracked runs produce `SUMMARY.bench.md` and `logs/*.bench.json`, with optional `plots/*.bench.png`. Untracked runs produce `SUMMARY.bench.local.md` and `logs/*.bench.local.json`, with optional `plots/*.bench.local.png`, in the same directory structure.
