# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

import argparse
import json
import math
import random
import zlib
from pathlib import Path

from report import load_run as load_report

LOWER_IS_BETTER = {"latency", "frame", "e2e"}
RESAMPLES = 2000
SEED = 20261217
# Share of cases that same-code comparisons of full runs marked faster or slower by chance.
CHANCE_RATES = (0.01, 0.02)

def percentile(sorted_values, p):
    if len(sorted_values) == 1:
        return sorted_values[0]
    index = (len(sorted_values) - 1) * p
    lower, upper = math.floor(index), math.ceil(index)
    return sorted_values[lower] + (sorted_values[upper] - sorted_values[lower]) * (index - lower)

def median(values):
    return percentile(sorted(values), 0.5)

def relative_iqr(values):
    ordered = sorted(values)
    middle = percentile(ordered, 0.5)
    return (percentile(ordered, 0.75) - percentile(ordered, 0.25)) / middle if middle else float("nan")

def cv(values):
    if len(values) < 2:
        return float("nan")
    mean = sum(values) / len(values)
    variance = sum((value - mean) ** 2 for value in values) / (len(values) - 1)
    return math.sqrt(variance) / mean if mean else float("nan")

def split_rounds(samples, rounds):
    if not rounds:
        return [list(samples)]
    split, at = [], 0
    for entry in rounds:
        split.append(list(samples[at:at + entry["samples"]]))
        at += entry["samples"]
    if at != len(samples):
        raise ValueError(f"round sample counts ({at}) do not cover the pooled samples ({len(samples)})")
    return split

def load_run(path):
    try:
        manifest, results, _ = load_report(path.resolve())
    except (OSError, ValueError) as error:
        raise SystemExit(f"{path}: {error}")
    cases = {}
    for result in results:
        benchmark = f"{result['subsystem']}/{result['name']}"
        if "type" not in result:
            raise SystemExit(f"{path}: {benchmark} has no benchmark type.")
        for case in result["cases"]:
            rounds = case.get("rounds")
            gpu = None
            if case.get("gpuPrimarySamples") is not None:
                gpu = [[value for value in samples if value is not None] for samples in split_rounds(case["gpuPrimarySamples"], rounds)]
                if not any(gpu):
                    gpu = None
            cases[(benchmark, case["size"])] = {
                "benchmark": benchmark, "size": case["size"], "type": result["type"], "unit": result["unit"],
                "wall": split_rounds(case["primarySamples"], rounds), "gpu": gpu, "noise": case.get("noise")
            }
    return {"path": path, "schema": manifest.get("schemaVersion", 1), "cases": cases}

def selected(key, names):
    return not names or any(key[0] == name or key[0].split("/", 1)[1] == name for name in names)

def format_percent(value):
    return "—" if value is None or (isinstance(value, float) and math.isnan(value)) else f"{100 * value:.2f}%"

def format_number(value, spec=".3g"):
    return "—" if value is None or (isinstance(value, float) and (math.isnan(value) or math.isinf(value))) else format(value, spec)

def noise_metrics(runs, metric, names):
    rows = []
    for key in sorted(set.intersection(*(set(run["cases"]) for run in runs))):
        if not selected(key, names):
            continue
        per_run = [run["cases"][key] for run in runs]
        if not all(case[metric] for case in per_run):
            continue
        samples = [[value for samples in case[metric] for value in samples] for case in per_run]
        if any(not values for values in samples):
            continue
        medians = [median(values) for values in samples]
        iqr = sum(relative_iqr(values) for values in samples) / len(samples)
        count = sum(len(values) for values in samples) / len(samples)
        between = cv(medians)
        predicted = 0.93 * iqr / math.sqrt(count)
        spreads = [case["noise"]["roundSpread"] for case in per_run if case.get("noise") and case["noise"].get("roundSpread") is not None]
        rows.append({
            "benchmark": key[0], "size": key[1], "type": per_run[0]["type"], "unit": per_run[0]["unit"],
            "medians": medians, "median": median(medians), "betweenCV": between, "withinIQR": iqr, "n": count,
            "R": between / predicted if predicted > 0 else None, "roundSpread": sum(spreads) / len(spreads) if spreads else None
        })
    return rows

