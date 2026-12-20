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

The benchmark server makes every page cross-origin isolated, which gives `performance.now()` a fine resolution instead of the coarse one that ordinary pages get. Runs refuse to start when the page is not isolated or when the measured clock resolution is too coarse, and every manifest records the measured resolution. Both launch paths pass the same flags that keep the browser from throttling background timers, occluded windows, background renderers, and IPC, and manifests record the arguments that the harness passed to the browser.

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

`npm run bench` uses the quick workloads and measures the suite in one round. Use `npm run bench -- --full` for larger workloads, more samples, and several rounds, each of which runs the whole selection again in a fresh page. Subsystem commands include `npm run bench:render`, `npm run bench:compute`, `npm run bench:math`, `npm run bench:objects`, `npm run bench:scaling`, `npm run bench:gltf`, `npm run bench:interop`, and `npm run bench:interact`, and each one also accepts `--full`.

Pass `--benchmark=<name>` once or more to run only the named benchmarks, such as when comparing two versions of one kernel. Names are matched within the selected subsystems, or within all of them when none is selected, and an unknown name fails with the list of valid names:

```sh
npm run bench -- --full --benchmark=kernels-matmul-f32-throughput
```

Benchmarks are located in `./benchmarks/<subsystem>/<owner>-<operation>-<type>.bench.js`. Each file contains its own setup, quick/full sizes, timed operation, metric, and cleanup. The manifest only registers those definitions; shared harness modules contain generic execution, statistics, and deterministic data helpers.

## Reports

Runs are located in `./benchmarks/reports/YYYY/MM/DD/HH-MM-SS/`. JSON logs, including the environment manifest and one file per benchmark, are stored under `logs/`, and the Markdown summary is at the root. Tracked artifacts use `.bench` before their file extension, while ordinary untracked artifacts use `.bench.local` and are ignored by Git. For example, a local report contains `logs/*.bench.local.json` and `SUMMARY.bench.local.md`. Running with `--tracked` produces the corresponding `.bench` filenames without `.local`, and only `logs/*.bench.json` and `SUMMARY.bench.md` are committed. Note that `--tracked` cannot be combined with `--allow-fallback`.

PNG charts are optional. Running with `--plots` also generates them under `plots/`, which is always local and ignored by Git, even for tracked runs, because the charts can be regenerated from the JSON logs at any time:

```sh
npm run bench -- --plots
```

Every case first warms up for both a minimum number of operations and a minimum time, then calibrates once how many operations make one sample last a meaningful minimum interval, and then measures a fixed number of samples of that many operations. Every benchmark type is batched this way, and a definition whose operation must not repeat within a sample sets `maximumRepetitions: 1`. Throughput samples are the definition's operations per second, while latency, frame, and end-to-end samples are the mean time per operation within their batch. Those three types also time each operation individually, along with the time from its start to its last queue submission, which for operations with several stages includes their intermediate waits. Frame definitions render in `run` and wait for the GPU in a separate `complete` hook. The harness submits each sample's frames back to back and waits for the GPU once at the end of the sample, so frame results are sustained frame times rather than single-frame latencies and are not dominated by the browser's delay in reporting that the GPU finished, while their per-operation times measure each frame's CPU time. Warm-up still waits for the GPU after every frame. Every sample is kept. Full runs repeat the whole selection in several rounds, each in a fresh page with its own setup and warm-up, and pool the samples of all rounds in round order, so that effects that last for a whole page are averaged instead of being mistaken for precision.

Benchmarks that wait for the harness's own WebGPU queue are also timed on the GPU itself: each sample's batch is enclosed by timestamp queries, so the GPU-timed result excludes the browser's delay in reporting that the GPU finished. Wall-clock time remains the primary result. At the start and at the end of each round, a completion probe repeatedly times one tiny submission until the browser reports it finished, which shows how large that reporting delay is on the machine.

