/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BUILD_OUTPUTS = [":(exclude)release", ":(exclude)wasm"];

const git = (cwd, ...args) => {
    const result = spawnSync("git", ["-C", cwd, ...args], { encoding: "utf8", windowsHide: true });
    return result.error ? { status: null, stdout: "" } : { status: result.status, stdout: result.stdout.trim() };
};

const realpath = (path) => {
    try { return realpathSync(path); } catch { return null; }
};

export const readProvenance = (root) => {
    const topLevel = git(root, "rev-parse", "--show-toplevel");
    if (topLevel.status !== 0 || realpath(topLevel.stdout) !== realpath(root)) return null;
    const head = git(root, "rev-parse", "--verify", "--quiet", "HEAD^{commit}");
    const status = git(root, "status", "--porcelain", "--", ".", ...BUILD_OUTPUTS);
    if (head.status !== 0 || status.status !== 0) return null;
    const commit = head.stdout;
    const hasOriginMain = git(root, "rev-parse", "--verify", "--quiet", "refs/remotes/origin/main").status === 0;
    const ancestor = hasOriginMain ? git(root, "merge-base", "--is-ancestor", commit, "refs/remotes/origin/main").status : null;
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
    const version = `v${pkg.version}`;
    const subject = git(root, "log", "-1", "--format=%s", commit).stdout;
    const tagged = git(root, "rev-parse", "--verify", "--quiet", `refs/tags/${version}^{commit}`).stdout === commit;
    const url = typeof pkg.repository === "string" ? pkg.repository : pkg.repository?.url;
    return {
        commit,
        dirty: status.stdout !== "",
        onOriginMain: ancestor === 0 ? true : ancestor === 1 ? false : null,
        release: subject === `chore(release): ${version}` || tagged ? version : null,
        repository: url ? url.replace(/^git\+/, "").replace(/\.git$/, "") : null
    };
};

export const isReportsCheckout = (reportsDir) => {
    if (!existsSync(reportsDir)) return false;
    const topLevel = git(reportsDir, "rev-parse", "--show-toplevel");
    const branch = git(reportsDir, "symbolic-ref", "--quiet", "--short", "HEAD");
    return topLevel.status === 0 && realpath(topLevel.stdout) === realpath(reportsDir) && branch.status === 0 && branch.stdout === "benchmarks";
};

export const registerRelease = (reportsDir, version, folder) => {
    const path = resolve(reportsDir, "releases.json");
    const releases = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {};
    const previous = Object.hasOwn(releases, version) ? releases[version] : null;
    releases[version] = folder;
    writeFileSync(path, `${JSON.stringify(releases, null, 4)}\n`);
    return { path, previous };
};
