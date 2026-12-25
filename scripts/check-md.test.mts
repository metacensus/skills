import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { transform } from "./check-md.mts";

const clean = "# Title\n\nOne paragraph on one line, however long it runs.\n\n- an item\n- another item\n";
const wrapped = "# Title\n\nA paragraph written across\ntwo source lines.\n";

test("a clean file is unchanged", () => {
  assert.equal(transform(clean, "clean.md").out, clean);
});

test("a wrapped paragraph is joined onto one line", () => {
  assert.equal(transform(wrapped, "wrapped.md").out, "# Title\n\nA paragraph written across two source lines.\n");
});

test("a wrapped list item is joined, and a hard break is kept", () => {
  assert.equal(transform("- first\n  continued\n", "l.md").out, "- first continued\n");
  const hard = "line one  \nline two\n";
  assert.equal(transform(hard, "h.md").out, hard);
});

test("fenced code, tables and frontmatter are passed through", () => {
  const src = "---\nname: x\ndescription: y\n---\n\n```\nwrapped\ncode\n```\n\n| a | b |\n|---|---|\n| 1 | 2 |\n";
  assert.equal(transform(src, "p.md").out, src);
});

test("mixed line endings are refused", () => {
  assert.throws(() => transform("a\r\nb\n", "mixed.md"), /mixed LF and CRLF/);
});

const root = mkdtempSync(join(tmpdir(), "check-md-"));
after(() => rmSync(root, { recursive: true, force: true }));

/** A git repository holding a copy of the script and the given files, run as `--check`. */
function runCheck(name: string, files: Record<string, string>) {
  const repo = join(root, name);
  mkdirSync(join(repo, "scripts"), { recursive: true });
  cpSync(join(import.meta.dirname, "check-md.mts"), join(repo, "scripts", "check-md.mts"));
  for (const [file, text] of Object.entries(files)) writeFileSync(join(repo, file), text);
  execFileSync("git", ["init", "-q"], { cwd: repo });
  execFileSync("git", ["add", "."], { cwd: repo });
  return spawnSync("node", ["scripts/check-md.mts", "--check"], { cwd: repo, encoding: "utf8" });
}

test("--check passes a repository whose prose is one line per paragraph", () => {
  const r = runCheck("clean", { "a.md": clean });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /0 with wrapped prose/);
});

test("--check refuses a repository with a wrapped paragraph and names the file", () => {
  const r = runCheck("wrapped", { "a.md": clean, "b.md": wrapped });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /WRAPPED {2}b\.md/);
  assert.doesNotMatch(r.stderr, /a\.md/);
});
