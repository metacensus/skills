#!/usr/bin/env node
/* The one reader of markdown a script takes as data. A script names a section, the table under its
 * heading outside a fenced block, a `##` one if any matches and else one at any level; its columns are
 * the line above that table's separator and its rows the lines after, each cell trimmed, its backticks
 * stripped and `\|` read as `|`.
 * A row with a cell beginning with `Hole`, past any emphasis, is undecided: it comes back apart from the
 * rows, and the script takes its schema's default for it and reports it. `—` is an empty cell, whose
 * meaning is the schema's. Nothing outside a named section's table is read. */
import { readFileSync, realpathSync } from "node:fs";

const lines = (text: string) => text.replace(/\r\n/g, "\n").split("\n");

export const isHole = (cell: string) => cell.replace(/^[*_]+/, "").startsWith("Hole");

/** Words as a reader counts them: a link `[label](path)` is its label. */
export const words = (text: string) => text.replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter(Boolean).length;

/** Each heading's level, trimmed title and line index, skipping fenced blocks. */
export function headings(text: string): { level: number; title: string; at: number }[] {
  const found: { level: number; title: string; at: number }[] = [];
  let fence = "";
  lines(text).forEach((line, at) => {
    const f = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (f && (!fence || f.startsWith(fence))) fence = fence ? "" : f;
    else if (!fence) {
      const h = /^ {0,3}(#{1,6})\s+(.*?)\s*$/.exec(line);
      if (h) found.push({ level: h[1].length, title: h[2], at });
    }
  });
  return found;
}

/** The first table in the section, its subsections included; a later one is not read. */
export function table(text: string, section: string): { columns: string[]; rows: string[][]; holes: string[][] } {
  let columns: string[] = [];
  const rows: string[][] = [];
  const holes: string[][] = [];
  const all = lines(text);
  const found = headings(text);
  const level2 = found.findIndex((h) => h.title === section && h.level === 2);
  const i = level2 >= 0 ? level2 : found.findIndex((h) => h.title === section);
  if (i < 0) return { columns, rows, holes };
  const end = found.slice(i + 1).find((h) => h.level <= found[i].level)?.at ?? all.length;
  let at = found[i].at + 1;
  while (at < end && !all[at].startsWith("|")) at++;
  let body = false;
  for (; at < end && all[at].startsWith("|"); at++) {
    if (/^[\s|:-]+$/.test(all[at])) {
      body = true;
      continue;
    }
    const cells = all[at]
      .replace(/^\||(?<!\\)\|$/g, "")
      .split(/(?<!\\)\|/)
      .map((c) => c.trim().replaceAll("\\|", "|").replaceAll("`", ""));
    if (!body) columns = cells;
    else (cells.some(isHole) ? holes : rows).push(cells);
  }
  return { columns, rows, holes };
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  const [arg, path] = process.argv.slice(2);
  if (!arg) {
    console.error("usage: mapping.mts SECTION | --holes [PATH], stdin without PATH");
    process.exit(2);
  }
  const text = readFileSync(path ?? 0, "utf8");
  if (arg !== "--holes") for (const row of table(text, arg).rows) console.log(row.join("\t"));
  else
    for (const section of new Set(headings(text).filter((h) => h.level === 2).map((h) => h.title)))
      for (const hole of table(text, section).holes) console.log([section, ...hole].join("\t"));
}
