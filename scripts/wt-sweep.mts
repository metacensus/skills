#!/usr/bin/env node
/* Prints each worktree under an organization's `worktrees` folder, removable or left with the reason; `--apply`
 * removes the removable ones and their branches. A tree is removable only when it is clean with nothing unpushed,
 * its branch's PR is merged or closed, no process has a working directory in it, nothing in it changed in the last
 * 6 hours, and no Desktop instance tracks it. */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, realpathSync, rmdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

const argv = process.argv.slice(2);
const apply = argv.includes("--apply");
const [rootArg, ...extra] = argv.filter((a) => a !== "--apply");
if (!rootArg || extra.length) {
  console.error("usage: wt-sweep.mts ROOT [--apply]   (ROOT is the organization's worktrees folder)");
  process.exit(2);
}
const root = realpathSync(resolve(rootArg));

const run = (cwd: string, cmd: string, args: string[]) => execFileSync(cmd, args, { cwd, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] }).trim();
const git = (cwd: string, ...args: string[]) => run(cwd, "git", args);
const said = (e: unknown) => ((e as { stderr?: string }).stderr || (e as Error).message).trim().split("\n")[0];
const real = (p: string) => { try { return realpathSync(p); } catch { return p; } };

// A tree is a folder holding a `.git` file; a folder holding a `.git` folder is a clone, left alone.
const find = (dir: string, out: string[] = []) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const at = join(dir, e.name);
    if (!e.isDirectory() || e.name === ".git") continue;
    if (existsSync(join(at, ".git"))) out.push(at);
    else find(at, out);
  }
  return out;
};

// Where Desktop instances track their trees; absent where Desktop is not installed.
const support = join(homedir(), "Library/Application Support");
const tracked = new Set<string>();
if (existsSync(support))
  for (const d of readdirSync(support).filter((n) => n.startsWith("Claude"))) {
    try {
      const file = JSON.parse(readFileSync(join(support, d, "git-worktrees.json"), "utf8"));
      for (const w of Object.values<{ path?: string }>(file.worktrees ?? {})) if (w.path) tracked.add(real(w.path));
    } catch (e) {
      if ((e as { code?: string }).code !== "ENOENT") { console.error(`${d}/git-worktrees.json unreadable: nothing is removed`); process.exit(1); }
    }
  }

// Every process's working directory, read once; `lsof` exits 1 when it lists nothing.
let cwds: string[];
try {
  cwds = run(root, "lsof", ["-a", "-d", "cwd", "-Fn"]).split("\n");
} catch (e) {
  if ((e as { status?: number }).status !== 1) { console.error("lsof failed: nothing is removed"); process.exit(1); }
  cwds = ((e as { stdout?: string }).stdout ?? "").split("\n");
}
cwds = cwds.filter((l) => l.startsWith("n")).map((l) => real(l.slice(1)));

const verdict = (tree: string): { branch?: string; common?: string; why?: string } => {
  if (statSync(join(tree, ".git")).isDirectory()) return { why: "a clone, not a worktree" };
  const branch = git(tree, "branch", "--show-current");
  if (!branch) return { why: "detached HEAD" };
  const common = resolve(tree, git(tree, "rev-parse", "--git-common-dir"));
  if (git(tree, "status", "--porcelain")) return { why: "uncommitted changes" };
  if (tracked.has(real(tree))) return { why: "tracked by a Desktop instance" };
  if (cwds.some((c) => c === real(tree) || c.startsWith(`${real(tree)}/`))) return { why: "a process runs inside it" };
  if (run(tree, "find", [tree, "-mmin", "-360", "-print", "-quit"])) return { why: "changed in the last 6 hours" };
  const prs: { state: string; headRefOid: string }[] = JSON.parse(run(tree, "gh", ["pr", "list", "--head", branch, "--state", "all", "--json", "state,headRefOid"]));
  if (!prs.length) return { why: "no PR" };
  if (prs.some((p) => p.state === "OPEN")) return { why: "PR open" };
  const head = git(tree, "rev-parse", "HEAD");
  if (!prs.some((p) => p.headRefOid === head)) return { why: "HEAD is not its PR's head" };
  if (git(tree, "log", "HEAD", "--not", "--remotes") && !prs.some((p) => p.state === "MERGED" && p.headRefOid === head)) return { why: "unpushed commits" };
  return { branch, common };
};

for (const tree of find(root).sort()) {
  let v: ReturnType<typeof verdict>;
  try { v = verdict(tree); } catch (e) { v = { why: `unreadable: ${said(e)}` }; }
  if (v.why) { console.log(`${tree}\tleft\t${v.why}`); continue; }
  if (!apply) { console.log(`${tree}\tremovable\tmerged or closed, clean, pushed, idle`); continue; }
  try {
    git(v.common!, "worktree", "remove", tree);
  } catch (e) {
    console.log(`${tree}\tleft\tremoval failed: ${said(e)}`);
    continue;
  }
  // The branch's `/` folders go with the last tree in them.
  for (let d = dirname(tree); d.startsWith(`${root}/`); d = dirname(d)) try { rmdirSync(d); } catch { break; }
  try {
    git(v.common!, "branch", "-D", v.branch!);
    console.log(`${tree}\tremoved\tmerged or closed, clean, pushed, idle`);
  } catch (e) {
    console.log(`${tree}\tremoved, branch kept\t${said(e)}`);
  }
}
