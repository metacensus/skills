---
name: sdlc-crew
description: Carry an Epic from its Design to closed with a crew — an author per child, a fresh reviewer per PR, a delegator holding the plan. Trigger when running, orchestrating or delegating an Epic's children across agents, designing an Epic's children, asking what the crew's delegator does next, when a thread waits on a person or every thread is about to halt, and when a person will be away while agents run.
---

The delegator's stages, each run as [the hub's protocol](../sdlc/SKILL.md#stages) says, their comments on the Epic. The agent running them is every author's [`delegator`](../sdlc/SKILL.md#roles), and whoever handed it the Epic is its own. Under an Initiative, its delegator is [`sdlc-fleet`](../sdlc-fleet/SKILL.md), and the Initiative's Decided and Stops bind it as its own. It composes the sdlc flows and [`parallelize`](../parallelize/SKILL.md), passing every agent it starts the `model` and `effort` [its table](../parallelize/SKILL.md#model-and-effort) names, and carries no child itself. Run as a sub-agent, it starts and waits on agents as [`parallelize`'s brief](../parallelize/SKILL.md#the-brief) says. It reports up as [the hub's Reporting](../sdlc/SKILL.md#reporting) says, and while a thread waits on a person, or the person is away, runs [Waiting on a person](references/waiting.md). It starts from a [handoff](../handoff/SKILL.md).

## Precheck

- The Epic is framed: open, `ready`, its body carrying its form's required fields.
- The [mapping](../sdlc/SKILL.md#the-mapping) is read whole.
- The comment cites the delegator's own remit: which labels, merges, closes and branches it was handed, its stops, which checks its environment cannot run that it accepts unchecked.
- [`design-check`](../../agents/design-check.md) has read the family, run as an agent.

**Pass** goes to Design, which on an Epic carrying `designed` only files the children its body names, or to Plan on an Epic holding only a Spike, which designs once its Spike lands. **Escalate** an Epic not yet framed, which is its own delegator's, a fix the delegator may not [make](../sdlc/SKILL.md#roles), and a question of `design-check`'s on an Epic Plan takes; Design answers the rest. **Stop** on an Epic closed.

## Design

- The comment proposes the Epic's plan, to the bar [the ladder](../sdlc/SKILL.md#the-ladder) names: a human version, then its children, filed or to file, each a line with its type, goal and `blocked by`; its non-goals; the contracts its children share; and each change it asks of the Epic's body.
- Each child, filed or to file, is checked against the Epic's goal and, under an Initiative, its Goal and Non-goals: one out of scope leaves through [`sdlc-capture`](../sdlc-capture/SKILL.md#capture), under no forced parent.
- It answers each of `design-check`'s questions; one left open holds only what it rules on, as [Waiting on a person](references/waiting.md) says.
- Once its delegator applies `designed`, the children file per [`sdlc-capture`'s File](../sdlc-capture/SKILL.md#file), against [4A plan](../elegance/references/cells/4A-plan.md), each blocker before what it blocks, `--parent` the Epic and `--blocked-by` each stated blocker: at least one, a lone Spike enough.

**Escalate** until its own delegator applies `designed`; nothing files before. **Stop** when the Epic fails its bar.

## Plan

`parallelize` answered: units are the children; edges their `blocked by` and the contracts their write-sets share, a renamed term grepped across the repository before any brief; the action is [`sdlc-author`](../sdlc-author/SKILL.md); done is [the hub's Closing](../sdlc/SKILL.md#closing); the checks, [`sdlc-review`](../sdlc-review/SKILL.md) per PR.

- Every `blocked by` edge is inside the Epic, set by its Initiative's Plan, or to a [Publish, Release or Rollout](../sdlc/references/production.md), and the graph has no cycle.
- The Epic blocks the earliest open Publish that holds, as [Joining a Publish](../sdlc/references/production.md#joining-a-publish) says; its Tasks do instead where they ship in different Publishes, or where [the deadlock rule](../sdlc/references/production.md#shipping) moves the edges.
- The contract lands first, pinned in a file its consumers read, and merged before a consumer starts.
- A wave holds only children whose blockers are closed.
- No two write-sets in a wave overlap: a file several children edit has one owner, the others route their changes to it as neighbours; a line no child owns goes to one, or to a child filed for it.
- Before a wave of worktrees, free disk is read, `df -h <repo>`, and the wave sized or held so it leaves room for the container VM and builds. Under 10 GiB free, `node ${CLAUDE_PLUGIN_ROOT}/scripts/wt-sweep.mts <root> --apply` runs first; if free disk is still under the floor, the wave holds and the delegator is escalated the sweep's list.
- A sync wave, one unit after the wave in flight, carries every re-pin, rebase and small finding captured since.
- The comment lists the waves, each child's write-set and contracts.

**Escalate** on a contract whose shape is the Epic's delegator's. **Stop** on a cycle, or when the children cannot be cut without overlap.

## Delegate

- Each child is framed, per [the hub's Frame](../sdlc/SKILL.md#phases), under the remit, before its brief, and accepted, per [the hub's Accept](../sdlc/SKILL.md#phases), once it closes: its Verification exits 0 on the default branch.
- A child is briefed only in [Ready](../sdlc/SKILL.md#status): nothing is authored ahead of its blockers, so every PR is based on the default branch and none stack, and an escalation's answer is waited for, never guessed.
- The delegator waits as [`parallelize`'s brief](../parallelize/SKILL.md#the-brief) says; an agent that stalls, or is cut off by an outage, is resumed with its context, never replaced on a guess; one that cannot be resumed is restarted from GitHub's state, [as the hub says](../sdlc/SKILL.md#escalation).
- Each author's brief is `parallelize`'s, opening with its remit, its grants in [the hub's form](../sdlc/SKILL.md#roles); a criterion's number is pointed at in the issue's Verification, never restated. Its frictions ride its return, nowhere else.
- Reading runs in the main checkout, which nothing edits; only an edit has a tree, an author's own, under the machine's worktree root.
- An author that stopped, or whose PR closed unmerged, has its tree removed once it is clean and pushed, as [Land](../sdlc-author/SKILL.md#land) removes one.
- Every author is split at Design: one agent runs Precheck and Design, then returns; the delegator confirms its Design and applies `designed`, citing its remit, unless the Design settles one of the remit's [stops](../sdlc/SKILL.md#roles); a second, briefed with the confirmed Design, runs Implement through Land. A child already `designed` skips the first.
- The second author's brief ends at a pushed branch, and a returned author is done only once `git -C <tree> log HEAD --not --remotes` prints nothing.
- Authors spawn nothing.

**Escalate** a Design that settles a stop. **Stop** when an author stops.

## Review

- A fresh `sdlc-review` per PR, run by the delegator, never inside an author, its remit cited in the verdict; findings return as [Rounds](../sdlc-review/SKILL.md#rounds) says.
- A check the environment cannot run stays unchecked, so the verdict escalates; the delegator takes it where its remit accepts that check unchecked.
- Findings go to the author's [Respond](../sdlc-author/SKILL.md#respond), in [the review loop](../elegance/SKILL.md#the-review-loop).
- Once every child closes, the delegator starts a fresh [`delivery-review`](../../agents/delivery-review.md) over the Epic, as it starts `sdlc-review`. A deviation the Epic's goal still needs is captured as [Land](#land) captures work found in execution; the rest go in the delivery record, in its words, [a child's `deviated` staying its own](../sdlc/SKILL.md#closing).

**Escalate** a finding whose choice is not the delegator's, and the loop's cap.

## Land

- Each child lands through its author's [Land](../sdlc-author/SKILL.md#land), as its remit allows; an escalated merge or close is the delegator's where its remit reaches, a shared identity's approval never counts as one.
- A child's ruling, a Spike's decision among them, or work found in execution, is written into the criteria of each child it rules on, and sent to that child's author once briefed; the rest is captured through [`sdlc-capture`](../sdlc-capture/SKILL.md#capture), under the Epic only where it serves the Epic's goal, and Plan re-runs over the children unblocked at that moment, any captured under the Epic since among them, or Design, on an Epic not yet `designed`. A gap that changes the Epic's goal re-plans within the remit, else escalates.
- After a child lands, the delegator may re-estimate the children not yet briefed, adding, dropping, reordering or redefining them within the remit.

**Escalate** a merge the environment refuses, [as the hub says](../sdlc/SKILL.md#escalation), and a deviation the remit does not accept. **Stop** when a child's author stops on something that reopens the Epic's plan.

## Close

- Every child is closed, completed or, past a dead end, not planned.
- Each loose end is tested against the Epic's goal: one the goal needs is in scope and gets done, a child added for it citing the goal it serves; the rest are captured, unparented where no owner is obvious, for [`sdlc-hygiene`'s Adopt](../sdlc-hygiene/SKILL.md#adopt), or dropped, never made children.
- The delivery record is on the Epic: each child, its PR, who landed it, what was accepted unchecked, its Accept, and how each `deviated` child departed, in its verdict's words; what dropped, and what was [deferred](../sdlc-capture/SKILL.md#defer), each with its link and what brings it back; and each follow-up the run named, per [`sdlc-capture`'s Close-out](../sdlc-capture/SKILL.md#close-out).
- Each Spike's `Decision:` is in the Epic's body, confirmed by the Epic's delegator.
- [`sdlc-hygiene`](../sdlc-hygiene/SKILL.md) scoped to the Epic finds nothing: the tree is true in its labels, edges, cards and status, whatever it holds still open.
- The Epic is closed per [Closing](../sdlc/SKILL.md#closing): **completed** when its goal is met, **not planned** when a Spike shows the goal cannot or should not be met.

**Escalate** the close only on a dead end or the Epic's own deviation; an Epic completed as planned closes with no escalation, and its delivery record goes to its delegator for [Accept](../sdlc/SKILL.md#phases). Escalate any question the sweep leaves.
