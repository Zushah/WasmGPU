# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

import argparse
import json
import os
from pathlib import Path

QUALITY_IQR = 0.10
QUALITY_ROUND_SPREAD = 0.10
QUALITY_DRIFT = 0.10
QUALITY_OUTLIERS = 0.10

def load_run(run_dir):
    logs_dir = run_dir / "logs"
    manifests = [
        path for path in [
            logs_dir / "run.bench.json",
            logs_dir / "run.bench.local.json",
            run_dir / "run.json",
            run_dir / "run.local.json",
        ] if path.exists()
    ]
    if len(manifests) != 1:
        raise ValueError("Expected exactly one tracked or local benchmark run manifest.")
    manifest = json.loads(manifests[0].read_text())
    local = manifests[0].name.endswith(".local.json")
    modern = manifests[0].parent == logs_dir
    suffix = (".bench.local.json" if local else ".bench.json") if modern else (".local.json" if local else ".json")
    results_dir = logs_dir if modern else run_dir
    results = []
    for path in sorted(results_dir.glob(f"*{suffix}")):
        if path == manifests[0]:
            continue
        result = json.loads(path.read_text())
        if not {"name", "subsystem", "unit", "cases"} <= result.keys():
            raise ValueError(f"Malformed benchmark result: {path.name}")
        results.append(result)
    return manifest, results, local

def percentile(values, p):
    ordered = sorted(values)
    if len(ordered) == 1:
        return ordered[0]
    index = (len(ordered) - 1) * p
    lower = int(index)
    upper = min(lower + 1, len(ordered) - 1)
    return ordered[lower] + (ordered[upper] - ordered[lower]) * (index - lower)

def plural(count, noun):
    return f"{count} {noun}{'' if count == 1 else 's'}"

def environment_details(manifest):
    lines = []
    timing = manifest.get("timing")
    if timing:
        lines.append(f"- Cross-origin isolated: {timing.get('crossOriginIsolated')}")
        lines.append(f"- Clock resolution: {timing['clockResolutionMilliseconds'] * 1000:.3g} µs")
    sampling = manifest.get("sampling")
    if sampling:
        lines.append(f"- Sampling: {plural(sampling['rounds'], 'round')} × {plural(sampling['samplesPerRound'], 'sample')}, warm-up ≥ {sampling['warmupMinimumMilliseconds']:g} ms, batches ≥ {sampling['minimumMeasurementMilliseconds']:g} ms")
        lines.append(f"- Frame timing: {sampling['frameTiming']}")
    gpu_timing = manifest.get("gpuTiming")
    if gpu_timing:
        resolution = gpu_timing.get("inferredResolutionMilliseconds")
        lines.append(f"- GPU timing: {('timestamp queries, ' + (f'{resolution:g} ms resolution' if resolution else 'finer than 0.1 ms')) if gpu_timing.get('available') else 'unavailable'}")
    probes = manifest.get("completionProbe")
    if probes and all("samples" in probe[phase] for probe in probes for phase in ("start", "end")):
        samples = [sample for probe in probes for phase in ("start", "end") for sample in probe[phase]["samples"]]
        over = sum(1 for sample in samples if sample > 1) / len(samples)
        lines.append(f"- GPU completion probe: median {percentile(samples, 0.5):.2f} ms, p95 {percentile(samples, 0.95):.2f} ms, {100 * over:.0f}% over 1 ms")
    if manifest.get("durationSeconds") is not None:
        lines.append(f"- Duration: {manifest['durationSeconds'] / 60:.1f} min")
    return lines

def quality_lines(results):
    cases = [(result, case) for result in results for case in result["cases"] if case.get("noise")]
    if not cases:
        return []
    lines = ["", "## Measurement quality", "", f"Cases are listed when the interquartile range exceeds {100 * QUALITY_IQR:g}% of the median, the spread of round medians exceeds {100 * QUALITY_ROUND_SPREAD:g}%, the drift within a round exceeds {100 * QUALITY_DRIFT:g}%, or more than {100 * QUALITY_OUTLIERS:g}% of the samples are outliers.", ""]
    flagged = 0
    for result, case in cases:
        noise = case["noise"]
        if noise["relativeIQR"] > QUALITY_IQR or noise["roundSpread"] > QUALITY_ROUND_SPREAD or noise["maximumDrift"] > QUALITY_DRIFT or len(noise["outliers"]) > QUALITY_OUTLIERS * case["statistics"]["count"]:
            flagged += 1
            lines.append(f"- {result['subsystem']}/{result['name']} ({case['size']:,}): IQR {100 * noise['relativeIQR']:.1f}%, round spread {100 * noise['roundSpread']:.1f}%, drift {100 * noise['maximumDrift']:.1f}%, {plural(len(noise['outliers']), 'outlier')}")
    if not flagged:
        lines.append("- No case was flagged.")
    return lines

def gpu_timing_lines(results):
    cases = [(result, case) for result in results for case in result["cases"] if case.get("gpuStatistics")]
    if not cases:
        return []
    lines = ["", "## GPU timing", "", "| Benchmark | Size | Wall median | GPU median | GPU ÷ wall | GPU IQR |", "|---|---:|---:|---:|---:|---:|"]
    for result, case in cases:
        wall, gpu = case["statistics"]["median"], case["gpuStatistics"]["median"]
        lines.append(f"| {result['subsystem']}/{result['name']} | {case['size']:,} | {wall:.4g} {result['unit']} | {gpu:.4g} {result['unit']} | {gpu / wall:.3g} | {100 * case['noise']['gpuRelativeIQR']:.1f}% |")
    return lines

