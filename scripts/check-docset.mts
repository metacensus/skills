/* The `docset` skill's mapping rule. The page that states it, `skills/docset/references/mapping.md`,
 * gives the sections and their columns in its table, the Settings and Checks keys in its bullets, and the
 * word limit; a `docset-mapping.md` at a repository's root is held to them, read through `mapping.mts`.
 * The values a Roots or Panes cell may take are held here. A cell beginning with `Hole` takes any value;
 * its row is still held to its key and its count of cells.
 *
 * Importing it runs nothing; `check-cells.mts` calls `docsetErrors`. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { headings, isHole, table, words as countWords } from "./mapping.mts";

const PAGE = readFileSync(join(import.meta.dirname, "..", "skills", "docset", "references", "mapping.md"), "utf8");

/** A column list as the page writes it, `Root (a path), Name, …`: a comma outside parentheses ends a name. */
function columnNames(cell: string): string[] {
  const names = [""];
  let depth = 0;
  for (const ch of cell) {
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === "," && !depth) names.push("");
    else if (!depth) names[names.length - 1] += ch;
  }
  return names.map((n) => n.trim());
}

/** The backticked names in the page's `- **<label>**:` bullet. */
const keysOf = (label: string) =>
  [...(PAGE.split("\n").find((l) => l.startsWith(`- **${label}**:`)) ?? "").matchAll(/`([^`]+)`/g)].map((m) => m[1]);

const COLUMNS: Record<string, string[]> = Object.fromEntries(
  table(PAGE, "The mapping").rows.map(([section, columns]) => [section.replace(/^## /, ""), columnNames(columns)]),
);
const SETTINGS = keysOf("Settings");
const CHECKS = keysOf("Checks");
export const MAX_WORDS = Number(/within (\d+) words/.exec(PAGE)?.[1]);
if (!COLUMNS.Roots || !COLUMNS.Panes || !SETTINGS.length || !CHECKS.length || !MAX_WORDS) {
  throw new Error("skills/docset/references/mapping.md no longer states the sections, keys and word limit in the form check-docset.mts reads");
}

const empty = (cell: string) => cell === "" || cell === "—";

export function docsetErrors(root: string): { words: number | null; errors: [where: string, msg: string][] } {
  const path = join(root, "docset-mapping.md");
  if (!existsSync(path)) return { words: null, errors: [] };
  const src = readFileSync(path, "utf8");
  const errors: [string, string][] = [];
  const err = (msg: string) => errors.push(["docset-mapping.md", msg]);

  const words = countWords(src);
  if (words > MAX_WORDS) err(`${words} words; a mapping holds at most ${MAX_WORDS}`);

  const present = headings(src).filter((h) => h.level === 2).map((h) => h.title);
  for (const section of present) {
    if (!COLUMNS[section]) err(`## ${section} is no section of a mapping; they are ${Object.keys(COLUMNS).join(", ")}`);
  }

  const cell = (row: string[], section: string, column: string) => row[COLUMNS[section].indexOf(column)] ?? "";
  const name = (row: string[], section: string) =>
    `## ${section} row ${section === "Panes" ? `${row[0]} ${cell(row, section, "Registry")}` : row[0]}`;

  const sections = new Map<string, string[][]>();
  for (const [section, columns] of Object.entries(COLUMNS)) {
    if (!present.includes(section)) continue;
    const t = table(src, section);
    if (t.columns.join("|") !== columns.join("|")) {
      err(`## ${section}'s columns are [${t.columns.join(", ")}]; they are [${columns.join(", ")}]`);
      continue;
    }
    const rows = [...t.rows, ...t.holes];
    const keys = new Set<string>();
    for (const row of rows) {
      if (row.length !== columns.length) err(`${name(row, section)} has ${row.length} cells; the section has ${columns.length} columns`);
      if (keys.has(row[0]) && section !== "Panes") err(`${name(row, section)} repeats its ${columns[0]}`);
      keys.add(row[0]);
    }
    sections.set(section, rows.filter((row) => row.length === columns.length));
  }

  const check = (section: string, column: string, ok: (value: string, row: string[]) => boolean, rule: string) => {
    for (const row of sections.get(section) ?? []) {
      const value = cell(row, section, column);
      if (!isHole(value) && !ok(value, row)) err(`${name(row, section)}: ${column} is "${value}"; ${rule}`);
    }
  };

  const layout = (row: string[]) => cell(row, "Roots", "Layout");
  check("Roots", "Layout", (v) => v === "co-located" || v === "mirrored", "it is co-located or mirrored");
  check("Roots", "Members", (v, row) => empty(v) === (layout(row) === "co-located") || !["co-located", "mirrored"].includes(layout(row)), "a co-located root's is —, a mirrored root's names its twinned documents");
  check("Roots", "Says", (v) => v === "current" || /^target\W+\w/.test(v), "it is current, or target and where its required headings are declared");

  const roots = new Set((sections.get("Roots") ?? []).map((row) => row[0]));
  const registries = new Map<string, Set<string>>();
  for (const row of sections.get("Panes") ?? []) {
    registries.set(row[0], (registries.get(row[0]) ?? new Set()).add(cell(row, "Panes", "Registry")));
  }
  check("Panes", "Root", (v) => roots.has(v), "it names a row of ## Roots");
  check("Panes", "For", (v, row) => !empty(v) || registries.get(row[0])?.size === 1, "a root with several registries says which each set picks");

  check("Settings", "Setting", (v) => SETTINGS.includes(v), `it is one of ${SETTINGS.join(", ")}`);
  check("Checks", "Check", (v) => CHECKS.includes(v), `it is one of ${CHECKS.join(", ")}`);

  return { words, errors };
}
