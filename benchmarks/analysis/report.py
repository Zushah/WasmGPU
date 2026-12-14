# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

import argparse
import json
import os
from pathlib import Path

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
        "",
        "## Results",
        "",
        "| Benchmark | Size | Median | Mean | p95 |", "|---|---:|---:|---:|---:|"
    ]
    for result in results:
        for case in result["cases"]:
            stats = case["statistics"]
            lines.append(f"| {result['subsystem']}/{result['name']} | {case['size']:,} | {stats['median']:.4g} {result['unit']} | {stats['mean']:.4g} | {stats['p95']:.4g} |")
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