Each result preserves raw samples plus count, median, mean, p25, p75, p95, standard deviation, minimum, and maximum, along with each round's median, GPU-timed median, sample count, repetitions, and warm-up, the GPU-timed samples and statistics where available, per-operation and time-to-last-submit statistics for latency, frame, and end-to-end benchmarks, and noise metrics: the relative interquartile range, outlier indices, the largest drift within a round, and the spread of round medians. The run manifest also records the clock resolution, the sampling settings and frame timing, whether GPU timing was available and its inferred timestamp resolution, the completion probes, the launch arguments, and the run's duration. Summaries add these settings to the environment list, a `Measurement quality` section listing cases with a wide interquartile range, a large spread or drift, or many outliers, a `GPU timing` table that compares wall-clock and GPU-timed medians, and an `Operation detail` table for latency, frame, and end-to-end benchmarks. Prefer the median for comparisons, inspect scaling across sizes, and remember that browser, backend, drivers, thermals, and machine load affect results.

Note that `--allow-fallback` exists only to diagnose the harness on machines without native WebGPU. The local run manifest records the override, as software-adapter results are not comparable performance baselines and cannot be tracked by the benchmark command. Reports also distinguish the controller environment from the browser host and record whether Playwright launched locally or attached over CDP.

## Tracked reports

Reports are never committed on `main`, which ignores `./benchmarks/reports/` entirely. Tracked reports are committed on the `benchmarks` branch instead, which is checked out at `./benchmarks/reports/` as a Git worktree inside the `main` working tree. Its root holds the report folders, a short `README.md`, a `.gitignore` that keeps local artifacts and plots out of it, and `releases.json`. Set up the checkout once, after moving any existing `./benchmarks/reports/` folder elsewhere:

```sh
git fetch origin benchmarks
git worktree add benchmarks/reports benchmarks
```

Untracked runs work with or without the checkout, so contributors do not need it.

A tracked report measures a commit that is already on `main`, so commit and push the code first. Tracked runs have the same cross-origin isolation requirement as every other run. Then run:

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

## Comparing runs

`./benchmarks/analysis/compare.py` compares two groups of runs and needs only Python. It reads report folders with the same loader as the summary, so it accepts tracked, local, and older report layouts. To check whether a change made a kernel faster, run its benchmark two or three times before the change and the same number of times after it, and then compare the two groups of report folders. GPU-timed samples are steadier for kernels than wall-clock time:

```sh
npm run build
npm run bench -- --full --benchmark=kernels-matmul-f32-throughput
npm run bench -- --full --benchmark=kernels-matmul-f32-throughput
# Change the kernel, rebuild, and run the benchmark the same number of times.
python benchmarks/analysis/compare.py <before runs...> --vs <after runs...> --metric gpu --benchmark kernels-matmul-f32-throughput
npm run restore
```

For every case in both groups, the comparison prints the ratio of the two medians, oriented so that a ratio above 1 always means that the second group is better, which is a higher throughput or a lower time for latency, frame, and end-to-end benchmarks. Its 95% confidence interval comes from a bootstrap that resamples rounds and then the samples within each resampled round, widened for the few rounds that each side has. The verdict is `faster` when the whole interval is above 1, `slower` when it is wholly below 1, and `no clear change` otherwise, so only `faster` and `slower` are evidence of a change. Comparisons of the same code still mark about 1–2% of cases as faster or slower by chance, which matters for whole-suite comparisons, so the output states how many such verdicts to expect, and an isolated verdict among hundreds of cases deserves repeat runs before it is trusted.

Pass `--noise` to measure instead how consistent several runs of the same code are. For each case, it reports the between-run coefficient of variation of the medians, the within-run relative interquartile range, and R, the between-run variation divided by what the within-run spread predicts for a median of that many samples. An R near 1 means that runs differ only as much as their own samples predict, so more samples narrow the result, whereas an R well above 1 means that effects lasting a whole run dominate, which only more independent runs can average out:

```sh
python benchmarks/analysis/compare.py --noise <runs...>
```