def operation_lines(results):
    cases = [(result, case) for result in results for case in result["cases"] if case.get("operationStatistics")]
    if not cases:
        return []
    lines = ["", "## Operation detail", "", "| Benchmark | Size | Operation median | Operation p95 | Submit median | Submit p95 |", "|---|---:|---:|---:|---:|---:|"]
    for result, case in cases:
        operation, submit = case["operationStatistics"], case.get("submitStatistics")
        submitted = f"{submit['median']:.4g} ms | {submit['p95']:.4g} ms" if submit else "— | —"
        lines.append(f"| {result['subsystem']}/{result['name']} | {case['size']:,} | {operation['median']:.4g} ms | {operation['p95']:.4g} ms | {submitted} |")
    return lines

def write_summary(run_dir, manifest, results, artifact_marker):
    adapter = manifest["adapter"]
    adapter_label = adapter.get("description") or adapter.get("device") or " / ".join(filter(None, [adapter.get("vendor"), adapter.get("architecture")])) or "unreported"
    machine = manifest["machine"]
    controller = manifest.get("controller", {"environment": "unknown", "platform": manifest.get("platform", "unknown"), "distro": None, "kernel": "unknown"})
    controller_label = " / ".join(filter(None, [controller.get("environment"), controller.get("platform"), controller.get("distro")]))
    browser = manifest["browser"]
    git = manifest.get("git")
    commit = []
    if git:
        label = f"`{git['commit'][:7]}`"
        if git.get("repository"):
            label = f"[{label}]({git['repository']}/commit/{git['commit']})"
        commit = [f"- Commit: {label}{', with uncommitted changes' if git.get('dirty') else ''}"]
    lines = [
        "# WasmGPU benchmark report",
        "",
        "## Environment",
        "",
        f"- Timestamp: {manifest['timestamp']}",
        *commit,
        f"- Machine: {machine['label']}",
        f"- Host OS: {machine['hostOS']}",
        f"- Environment: {machine['environment']}",
        f"- CPU: {machine['cpu']}",
        f"- GPU: {machine['gpu']}",
        f"- RAM: {machine['ram']}",
        f"- Storage: {machine['storage']}",
        f"- Controller: {controller_label}",
        f"- Controller kernel: {controller.get('kernel')}",
        f"- Node: {manifest['node']}",
        f"- Browser: {browser['name']} {browser['version']} on {browser.get('hostPlatform', 'unknown')} via {browser.get('connection', 'unknown')}",
        f"- WebGPU adapter: {adapter_label}",
        f"- Native adapter: {adapter.get('isNativeAdapter')}",
        f"- Fallback adapter: {adapter.get('isFallbackAdapter')}",
        f"- Mode: {manifest['mode']}",
        *environment_details(manifest),
        "",
        "## Results",
        "",
        "| Benchmark | Size | Median | Mean | p95 |", "|---|---:|---:|---:|---:|"
    ]
    for result in results:
        for case in result["cases"]:
            stats = case["statistics"]
            lines.append(f"| {result['subsystem']}/{result['name']} | {case['size']:,} | {stats['median']:.4g} {result['unit']} | {stats['mean']:.4g} | {stats['p95']:.4g} |")
    lines += quality_lines(results) + gpu_timing_lines(results) + operation_lines(results)
    summary = run_dir / f"SUMMARY{artifact_marker}.md"
    summary.write_text("\n".join(lines) + "\n")
    print(f"Summary: {summary}")

def write_plots(run_dir, results, artifact_marker):
    os.environ.setdefault("MPLCONFIGDIR", "/tmp/wasmgpu-matplotlib")
    try:
        import matplotlib.pyplot as plt
        import numpy as np
    except ImportError as error:
        raise SystemExit(f"Analysis dependencies are unavailable ({error}). Install with: python -m pip install numpy matplotlib")
    plottable = [result for result in results if len(result["cases"]) > 1]
    if not plottable:
        return
    plots = run_dir / "plots"
    plots.mkdir(exist_ok=True)
    for result in plottable:
        x = [case["size"] for case in result["cases"]]
        y = [case["statistics"]["median"] for case in result["cases"]]
        figure, axis = plt.subplots(figsize=(7, 4))
        axis.plot(np.asarray(x), np.asarray(y), marker="o")
        axis.set_xscale("log")
        axis.set_xlabel("Workload size")
        axis.set_ylabel(f"Median ({result['unit']})")
        axis.set_title(result["name"])
        axis.grid(True, alpha=0.25)
        figure.tight_layout()
        figure.savefig(plots / f"{result['subsystem']}-{result['name']}{artifact_marker}.png", dpi=140)
        plt.close(figure)
    print(f"Plots: {plots}")

def generate(run_dir, summary=True, plots=False):
    manifest, results, local = load_run(run_dir)
    artifact_marker = ".bench.local" if local else ".bench"
    if summary:
        write_summary(run_dir, manifest, results, artifact_marker)
    if plots:
        write_plots(run_dir, results, artifact_marker)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(usage="python benchmarks/analysis/report.py <run-directory> [--plots | --plots-only]", description="Summarize a benchmark run from its JSON logs, and optionally plot it.")
    parser.add_argument("run_directory", metavar="<run-directory>", type=Path)
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--plots", action="store_true", help="write the summary and the plots")
    selection.add_argument("--plots-only", action="store_true", help="write only the plots")
    args = parser.parse_args()
    generate(args.run_directory.resolve(), summary=not args.plots_only, plots=args.plots or args.plots_only)