def print_noise(runs, rows, metric, show_all):
    print(f"Runs ({len(runs)}): " + ", ".join(f"{run['path'].name} (schema {run['schema']})" for run in runs))
    print(f"Metric: {metric}. Cases: {len(rows)}")
    print()
    print("| Type | Cases | Between-run CV (median) | Within-run IQR/median (median) | R (median) | R > 3 | Mean roundSpread |")
    print("|---|---:|---:|---:|---:|---:|---:|")
    for kind in sorted({row["type"] for row in rows}):
        subset = [row for row in rows if row["type"] == kind]
        ratios = [row["R"] for row in subset if row["R"] is not None]
        spreads = [row["roundSpread"] for row in subset if row["roundSpread"] is not None]
        spread = format_percent(sum(spreads) / len(spreads)) if spreads else "—"
        print(f"| {kind} | {len(subset)} | {format_percent(median([row['betweenCV'] for row in subset]))} | {format_percent(median([row['withinIQR'] for row in subset]))} | {format_number(median(ratios) if ratios else None, '.2f')} | {sum(1 for ratio in ratios if ratio > 3)} | {spread} |")
    print()
    print(f"{'All cases' if show_all else '25 noisiest cases by between-run CV'}:")
    print()
    print("| Case | Size | Median | Between-run CV | Within IQR/median | R | Round spread |")
    print("|---|---:|---:|---:|---:|---:|---:|")
    ordered = sorted(rows, key=lambda row: -row["betweenCV"])
    for row in ordered if show_all else ordered[:25]:
        print(f"| {row['benchmark']} | {row['size']:,} | {row['median']:.4g} {row['unit']} | {format_percent(row['betweenCV'])} | {format_percent(row['withinIQR'])} | {format_number(row['R'], '.2f')} | {format_percent(row['roundSpread'])} |")

def pooled_median_resample(rng, rounds):
    pooled = []
    for samples in rng.choices(rounds, k=len(rounds)):
        pooled.extend(rng.choices(samples, k=len(samples)))
    pooled.sort()
    return percentile(pooled, 0.5)

def correction(rounds):
    return math.sqrt(rounds / (rounds - 1)) if rounds > 1 else 1.0

def compare(group_a, group_b, metric, names):
    rows = []
    for key in sorted(set.intersection(*(set(run["cases"]) for run in group_a + group_b))):
        if not selected(key, names):
            continue
        cases_a = [run["cases"][key] for run in group_a]
        cases_b = [run["cases"][key] for run in group_b]
        if any(not case[metric] for case in cases_a + cases_b):
            continue
        rounds_a = [samples for case in cases_a for samples in case[metric] if samples]
        rounds_b = [samples for case in cases_b for samples in case[metric] if samples]
        if not rounds_a or not rounds_b:
            continue
        median_a = median([value for samples in rounds_a for value in samples])
        median_b = median([value for samples in rounds_b for value in samples])
        orient = (lambda a, b: a / b) if cases_a[0]["type"] in LOWER_IS_BETTER else (lambda a, b: b / a)
        rng = random.Random(SEED ^ zlib.crc32(f"{key[0]}:{key[1]}:{metric}".encode()))
        # Resampling n rounds with replacement underestimates the between-round variance by (n - 1) / n, so each side's resampled log median is spread around its observed log median by sqrt(n / (n - 1)), with no correction for n = 1.
        log_a, log_b = math.log(median_a), math.log(median_b)
        scale_a, scale_b = correction(len(rounds_a)), correction(len(rounds_b))
        ratios = []
        for _ in range(RESAMPLES):
            resampled_a = math.exp(log_a + scale_a * (math.log(pooled_median_resample(rng, rounds_a)) - log_a))
            resampled_b = math.exp(log_b + scale_b * (math.log(pooled_median_resample(rng, rounds_b)) - log_b))
            ratios.append(orient(resampled_a, resampled_b))
        ratios.sort()
        low, high = percentile(ratios, 0.025), percentile(ratios, 0.975)
        rows.append({
            "benchmark": key[0], "size": key[1], "type": cases_a[0]["type"], "unit": cases_a[0]["unit"],
            "medianA": median_a, "medianB": median_b, "ratio": orient(median_a, median_b), "low": low, "high": high,
            "verdict": "faster" if low > 1 else "slower" if high < 1 else "no clear change", "roundsA": len(rounds_a), "roundsB": len(rounds_b)
        })
    return rows

