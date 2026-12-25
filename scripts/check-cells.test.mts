import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, test } from "node:test";

const COORDS = ["0", "1", "2", "3", "4", "5"].flatMap((t) => ["A", "B", "C"].map((s) => t + s));
const SKELETON = ["Example", "Location", "Clear when", "Excess", "Cost", "Moves"];

/** Cell names are lowercase letters and hyphens, so the coordinate is spelled out in the name. */
const nameOf = (coord: string) => `${coord}-${"abcdef"[+coord[0]]}-${"abc"["ABC".indexOf(coord[1])]}-cell.md`;

const cell = (coord: string) =>
  `# ${coord} · Cell\n\n## Example\n\ne\n\n## Location\n\n**Org Docs**, in the key.\n\n## Clear when\n\nIt reads cleanly.\n\n## Excess\n\nx\n\n## Cost\n\nc\n\n## Moves\n\nm\n`;

const grid = () => {
  const row = (tier: string) => `| ${tier} | ${["A", "B", "C"].map((s) => `[${tier[0]}${s} cell](cells/${nameOf(tier[0] + s)}) example [Org Docs]`).join(" | ")} |`;
  return [
    "# The grid",
    "",
    "## Table 3 — The grid, with examples and locations",
    "",
    "| Scope \\ Time | A | B | C |",
    "|---|---|---|---|",
    ...["0 a", "1 b", "2 c", "3 d", "4 e", "5 f"].map(row),
    "",
    "## Location key",
    "",
    "| Location | Enforcement | What |",
    "|---|---|---|",
    "| Org Docs | `described` | docs |",
    "| Code | `gate` | code |",
    "",
  ].join("\n");
};

const mapping = "# Map\n\n## Locations\n\n| Location | Paths |\n|---|---|\n| Org Docs | `docs/**` |\n| Code | `src/**` |\n";

type Tree = Record<string, string>;
const clean = (): Tree => {
  const tree: Tree = {
    "skills/elegance/references/grid.md": grid(),
    "elegance-mapping.md": mapping,
    ".human/skills/elegance/references/grid.human.md": "twin\n",
    "agents/.keep": "",
  };
  for (const coord of COORDS) {
    tree[`skills/elegance/references/cells/${nameOf(coord)}`] = cell(coord);
    tree[`.human/skills/elegance/references/cells/${nameOf(coord).replace(/\.md$/, ".human.md")}`] = "twin\n";
  }
  return tree;
};

const root = mkdtempSync(join(tmpdir(), "check-cells-"));
after(() => rmSync(root, { recursive: true, force: true }));
let n = 0;

/** A plain directory holding copies of the scripts and the tree, run with it as the working directory. */
function run(tree: Tree) {
  const repo = join(root, String(n++));
  mkdirSync(join(repo, "scripts"), { recursive: true });
  for (const f of ["check-cells.mts", "check-twins.mts", "mapping.mts"]) cpSync(join(import.meta.dirname, f), join(repo, "scripts", f));
  for (const [file, text] of Object.entries(tree)) {
    mkdirSync(dirname(join(repo, file)), { recursive: true });
    writeFileSync(join(repo, file), text);
  }
  const r = spawnSync("node", ["scripts/check-cells.mts"], { cwd: repo, encoding: "utf8" });
  return { status: r.status, out: r.stdout, err: r.stderr };
}

const cells = "skills/elegance/references/cells/";

test("a clean tree passes", () => {
  const r = run(clean());
  assert.equal(r.status, 0, r.err);
  assert.match(r.out, /18 cells .* 19 twins · 0 error\(s\)/s);
});

test("a malformed table is refused: a row missing from the mapping", () => {
  const tree = clean();
  tree["elegance-mapping.md"] = mapping.replace("| Code | `src/**` |\n", "");
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /no row for location type Code/);
});

test("a malformed table is refused: a location key with an unknown enforcement", () => {
  const tree = clean();
  tree["skills/elegance/references/grid.md"] = grid().replace("`gate`", "`strict`");
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /enforcement is strict/);
});

test("a malformed table is refused: a grid with no Table 3 tags no location for any cell", () => {
  const tree = clean();
  tree["skills/elegance/references/grid.md"] = grid().replace("## Table 3 — The grid, with examples and locations", "## Something else");
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /Table 3 tags no location for cell 0A/);
});

test("a cell off the skeleton is refused", () => {
  const tree = clean();
  tree[cells + nameOf("0A")] = cell("0A").replace("## Cost\n\nc\n\n", "");
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, new RegExp(`headings are .*the skeleton is \\[${SKELETON.join(", ")}\\]`));
});

test("a missing cell is refused", () => {
  const tree = clean();
  delete tree[cells + nameOf("5C")];
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /no file for cell 5C/);
});

test("a cell location that disagrees with Table 3 is refused", () => {
  const tree = clean();
  tree[cells + nameOf("1B")] = cell("1B").replace("**Org Docs**", "**Code**");
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /says its location is Code; Table 3 says Org Docs/);
});

test("an overlong mapping is refused", () => {
  const tree = clean();
  tree["elegance-mapping.md"] = mapping + "\n" + "word ".repeat(901) + "\n";
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /words; a map holds at most 900/);
});

test("a broken link is refused", () => {
  const tree = clean();
  tree[cells + nameOf("2A")] = cell("2A") + "\n[gone](missing.md)\n";
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /links missing\.md, which does not exist/);
});

test("a twin mismatch is refused: an AI document with no twin", () => {
  const tree = clean();
  delete tree[`.human/skills/elegance/references/cells/${nameOf("3A").replace(/\.md$/, ".human.md")}`];
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /has no human twin/);
});

test("a twin mismatch is refused: a twin of no AI document", () => {
  const tree = clean();
  tree[".human/skills/elegance/orphan.human.md"] = "twin\n";
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /is the twin of no AI asset/);
});

test("a twin mismatch is refused: a twin with an H1 or over a third of its document", () => {
  const tree = clean();
  const twin = `.human/skills/elegance/references/cells/${nameOf("4A").replace(/\.md$/, ".human.md")}`;
  tree[twin] = "# Title\n\n" + "word ".repeat(100);
  const r = run(tree);
  assert.equal(r.status, 1);
  assert.match(r.err, /has a # H1/);
  assert.match(r.err, /over a third/);
});

test("a missing mapping is reported, not refused", () => {
  const tree = clean();
  delete tree["elegance-mapping.md"];
  const r = run(tree);
  assert.equal(r.status, 0, r.err);
  assert.match(r.out, /no mapping/);
});
