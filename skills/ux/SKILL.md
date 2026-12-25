---
name: ux
description: How an interface serves the person using it, read from the widest scope down — their journey across visits, a task's flow, the screen, its regions, each element and its motion. Trigger when designing, building, reviewing, scouting or critiquing a UI or any part of it — navigation, home, a task's flow, a page, a form, panel or table, a control, an animation — when asked what to improve in a UI, and when a design or its copy may lean on a persuasion lever.
---

**A person arrives with a job before they see a pixel.** An interface is judged first by whether it serves that job, and only then by how each part looks.

## The ladder

| Tier | Spans | Asks | Reality reports it wrong in | Who agrees | File |
|---|---|---|---|---|---|
| journey | every visit | what job brings each audience, and does the product open on it? | weeks: whether they come back | product owner, from [`audience-needs`](../audience-needs/SKILL.md) | [journey.md](references/journey.md) |
| flow | one task, across screens | what does the person carry from step to step, and is each decision made beside what it needs? | one task, done or abandoned | owners of the routes it crosses | [flow.md](references/flow.md) |
| screen | one view | what is it for, and is that the first thing seen and the easiest done? | one visit | feature owner | [screen.md](references/screen.md) |
| region | one group: a form, panel, table or list | does it show what belongs together, and say each fact once? | one task step | feature owner | [region.md](references/region.md) |
| element | one control or text | does it read as what it is, can it be hit, and does it answer? | one tap | component author | [element.md](references/element.md) |

[motion.md](references/motion.md) is the element tier's movement. [persuasion.md](references/persuasion.md) is a test every tier runs on a lever that shapes a choice.

Each tier file opens with its method, then the laws that govern there, its rules and its states. A law lives at the widest tier it governs and is cited from below; a value marked a default is a starting point the design system may move.

## Work down

Run the tiers from journey to element. A finding waits until the tier containing it has passed: an element polished in a region the screen pass retires is effort spent twice. A list of element findings is evidence a wider tier was skipped, the failure this skill most often shows.

Each tier applies [`elegance`'s moves](../elegance/SKILL.md#moves): retire, merge, move up, replace with structure, derive. A fact shown twice is a missing edge.

## Ranking

Rank by tier first, widest first. Within a tier, rank by audience size × how often the job runs × how far the person is from done. Difficulty plans the work, never ranks it.

Element findings batch into one sweep item, ideally a gate. A cross-cutting element class, one behaviour that recurs across every component of its kind (scrolling, press feedback, transitions, waiting, text and number rendering, typing), ranks by its reach, every place it appears × how often a person meets it, so a wider tier does not bury it; it lands in the shared primitives. A wide finding that needs someone's agreement goes to whoever the ladder names, never ranked down for that.

## Where effort goes

Gate what can be gated — tokens, primitives, accessibility checks, lint, as [`dev-ui`](../dev-ui/SKILL.md) holds — and spend the reviewer on the tiers nothing gates: journey, flow and screen.

## Elsewhere

- [`audience-needs`](../audience-needs/SKILL.md): the audiences and their needs, the journey tier's input.
- [`dev-ui`](../dev-ui/SKILL.md): how a UI is built, served and tested, its tokens and submit guard among them.
- [`launch-review`](../launch-review/SKILL.md): a public site before it goes live, link previews included.
- [`human-output`](../human-output/SKILL.md#families): the form that suits each kind of data, cited by the region tier.
