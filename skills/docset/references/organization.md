# Organizing sets

How sets group into subsections and sections, and how to change that without changing what they say.

## Passes grow with their scope

Each pass is bounded by the scope it was given and never reaches above it.

- **Sync** — nothing moves; members are brought into [agreement](relation.md). The default.
- **Within a set** — sections reorder or regroup, in every member at once.
- **Within a subsection** — sets split, merge, or retitle; a section moves from one set to another.
- **Within a section** — sets move between subsections; subsections are added, merged, retired, or reordered.

Anything larger than sync is a decision, not a repair: propose the moves and their reasons, and act once the person agrees.

## Moves and rewrites stay apart

A move carries text as it stands. A rewrite changes what it says. Doing both at once hides each inside the other — a reader cannot tell what moved from what changed — so a pass does one, and the other follows as its own pass. What a move forces is the exception, and stays minimal: a heading renamed so it pairs in its new set, a sentence that named the old home.

## What a move owes

A section carried from one set to another takes its counterpart in every member — the matching summary section and any pane entry under that heading — or both sets fall out of agreement. After the move, both the source and the destination are checked against [the relation](relation.md), including each summary's ratio.

A moved set changes its address, and a moved section its anchor. Every cross-reference and heading link to the old place is owed a new target, inside the repository or from outside it; without a `references` check, they are found by searching for the old address. A set moved or added changes its root's order declaration.

## What good organization is

A root is read by the people and agents its Holds cell names; its shape should let both find a claim where they would look for it. The questions that decide a pass:

- **Does each subsection read as one topic?** A subsection whose sets would be looked for under different names is two subsections.
- **Can the right set be picked from its title alone?** Two titles a reader cannot tell apart are one set, or a set with a missing scope.
- **Does every claim live once?** The same claim in two sets is a merge, with the other place linking to the one that holds it.
- **Does order follow reading order?** Foundations before what rests on them, within a subsection and across subsections.
- **Are subsections of comparable weight?** A subsection with one thin set, or one set carrying a subsection's worth, is misplaced weight.

## At scale

A section-wide pass runs through [`parallelize`](../../parallelize/SKILL.md) once its moves are agreed. The map of moves is the contract; the root's order declaration has one steward; each destination set owns what lands in it.