def print_comparison(group_a, group_b, rows, metric):
    print(f"A ({len(group_a)} runs): " + ", ".join(run["path"].name for run in group_a))
    print(f"B ({len(group_b)} runs): " + ", ".join(run["path"].name for run in group_b))
    print(f"Metric: {metric}. Ratio > 1 means B is better. 95% interval: hierarchical bootstrap over rounds, then samples within rounds, with each side's spread scaled by sqrt(n / (n - 1)) for its n rounds; {RESAMPLES} resamples, seed {SEED}.")
    print()
    print("| Case | Size | A median | B median | Ratio | 95% interval | Verdict |")
    print("|---|---:|---:|---:|---:|---|---|")
    for row in sorted(rows, key=lambda row: row["ratio"]):
        print(f"| {row['benchmark']} | {row['size']:,} | {row['medianA']:.4g} {row['unit']} | {row['medianB']:.4g} | {row['ratio']:.4f} | [{row['low']:.4f}, {row['high']:.4f}] | {row['verdict']} |")
    print()
    counts = {verdict: sum(1 for row in rows if row["verdict"] == verdict) for verdict in ("faster", "slower", "no clear change")}
    total = len(rows)
    changed = counts["faster"] + counts["slower"]
    print(f"Cases: {total}. faster: {counts['faster']}, slower: {counts['slower']}, no clear change: {counts['no clear change']}. faster + slower: {changed} ({100 * changed / total if total else 0:.1f}%).")
    by_type = {}
    for row in rows:
        by_type.setdefault(row["type"], []).append(row)
    for kind, subset in sorted(by_type.items()):
        changed = sum(1 for row in subset if row["verdict"] != "no clear change")
        print(f"  {kind}: {len(subset)} cases, faster + slower: {changed} ({100 * changed / len(subset):.1f}%)")
    low, high = (round(total * rate) for rate in CHANCE_RATES)
    rates = f"{100 * CHANCE_RATES[0]:g}–{100 * CHANCE_RATES[1]:g}%"
    if high:
        print(f"By chance alone, expect about {low}–{high} of these {total} cases to be marked faster or slower (same-code comparisons gave {rates}), so repeat runs before trusting an isolated verdict.")
    else:
        print(f"By chance alone, fewer than one of these {total} cases is expected to be marked faster or slower (same-code comparisons gave {rates}).")

def main():
    parser = argparse.ArgumentParser(
        usage="python benchmarks/analysis/compare.py <A runs...> --vs <B runs...> [--metric wall|gpu] [--benchmark <name>]...\n       python benchmarks/analysis/compare.py --noise <runs...> [--metric wall|gpu] [--benchmark <name>]... [--all]",
        description="Compare two groups of benchmark runs with bootstrap confidence intervals, or measure how consistent several runs are."
    )
    parser.add_argument("runs", nargs="+", metavar="<run>", type=Path, help="report folders such as benchmarks/reports/YYYY/MM/DD/HH-MM-SS; group A in an A/B comparison")
    parser.add_argument("--vs", nargs="+", metavar="<run>", type=Path, help="compare the runs before --vs (A) with the runs after it (B)")
    parser.add_argument("--noise", action="store_true", help="measure how consistent the runs are instead of comparing groups")
    parser.add_argument("--metric", choices=["wall", "gpu"], default="wall", help="wall-clock samples (default) or GPU-timed samples, which skips cases without them")
    parser.add_argument("--benchmark", action="append", default=[], metavar="<name>", help="only this benchmark, by name or subsystem/name; repeatable")
    parser.add_argument("--all", action="store_true", help="with --noise, list every case instead of the 25 noisiest")
    parser.add_argument("--json", metavar="<path>", type=Path, help="also write the per-case rows as JSON")
    args = parser.parse_args()
    if args.noise == (args.vs is not None):
        parser.error("choose one mode: <A runs...> --vs <B runs...> for an A/B comparison, or --noise <runs...> for the consistency check")
    if args.all and not args.noise:
        parser.error("--all applies only to --noise")
    if args.noise:
        if len(args.runs) < 2:
            parser.error("--noise needs at least two runs")
        runs = [load_run(path) for path in args.runs]
        rows = noise_metrics(runs, args.metric, args.benchmark)
        print_noise(runs, rows, args.metric, args.all)
    else:
        group_a, group_b = [load_run(path) for path in args.runs], [load_run(path) for path in args.vs]
        rows = compare(group_a, group_b, args.metric, args.benchmark)
        print_comparison(group_a, group_b, rows, args.metric)
    if args.json:
        args.json.write_text(json.dumps(rows, indent=1))

if __name__ == "__main__":
    main()
