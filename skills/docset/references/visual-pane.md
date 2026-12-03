# The visual pane

Some sets want **live rendered content** that prose cannot carry — color swatches, a component demo, a real slide. Where the renderer supports it, that shows in a pane beside the markdown members. Add one only when a heading genuinely needs a rendered artifact; most sets have none.

## One kind per root

A root's sets draw from the kind its `## Panes` rows name, and that boundary is deliberate: a pane is part of the set, and one root's sets read alike. A kind may draw from more than one registry; the root's Panes rows resolve which, their For cell picking a Registry by what a set documents, so every view of a set shows the same thing.

## Entries name the real artifact

An entry names something registered — a component, a slide, an example module — or calls the real builder that produces it. It never re-draws or copies one: calling by reference is what stops an artifact and its illustration drifting apart, and keeps a design doc from becoming a hand-drawn mockup of what it describes. An entry naming nothing registered is refused or dropped with a warning, never rendered empty.

## The alignment contract

Each entry's heading is a `##` heading of its set, character for character, by [the heading rule](../SKILL.md#a-set-and-its-members); a pane usually illustrates a subset, and the rest flow.

## Verifying a pane

- The `pane` check refuses an entry of the wrong shape; `pairing` holds the members.
- Where the View cell says, open the set with its pane shown and confirm each rendered item sits level with its heading's twin.
