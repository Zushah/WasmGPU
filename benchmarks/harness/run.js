/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { controllerMetadata, createBenchmarkPage, launchBenchmarkBrowser } from "./browser-launcher.js";
import { isReportsCheckout, readProvenance, registerRelease } from "./git.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const MACHINE_PATH = resolve(ROOT, "benchmarks/machine.local.json");
const REPORTS_DIR = resolve(ROOT, "benchmarks/reports");
const validSubsystems = new Set(["math", "objects", "compute", "scaling", "gltf", "interop", "render", "interact"]);
const args = process.argv.slice(2);
const unknown = args.filter((arg) => arg.startsWith("--") && arg !== "--full" && arg !== "--tracked" && arg !== "--plots" && arg !== "--allow-fallback" && arg !== "--linux-browser" && !arg.startsWith("--subsystem=") && !arg.startsWith("--windows-browser="));
if (unknown.length) throw new Error(`Unknown benchmark option: ${unknown[0]}. Supported options are --full, --tracked, --plots, --allow-fallback, --linux-browser, --windows-browser=<path>, and --subsystem=<name>.`);
const mode = args.includes("--full") ? "full" : "quick";
const tracked = args.includes("--tracked");
const plots = args.includes("--plots");
const allowFallback = args.includes("--allow-fallback");
const linuxBrowser = args.includes("--linux-browser");
const windowsBrowserArguments = args.filter((arg) => arg.startsWith("--windows-browser=")).map((arg) => arg.slice("--windows-browser=".length));
if (windowsBrowserArguments.length > 1) throw new Error("--windows-browser may be specified only once.");
const windowsBrowser = windowsBrowserArguments[0];
if (tracked && allowFallback) throw new Error("--tracked cannot be combined with --allow-fallback. Archival reports require a native hardware WebGPU adapter.");
const requested = args.filter((arg) => arg.startsWith("--subsystem=")).map((arg) => arg.slice(12));
if (requested.some((name) => !validSubsystems.has(name))) throw new Error(`Unknown benchmark subsystem: ${requested.find((name) => !validSubsystems.has(name))}`);
if (!existsSync(MACHINE_PATH)) throw new Error("Missing benchmarks/machine.local.json. Copy benchmarks/machine.example.json and fill in every field before benchmarking.");
const machine = JSON.parse(readFileSync(MACHINE_PATH, "utf8"));
for (const field of ["label", "hostOS", "environment", "cpu", "gpu", "ram", "storage"]) if (typeof machine[field] !== "string" || !machine[field].trim()) throw new Error(`benchmarks/machine.local.json is incomplete: '${field}' must be a non-empty string.`);
if (!existsSync(resolve(ROOT, "release/WasmGPU.js"))) throw new Error("Missing release/WasmGPU.js. Run 'npm run build' before benchmarking.");

const provenance = readProvenance(ROOT);
const warnings = [];
if (tracked) {
    if (!provenance) warnings.push("Git is unavailable, so this report will not record the measured commit.");
    if (provenance?.dirty) warnings.push(`The working tree has uncommitted changes outside ./release/ and ./wasm/, so this report does not exactly measure ${provenance.commit.slice(0, 7)}.`);
    if (provenance?.onOriginMain === false) warnings.push(`${provenance.commit.slice(0, 7)} is not on origin/main as of the last fetch, so the report's commit link will not resolve until it is pushed.`);
    if (!isReportsCheckout(REPORTS_DIR)) warnings.push("./benchmarks/reports/ is not the benchmarks branch checkout, so this report cannot be committed there. See benchmarks/README.md to set it up.");
}
const warn = () => { for (const warning of warnings) console.warn(`Warning: ${warning}`); };
warn();

const stamp = new Date();
const date = stamp.toLocaleDateString("en-CA");
const time = stamp.toLocaleTimeString("en-GB", { hour12: false }).replaceAll(":", "-");
const folder = `${date.replaceAll("-", "/")}/${time}`;
const runDir = resolve(REPORTS_DIR, folder);
const logsDir = resolve(runDir, "logs");
const artifactMarker = tracked ? ".bench" : ".bench.local";
const port = 4280 + Math.floor(Math.random() * 500);
const server = spawn(process.execPath, [resolve(ROOT, "scripts/serve-tests.js"), "--port", String(port)], { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] });
const serverReady = new Promise((resolveReady, reject) => {
    const timer = setTimeout(() => reject(new Error("Timed out starting benchmark server.")), 30_000);
    server.stdout.on("data", (chunk) => { if (String(chunk).includes("http://")) { clearTimeout(timer); resolveReady(); } });
    server.stderr.on("data", (chunk) => process.stderr.write(chunk));
    server.on("exit", (code) => reject(new Error(`Benchmark server exited early (${code}).`)));
});

