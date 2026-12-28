# The mapping

`docset-mapping.md` binds the [sets](../SKILL.md) to a repository, at its root. Its sections are tables, defaulting per row:

| Section | Columns | Where absent |
|---|---|---|
| `## Roots` | Root (a path), Name, Layout (`co-located` or `mirrored`), Members (a mirrored root's twinned documents, as globs or where they are declared; `—` when co-located), Address (for a co-located root, the prefix of each set's own address; for a mirrored root, the prefix under which each document's repository path becomes its address, `<prefix>/<repo path>`), Holds (its topic and who reads it), Says (`current`, or `target` and where its required headings are declared) | no root |
| `## Panes` | Root, Kind, Registry (a path, `owner/name:path` outside the repository), Entry (its key and shape), For (what a set documents that picks this registry; `—` when the root has one), View (where a rendered set is seen) | no set has a pane |
| `## Settings` | Setting, Value | `renderer` none; `order` by name, a subsection labelled by its folder; `reference` a relative markdown link |
| `## Checks` | Check, Command, Where (the checkout it runs from, and when) | done by hand, and the report says so |

- **Settings**: `renderer` is what shows the sets; `order` is where order and subsection labels are declared; `reference` is the cross-reference syntax and what resolves it.
- **Checks**: `pairing` (every member has its twins), `ratio`, `alignment`, `order`, `pane`, `references` (every cross-reference and heading link resolves).
- Rows are read as [one parser](../../../scripts/mapping.mts) states: a row with a cell beginning with `Hole` is undecided, takes the default, and is reported, never filled; `—` is an empty cell.
- With no `docset-mapping.md`, the repository binds no sets: ask before treating a file as a member.
- Agents read it whole, within 600 words.
- [`check-cells.mts`](../../../scripts/check-cells.mts), run from the repository's root, refuses a mapping over that, or with a section, column or value this page does not allow, naming the row.
