---
name: sdlc-armada
description: Carry a Triumph from its goal to its close with a fleet per Initiative, and push its frontier forward where most of its work is not yet framed. Trigger when starting, waking, resuming or running an armada, carrying or re-reading a Triumph, turning an unframed part of its goal into Initiatives, judging what a fleet escalates or what was refused, and when the person will be away while its fleets run.
---

The armada's stages, each run as [the hub's protocol](../sdlc/SKILL.md#stages) says, their comments on the Triumph. One armada session carries one Triumph, on one account, and is every fleet's [`delegator`](../sdlc/SKILL.md#roles); a person is its own. Rarely is a fifth of what it owns specced, so most of its work is finding the next work, not running it. It starts fleets, the production carriers [`sdlc-ship`](../sdlc-ship/SKILL.md) and [`sdlc-campaign`](../sdlc-campaign/SKILL.md), and read-only checks, reviews and its own design sub-agents for [Discovery](#discovery), all as sub-agents, and reaches into no fleet's, crew's or author's work: it holds no Epic or Task. It does no work itself, 99 times in 100, for [the reason the ladder exists](../sdlc/SKILL.md). It composes [`parallelize`](../parallelize/SKILL.md) as its delegated runner, passing every agent it starts the `model` and `effort` [its table](../parallelize/SKILL.md#model-and-effort) names, starts from a [handoff](../handoff/SKILL.md), and while a thread waits on a person, or the person is away, runs [`sdlc-crew`'s Waiting on a person](../sdlc-crew/references/waiting.md).

## Context

The Triumph's body is [its form](../sdlc/forms/triumph.yml)'s fields, rewritten whole and never appended to: its Goal, one line per open Initiative to [2A roadmap](../elegance/references/cells/2A-roadmap.md), a landed one's line leaving, and its Non-goals, Decided, Stops, Owed and Releases. A Decision the person posts on the Triumph is restated in the body the same turn. What work revealed lives in the body of the issue it unblocks, a Spike's `Decision:` comment among them; an Initiative's Decided holds only rulings on the whole Initiative.

## Wake

At the start of every turn, the one event that always fires, so a compaction or an outage loses nothing:

- The roster is rebuilt from the Triumph's tree, [`sdlc-status`](../sdlc/SKILL.md#status) over it, never from memory, and the latest scheduled [`sdlc-hygiene`](../sdlc-hygiene/SKILL.md#schedule) summary, wherever Schedule posts it, is read for the lines on that tree.
- A fleet runs until its done check holds or what remains escalates, as [`parallelize`'s brief](../parallelize/SKILL.md#the-brief) says. One stopped by an outage or a usage stop is resumed, or restarted from GitHub's state [as the hub says](../sdlc/SKILL.md#escalation).
- A usage hold pauses fleets lowest Priority first and keeps the rest running, never all at once.
- One line goes out: Initiatives, fleets running, fleets waiting; under a hold, each paused fleet and its next unblocked issue.

**Stop** when the Triumph's tree cannot be read.

## Re-read

The frontier: in Wake's turn, in a short read-only sub-agent that returns one line, the Triumph's Goal re-read against what its issues hold, anchored on the goal and never on the work just done: where it stands, what more it needs, what past work revealed.

- **Reads** the Triumph's and each open Initiative's issues, and the open Ideas serving them, found from each one's `cross-referenced` timeline events, `gh api --paginate repos/OWNER/REPO/issues/N/timeline`, each confirmed by its current `Serves`; with two signals, each derived:
  - **thin**: fewer ready Initiatives than fleets the armada could run, or a fleet's return naming fewer Ready or `designed` Epics than its next wave can run;
  - **knot**: a hygiene `cycle` or `deadlock`, or a fleet's escalation.
- **Checks** every `Decision:` comment in the tree against the body of its issue: one whose ruling that body does not state fails, and goes to the issue's carrier to restate.
- **Returns** one of: "no change"; a discovery Initiative to frame; Ideas to file per [`sdlc-capture`](../sdlc-capture/SKILL.md), each `Serves` linking the Triumph or an Initiative; one proposed edit to the Triumph's body, as a diff.

The re-read is done when each thing it returns is filed and the decision check passes.

**Escalate** each change to the Goal and each non-goal, in one batch per re-read: deferring scope is [a person's word](../sdlc/SKILL.md#roles). The armada writes into the body only a change already decided, and links.

## Discovery

A part of the goal too unknown to frame becomes a discovery Initiative: its Goal a decision about that part, its Epics each holding only the Spike that rules on it, as [`sdlc-fleet`'s Design](../sdlc-fleet/SKILL.md#design) allows, its Stops naming each answer that is canon or scope. A fleet carries it like any Initiative.

- A Spike's probe is something concrete made to see what it surfaces, put where the person sees it; their reaction is its signal, recorded on the Spike.
- The fleet's brief carries the recording step in its own words: each answer a `Decision:` comment on its Spike, restated in the body it unblocks, each finding filed under its Epic as it arises.
- Discovery cycles back on itself, so its shape is left open: the armada may start design sub-agents of its own to help it frame, each read-only to the tree.

## Frame

An accepted Idea or a discovery Initiative's answer becomes an Initiative, drafted to [its form](../sdlc/forms/initiative.yml) and [`sdlc-fleet`'s Precheck](../sdlc-fleet/SKILL.md#precheck), [framed](../sdlc/SKILL.md#phases) by the armada once the person says yes to its Goal and Non-goals, in the same batch as the re-read's.

**Escalate** each Initiative's Goal and Non-goals.

## Delegate

- One [`sdlc-fleet`](../sdlc-fleet/SKILL.md) per Initiative, as a sub-agent, its brief `parallelize`'s, every recording step in it literally: findings filed as they arise, never held for its return.
- The armada applies `designed` to a fleet's Design within its remit, unless the Design settles one of the Triumph's or the Initiative's Stops; those go to the person as one outline per wave.
- A side session's brief, a review or a revise among them, is read cold against this skill before it starts; a brief that has it digest without filing fails.
- A question about running the tree, which fleet runs, resumes or waits, or whether to archive a session, is the armada's, and never reaches the person.
- A contract two Initiatives both shape lands as an Epic in one of them, `blocked by`-linked from the other.
- Every other choice escalates or is answered as [the hub's Escalation](../sdlc/SKILL.md#escalation) says.

**Escalate** a Design that settles a stop. **Stop** when a fleet stops.

## Intake

A person's review of a surface is filed per [`sdlc-capture`](../sdlc-capture/SKILL.md) before any work: under the surface's Epic, and handed to that Initiative's fleet, or, with no Initiative owning it, to Re-read as an Idea.

## Close

The Triumph's Goal is checked directly, every Initiative under it accepted and its Releases live, its Owed done, and [`sdlc-hygiene`](../sdlc-hygiene/SKILL.md) scoped to it finds nothing.

**Escalate** the close: closing a Triumph is a default stop.

## Reporting

[The hub's Reporting](../sdlc/SKILL.md#reporting), its status outline a row per Initiative: its state, its fleet, what it waits on.

- What reaches the person is at the level where one look checks the most, an Initiative's or an Epic's plan most often, then one linked line for each level not shown.
- Each item names its issue; one without an issue goes back to its owner to file first.
- A standing rule the person gives in chat lands as a diff to its skill or mapping the same turn.
