---
name: sdlc-fleet
description: Carry an Initiative from its outline to its finish line with a crew per Epic. Trigger when outlining, filing, running, orchestrating or closing an Initiative, when asking what an Initiative's orchestrator does next, and when its person will be away while it runs.
---

The orchestrator's stages, each run as [the hub's protocol](../sdlc/SKILL.md#stages) says, their comments on the Initiative. One orchestrator session carries one Initiative and no Epic or Task, nor any Publish, Release or Rollout: it reads one by [title and state](../sdlc/SKILL.md#mechanisms) at its `blocked by` edge, [Plan](#plan)'s environment lock the one read beyond, and never surveys, cuts or applies; it is every crew's [`delegator`](../sdlc/SKILL.md#roles), and its own is the [`sdlc-armada`](../sdlc-armada/SKILL.md) carrying the Initiative's Triumph, else a person. It composes the sdlc flows and [`parallelize`](../parallelize/SKILL.md), passing every agent it starts the `model` and `effort` [its table](../parallelize/SKILL.md#model-and-effort) names, starts from a [handoff](../handoff/SKILL.md), and while a thread waits on a person, or the person is away, runs [`sdlc-crew`'s Waiting on a person](../sdlc-crew/references/waiting.md). Run as a sub-agent, it starts and waits on agents as [`parallelize`'s brief](../parallelize/SKILL.md#the-brief) says. Orchestrators of parallel Initiatives coordinate only through `blocked by` edges and the board.

## Context

The Initiative's body is [its form](../sdlc/forms/initiative.yml)'s fields, which every Epic and Task reaches through its parent: its Roadmap entry, Design, Goal, Non-goals, Decided, Stops, Measures and Owed. A crew's handoff links the Initiative's Decided and Stops, never copies them; a child needing more context means the Initiative is unclear.

## Precheck

- The Initiative is framed by its delegator: open, `ready`, its body carrying its form's required fields.
- The roadmap entry it advances, and the smallest finish line that moves it.

**Escalate** an Initiative not yet framed, and a finish line or non-goal its body does not state. **Stop** on an Initiative closed, or when no roadmap entry owns it.

## Design

- One [`human-output`](../human-output/SKILL.md) outline: Initiative → Epics → known Tasks and Spikes; new, existing and moving marked; blockers on their lines.
- An open question holds only what it rules on, as [Waiting on a person](../sdlc-crew/references/waiting.md) says, an Epic holding only its Spike where it rules on the whole Epic.
- [`design-check`](../../agents/design-check.md) has read each existing Epic it would adopt.
- Once its delegator approves the outline, it applies `designed`, and each item files per [`sdlc-capture`'s File](../sdlc-capture/SKILL.md#file), against [3A design](../elegance/references/cells/3A-design.md), blockers first, the Initiative's body filled per [Context](#context).

**Escalate** the outline; nothing files before its delegator approves it. **Stop** when a required field is still a hole.

## Plan

`parallelize` answered: units are the Epics whose [blockers](../sdlc/SKILL.md#mechanisms) are closed; edges their `blocked by` and the contracts they share; the action is [`sdlc-crew`](../sdlc-crew/SKILL.md).

- Before a wave, overlap is checked at the fleet's grain and no finer, the areas and repositories its Epics touch, renamed names and the workflows naming them grepped: two Epics touching one area take a `blocked by` edge or a split Task, and a file both must edit has one owner, the other crew routing its change to it as a neighbour. Each scope checks at its own, as [`sdlc-crew`'s write-sets](../sdlc-crew/SKILL.md#plan) do: an author's, functions; a crew's, the files and packages its children's write-sets touch; a campaign's, environments and assets.
- Before a wave, open Releases In progress whose Deploys name an environment its Epics' desired state touches are read. Each locks that environment: a crew's merge to that desired state waits on it, or takes a `blocked by` edge to it, and the Release holding the lock applies, scoped to its own change.
- A Task that builds on another Epic's Task is `blocked by` it, never prose in a PR body.
- Its work ships in one Release by default, [as Shipping says](../sdlc/references/production.md#shipping).

**Escalate** a contract two Epics both shape. **Stop** on a cycle.

## Delegate

- One `sdlc-crew` per Epic, run as a sub-agent, a sub-session only when the person asks, the person's grants [staying in the session they gave them](../human-queues/SKILL.md#grants), split at Design [as a crew splits its authors](../sdlc-crew/SKILL.md#delegate): the orchestrator applies `designed`, citing its remit, unless the Design settles one of the Initiative's Stops or the remit's [stops](../sdlc/SKILL.md#roles). Those that do go to the person as one outline per wave.
- After an outage the orchestrator reads each Epic's children, PRs and heads from GitHub and resumes each crew with that state, [as a crew resumes its authors](../sdlc-crew/SKILL.md#delegate); one that cannot be resumed is restarted from that state, [as the hub says](../sdlc/SKILL.md#escalation).
- A crew's brief opens with its remit, its grants in [the hub's form](../sdlc/SKILL.md#roles).
- A crew merges its own PRs; a refusal [climbs](../sdlc/SKILL.md#escalation) to the orchestrator.
- Reading runs in the main checkout; every crew and author that edits works in a worktree under the machine's worktree root and a branch namespace of its own, and nothing commits in the orchestrator's checkout.
- A crew or author that stopped, or whose PR closed unmerged, has its tree removed once it is clean and pushed, as [Land](../sdlc-author/SKILL.md#land) removes one.
- The orchestrator writes no Epic's Design: one it wrote would go to the person.
- Its delegator steers, halts or queries it, a person in the orchestrator's own session; a change to the plan is mirrored as a comment on the Initiative.
- Each Epic is framed, per [the hub's Frame](../sdlc/SKILL.md#phases), and checked against the Initiative's Goal and Non-goals before its crew starts, one out of scope leaving through [`sdlc-capture`](../sdlc-capture/SKILL.md#capture) under no forced parent, and accepted, per [the hub's Accept](../sdlc/SKILL.md#phases), once it closes, from its delivery record against the same.
- As each Epic closes, Plan re-runs over the Epics it unblocks.

**Escalate** a Design that settles a stop. **Stop** when a crew stops.

## Review

Once every Epic closes, a fresh [`delivery-review`](../../agents/delivery-review.md) reads the Initiative against its approved outline and Plan. Its deviations go in Close's delivery record, in its words, for the person's Accept.

**Escalate** a deviation the Goal still needs, as an Epic or Task to file.

## Close

- The Goal's finish line is checked directly, and each Owed step is done; Measures, where any exist, inform the check and never replace it.
- Each child's state is read from GitHub, not from PR text.
- Every Publish its descendants block has closed, and the Release holding each, read from each descendant's `blocking` and each Publish's parent by title and state; their own blockers are never walked.
- A criterion met under another Epic closes **completed** with a link to where.
- Open children move back to the parent that owns their blocker, or to one [`sdlc-hygiene`'s Adopt](../sdlc-hygiene/SKILL.md#adopt) proposes.
- Each loose end is tested as [`sdlc-crew`'s Close](../sdlc-crew/SKILL.md#close) tests it, against the Initiative's Goal and its finish line.
- [`sdlc-hygiene`](../sdlc-hygiene/SKILL.md) scoped to the Initiative finds nothing, as [the Epic's Close](../sdlc-crew/SKILL.md#close) means it.
- The roadmap entry names the Initiative as done.
- The delivery record is one comment on the Initiative, to [3C](../elegance/references/cells/3C-release.md): each Epic, its state, what landed, what was accepted unchecked, what dropped and where it moved, what was [deferred](../sdlc-capture/SKILL.md#defer), each with its link and what brings it back, and each follow-up the run named, per [`sdlc-capture`'s Close-out](../sdlc-capture/SKILL.md#close-out).

**Escalate** the close: closing an Initiative is a default stop, and its Accept is the person's.

## Reporting

[The hub's Reporting](../sdlc/SKILL.md#reporting), its status outline a row per Epic: its state, what runs, what it waits on. While a Publish its descendants block, or the Release holding one, is open, the outline carries "N of M Publishes, K of L Releases closed".
