---
name: docset
description: Owns a repository's doc sets — an AI file, the human summary a person tunes it through, and sometimes a visual pane, kept in agreement and organized into subsections and roots as its `docset-mapping.md` binds them. Trigger, where a repository keeps a `docset-mapping.md`, before writing, editing, moving, splitting, merging or reviewing a member of a set; when asked to sync, rebalance, align, reorganize or restructure doc sets; and when another skill hands material over to become or change a set.
---

A **doc set** is one topic written for two readers, an agent and a person, as files that agree. Which roots hold sets, what each holds, and how they are rendered and checked are the repository's [mapping](#the-mapping); the method is this skill's.

## A set and its members

- **The AI file** — the full, structured reference an agent loads before acting on the topic. Longer, denser, unabridged. **It is the source of record.**
- **The human summary** — high-level enough that a person judges and tunes the AI file through it, noticing what is wrong or missing, without reading the exhaustive version: what the file makes an agent do, the rules that matter and why, what it leaves out. Never a compressed copy. **At most a third** of its twin's words.
- **A visual pane**, sometimes — rendered content a heading needs and prose cannot carry, one kind per root. [visual-pane.md](references/visual-pane.md) holds the rules.

A renderer shows the members side by side and lines up **headings with identical text**, so the members of a set share their headings character for character, in the same order. The AI file may carry extra, finer headings; they go unpaired. One heading text never names two sections. **No member exists without its twin**: never write one alone, and when one changes, reconcile the others.

## Two layouts

**Co-located**: a pair shares a base name in one folder, `guides/setup.human.md` beside `guides/setup.ai.md`. Each immediate subfolder of a root is a **subsection** holding one or more sets, each its own page.

**Mirrored**: an AI document stays where its tool loads it, and its twin sits at the same path under a `.human/` mirror with `.human.md` in place of `.md`, `skills/docset/SKILL.md` ↔ `.human/skills/docset/SKILL.human.md`. The suffix keeps a twin inert: an agent harness loads files by name — `AGENTS.md`, `CLAUDE.md`, `SKILL.md` — as instructions. The root's Members cell says which documents are twinned. Link by relative path.

## Addresses, names, and order

A co-located set's path is its address: drop the root and the suffix, and `guides/setup.ai.md` is `/guides/setup` under the root's address prefix. So folders and base names are **just the name of the thing**, short kebab-case, no ordinal.

- **Order** and subsection labels are declared where the `order` setting says; a declaration that disagrees with the disk is an error either way.
- **Cross-reference** a set by its address, in the `reference` setting's syntax; without one, by relative path to its member file. A link whose text is filled from the target's title cannot drift; one that hand-writes the title can.

## What a set says

The **current state** of its topic, plus forward-looking notes where they earn their place. A root whose Says is `target` states a target instead, under the headings it requires, and each set retires into the contract docs of what it describes once that is reached. The title carries the scope — precise enough that someone reading a list of titles knows whether this is the file they want. Open with what the set covers; never with when to load it, since by then it is open. Where a set describes something outside it — a data file, a running system — point at that inline, on the claim it supports.

## The mapping

`docset-mapping.md`, at the repository's root, binds the sets: its roots, panes, settings and checks, as [mapping.md](references/mapping.md) states. With none, the repository binds no sets: ask before treating a file as a member.

## The acts

- **[Keeping a set in agreement](references/relation.md)** — the ratio, drift between members, heading alignment. The default pass, and the one to run after any edit to a member.
- **[Organizing sets](references/organization.md)** — moving content between sets, subsections, and roots, in passes bounded by scope.

Material arriving from outside lands through this skill, after whatever skill found it has decided where it goes.