let browserSession;
try {
    await serverReady;
    browserSession = await launchBenchmarkBrowser({ linuxBrowser, windowsBrowser });
    const page = await createBenchmarkPage(browserSession);
    const canUseColor = process.env.FORCE_COLOR !== "0" && (process.stdout.isTTY || !process.env.NO_COLOR), green = canUseColor ? "\x1b[32m" : "", reset = canUseColor ? "\x1b[0m" : "";
    await page.exposeFunction("__wasmgpuBenchmarkProgress", ({ index, subsystem, name, elapsedMilliseconds, devices, submissions }) => {
        console.log(`${green}[bench:${String(index).padStart(2, "0")}:${subsystem}/${name}] done in ${Math.round(elapsedMilliseconds)}ms, devices=${devices}, submissions=${submissions}${reset}`);
    });
    await page.goto(`http://127.0.0.1:${port}/benchmarks/harness/index.html`);
    const selected = requested.length ? requested : [...validSubsystems];
    const output = await page.evaluate(async ({ mode, selected, allowFallback }) => {
        const manifest = await import("/benchmarks/manifest.js");
        const harness = await import("/benchmarks/harness/browser.js");
        return harness.runBenchmarks({
            definitions: manifest.benchmarks.filter((item) => selected.includes(item.subsystem)),
            mode, allowFallback, onProgress: (progress) => globalThis.__wasmgpuBenchmarkProgress(progress)
        });
    }, { mode, selected, allowFallback });
    if (tracked && !output.runtime.adapter.isNativeAdapter) throw new Error("Tracked reports require a native hardware WebGPU adapter; the selected adapter is software/fallback.");
    mkdirSync(logsDir, { recursive: true });
    const manifest = {
        schemaVersion: 1,
        timestamp: stamp.toISOString(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        mode,
        subsystems: selected,
        tracked,
        git: provenance,
        machine,
        node: process.version,
        controller: controllerMetadata(),
        browser: { ...browserSession.metadata, version: browserSession.browser.version() },
        ...output.runtime
    };
    writeFileSync(resolve(logsDir, `run${artifactMarker}.json`), `${JSON.stringify(manifest)}\n`);
    for (const result of output.results) writeFileSync(resolve(logsDir, `${result.subsystem}-${result.name}${artifactMarker}.json`), `${JSON.stringify(result)}\n`);
    console.log(`WasmGPU ${mode} benchmarks (${output.results.length} benchmarks)`);
    for (const result of output.results) for (const benchmarkCase of result.cases) console.log(`${result.subsystem}/${result.name} n=${benchmarkCase.size}: ${benchmarkCase.statistics.median.toFixed(3)} ${result.unit}`);
    console.log(`Logs: ${logsDir}`);
    const analysis = spawn("python", [resolve(ROOT, "benchmarks/analysis/report.py"), runDir, ...(plots ? ["--plots"] : [])], { cwd: ROOT, stdio: "inherit" });
    const analysisCode = await new Promise((resolveCode) => analysis.on("exit", resolveCode));
    const analysisCommand = `python benchmarks/analysis/report.py benchmarks/reports/${folder}${plots ? " --plots" : ""}`;
    if (analysisCode !== 0) console.warn(plots ? `Benchmark JSON is complete, but Python summary/plot generation failed. The summary needs only Python, and plots also need NumPy and Matplotlib. Run 'python -m pip install numpy matplotlib' and run '${analysisCommand}'.` : `Benchmark JSON is complete, but Python summary generation failed. The summary needs only Python. Run '${analysisCommand}'.`);
    if (tracked && provenance?.release) {
        const { path, previous } = registerRelease(REPORTS_DIR, provenance.release, folder);
        console.log(`Registered ${provenance.release} as ${folder} in ${path}.`);
        if (previous) console.log(`Note: ${provenance.release} was registered as ${previous} before, and that entry was overwritten.`);
    }
    if (tracked) {
        warn();
        if (provenance) console.log(`Commit and push this report on the benchmarks branch:\n\ngit -C benchmarks/reports add -A\ngit log -1 --format=%B ${provenance.commit} | git -C benchmarks/reports commit -F -\ngit -C benchmarks/reports push origin benchmarks\n`);
    }
} finally { try { await browserSession?.close(); } finally { server.kill("SIGTERM"); } }
