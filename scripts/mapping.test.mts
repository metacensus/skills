import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { table } from "./mapping.mts";

const data = (name: string) => readFileSync(join(import.meta.dirname, "testdata", name), "utf8");
const cli = (...args: string[]) => spawnSync("node", [join(import.meta.dirname, "mapping.mts"), ...args], { encoding: "utf8" });

test("a valid table parses its rows, strips backticks and separates holes", () => {
  const { rows, holes } = table(data("mapping-valid.md"), "Locations");
  assert.deepEqual(rows, [["Org Docs", "docs/** *.md"], ["Code", "—"]]);
  assert.deepEqual(holes, [["**Hole**", "undecided"]]);
});

test("only the first table under the section is read", () => {
  assert.equal(table(data("mapping-valid.md"), "Locations").rows.length, 2);
  assert.deepEqual(table(data("mapping-valid.md"), "Other").rows, [["x", "y"]]);
});

test("a missing section or a section without a table has no rows", () => {
  const text = data("mapping-malformed.md");
  assert.deepEqual(table(text, "Absent"), { rows: [], holes: [] });
  assert.deepEqual(table(text, "Locations"), { rows: [], holes: [] });
});

test("a table without a separator line yields no rows", () => {
  assert.deepEqual(table(data("mapping-malformed.md"), "Other").rows, []);
});

test("CRLF input parses like LF", () => {
  const text = data("mapping-valid.md").replace(/\n/g, "\r\n");
  assert.equal(table(text, "Locations").rows.length, 2);
});

test("the CLI prints a section's rows tab-separated", () => {
  const r = cli("Locations", join(import.meta.dirname, "testdata", "mapping-valid.md"));
  assert.equal(r.status, 0);
  assert.equal(r.stdout, "Org Docs\tdocs/** *.md\nCode\t—\n");
});

test("the CLI lists holes with their section", () => {
  const r = cli("--holes", join(import.meta.dirname, "testdata", "mapping-valid.md"));
  assert.equal(r.status, 0);
  assert.equal(r.stdout, "Locations\t**Hole**\tundecided\n");
});

test("the CLI refuses a call with no section", () => {
  const r = cli();
  assert.equal(r.status, 2);
  assert.match(r.stderr, /usage/);
});
