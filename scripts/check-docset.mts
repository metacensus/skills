/* The `docset` skill's mapping rule: the `docset-mapping.md` at a repository's root holds only the
 * sections `skills/docset/references/mapping.md` states, each a table with that section's columns, and
 * rows whose cells take the values it allows, read through `mapping.mts`. A cell beginning with `Hole`
 * takes any value; its row is still held to its key and its count of cells.
 *
 * Importing it runs nothing; `check-cells.mts` calls `docsetErrors`. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { isHole, table } from "./mapping.mts";

const COLUMNS: Record<string, string[]> = {
  Roots: ["Root", "Name", "Layout", "Members", "Address", "Holds", "Says"],
  Panes: ["Root", "Kind", "Registry", "Entry", "For", "View"],
  Settings: ["Setting", "Value"],
  Checks: ["Check", "Command", "Where"],
};
const SETTINGS = ["renderer", "order", "reference"];
const CHECKS = ["pairing", "ratio", "alignment", "order", "pane", "references"];
export const MAX_WORDS = 600;

const empty = (cell: string) => cell === "" || cell === "—";

export function docsetErrors(root: string): { words: number | null; errors: [where: string, msg: string][] } {
  const path = join(root, "docset-mapping.md");
  if (!existsSync(path)) return { words: null, errors: [] };
  const src = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  const errors: [string, string][] = [];
  const err = (msg: string) => errors.push(["docset-mapping.md", msg]);

  const words = src.replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) err(`${words} words; a mapping holds at most ${MAX_WORDS}`);

  for (const [, section] of src.matchAll(/^## (.+)$/gm)) {
    if (!COLUMNS[section]) err(`## ${section} is no section of a mapping; they are ${Object.keys(COLUMNS).join(", ")}`);
  }

  const sections = new Map<string, string[][]>();
  for (const [section, columns] of Object.entries(COLUMNS)) {
    if (!src.split("\n").includes(`## ${section}`)) continue;
    const t = table(src, section);
    if (t.columns.join("|") !== columns.join("|")) {
      err(`## ${section}'s columns are [${t.columns.join(", ")}]; they are [${columns.join(", ")}]`);
      continue;
    }
    const rows = [...t.rows, ...t.holes];
    const keys = new Set<string>();
    for (const row of rows) {
      const at = `## ${section} row ${row[0]}`;
      if (row.length !== columns.length) err(`${at} has ${row.length} cells; the section has ${columns.length} columns`);
      if (keys.has(row[0]) && section !== "Panes") err(`${at} repeats its ${columns[0]}`);
      keys.add(row[0]);
    }
    sections.set(section, rows.filter((row) => row.length === columns.length));
  }

  const cell = (row: string[], section: string, column: string) => row[COLUMNS[section].indexOf(column)];
  const check = (section: string, column: string, ok: (value: string, row: string[]) => boolean, rule: string) => {
    for (const row of sections.get(section) ?? []) {
      const value = cell(row, section, column);
      if (!isHole(value) && !ok(value, row)) err(`## ${section} row ${row[0]}: ${column} is "${value}"; ${rule}`);
    }
  };

  const layout = (row: string[]) => cell(row, "Roots", "Layout");
  check("Roots", "Layout", (v) => v === "co-located" || v === "mirrored", "it is co-located or mirrored");
  check("Roots", "Members", (v, row) => empty(v) === (layout(row) === "co-located") || !["co-located", "mirrored"].includes(layout(row)), "a co-located root's is —, a mirrored root's names its twinned documents");
  check("Roots", "Says", (v) => v === "current" || /^target\W+\w/.test(v), "it is current, or target and where its required headings are declared");

  const roots = new Set((sections.get("Roots") ?? []).map((row) => row[0]));
  const panesOf = new Map<string, number>();
  for (const [r] of sections.get("Panes") ?? []) panesOf.set(r, (panesOf.get(r) ?? 0) + 1);
  check("Panes", "Root", (v) => roots.has(v), "it names a row of ## Roots");
  check("Panes", "For", (v, row) => !empty(v) || panesOf.get(row[0]) === 1, "a root with several registries says which each set picks");

  check("Settings", "Setting", (v) => SETTINGS.includes(v), `it is one of ${SETTINGS.join(", ")}`);
  check("Checks", "Check", (v) => CHECKS.includes(v), `it is one of ${CHECKS.join(", ")}`);

  return { words, errors };
}
