#!/usr/bin/env node
/* Prints each checkout under an organization's folder, synced or left with the reason. A checkout on `main` and
 * clean is fetched with `--prune` and fast-forwarded to `origin/main`; no other is touched. */
import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const orgs = process.argv.slice(2);
if (!orgs.length) {
  console.error("usage: wt-sync.mts ORG_FOLDER...   (each holds the organization's checkouts and its worktrees folder)");
  process.exit(2);
}

const git = (cwd: string, ...args: string[]) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const isDir = (p: string) => { try { return statSync(p).isDirectory(); } catch { return false; } };

for (const org of orgs.map((o) => resolve(o))) {
  for (const name of readdirSync(org).sort()) {
    const at = join(org, name);
    if (name === "worktrees" || !isDir(join(at, ".git"))) continue;
    try {
      const branch = git(at, "branch", "--show-current");
      if (branch !== "main") { console.log(`${at}\tleft\ton ${branch || "a detached HEAD"}, not main`); continue; }
      if (git(at, "status", "--porcelain")) { console.log(`${at}\tleft\tuncommitted changes`); continue; }
      git(at, "fetch", "--prune", "origin");
      const before = git(at, "rev-parse", "HEAD");
      git(at, "merge", "--ff-only", "origin/main");
      console.log(`${at}\t${git(at, "rev-parse", "HEAD") === before ? "current" : "synced"}\t`);
    } catch (e) {
      console.log(`${at}\tleft\t${((e as { stderr?: string }).stderr || (e as Error).message).trim().split("\n")[0]}`);
    }
  }
}
