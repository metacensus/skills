---
name: parallelize
description: Organize any body of work too large for one context across agents sharing one working tree — cut it into units, schedule them by dependency, and give each the coordination it needs and no more. Trigger when the user asks to parallelize, fan out, orchestrate, or run work across subagents, or when a task spans more units than one agent should carry.
---

> Vision without execution is hallucination, but execution without coordination is chaos.

**Coordination is the price of limits.** An executor is bounded by bandwidth, how much it does at once, and by memory, how much it holds at once. Work split for bandwidth runs in parallel; work split for memory can be finished at all. Every split is a seam, and every seam must be coordinated. Only an executor with unlimited bandwidth and memory — a limit no real one reaches — would need none; every real one pays, so the aim is the organization that pays least: not a shapeless swarm, which coordinates everything, but a semi-hierarchical team whose members share context.

The orchestrator keeps the map, the contracts, the schedule, and each agent's summary — nothing else. Its memory is the scarcest in the system.

## What the work answers

This skill does no work of its own. Whatever defines the work — one skill, several, or the request alone — answers five questions:

- **Units** — what one piece of work is, within a given scope.
- **Edges** — how to find which units depend on which.
- **Action** — what is done to a unit.
- **Done** — the check that proves a unit is finished.
- **Checks** — which checks judge a unit, and the standard each holds it to, if any; the loop is [`elegance`'s](../elegance/SKILL.md#the-review-loop). The work names a check, never how it runs.

Where an answer is missing, derive it from the work and say which you derived.

## Edges decide the cut

- **Tight** — one unit cannot be done without seeing inside the other: a file and its only caller, a doc and its human twin. Keep both in one unit.
- **Contract** — one unit depends on a small, statable surface of the other: a signature, a glossary, a governing doc. A clean cut. If what crosses cannot be said in two sentences, the edge is tight.
- **Loose** — awareness without dependency: a cross-reference, a "see also". No ordering, but write down what crosses.

## Partition

Cut at contract edges and never finer. Merge a unit too small to repay an agent's startup into its neighbour; split one too large for a context only at its internal contracts.

Three strategies, strongest first. **Hub extraction**: the item most others depend on, plus what is reachable only through it, becomes one unit built first — the rest usually falls apart. **Branch peeling**: large branches used by one parent go in parallel; the trunk assembles them last. **Grouping** by owner or destination, when the dependencies suggest nothing better.

## Owning and sharing

**Execution is exclusive.** Every item has exactly one owner at a time, and write-sets in a wave never overlap — scratch space included.

**Context is shared.** Agents that load the same contracts and skills settle most questions alone; shared context is coordination nobody has to do.

**Information moves laterally.** A unit that finds a change belonging to another unit's items proposes it to that owner, in the review loop; at the cap the orchestrator decides. A shared file with many proposers gets a steward, often the orchestrator, who owns it and takes proposals.

**Traffic measures the cut.** Heavy exchange across an edge means it was tight; merge those units at the next wave.

## Decide before fanning out

Some edges cannot be classified until someone decides something: a naming rule, a scope, a layout. Research first, in one agent, and bring the decisions that are the user's to the user. Left to authors, each decides differently.

## Contracts

Pin a contract where several units depend on it or where changing it later is expensive; elsewhere suggest a shape. Pinned contracts live in files agents read, not only in prompts. When a contract changes, everything downstream of it is suspect until re-checked.

## Waves

A wave is every unit with no unfinished dependency, run in parallel; the real parallelism is the widest set of units with no path between them. A consumer may start before its producer finishes once the contract between them is pinned. Cap concurrent agents by review capacity and conflict cost, not throughput. Skip units already correct.

## The brief

Each brief opens with the agent's **remit**: the choices it owns, its grants in [the hub's form](../sdlc/SKILL.md#roles), and where the rest escalate, [as the hub says](../sdlc/SKILL.md#escalation). Then come its **items**, listed, its **write-set**, its **read-set**, the **skills** it loads — every one that governs its items, and each check's standard, named rather than left to trigger — the **contracts** it honours, its **neighbours** (who owns the items it may propose changes to, and how to reach them), its **done** check, and a **return** of a compact summary as its final message: what it did, contract changes it proposes, open questions. Nothing in a brief may assume a tool the agent type lacks. The runner decides whether each check runs as an agent or inline, a delegated runner as any other. Git stays the orchestrator's unless the remit hands it down.

A delegated runner ends no turn until its done check holds or what remains escalates, since a delegated agent is not re-invoked once its turn ends. It starts the agents it waits on in the foreground, several in one message when they run in parallel, so their reports return as tool results. It waits on CI, a PR head or any other outside condition with a command that exits when it holds, as [`sdlc-author`'s Waiting](../sdlc-author/SKILL.md#waiting) says: in the background while other work remains, else in the foreground, re-run each time its timeout passes.

## Model and effort

The caller passes both to every agent it starts, by what the agent does:

| The agent | Model · effort |
|---|---|
| looks up, extracts or formats; flags every span a list reaches, weighing none; applies a mechanical sync: a re-pin, a rebase, a trim | haiku · low |
| researches, summarizes, builds to a confirmed Design, or reviews work against what is written | sonnet · medium |
| runs a crew or fleet, builds novel work, debugs, weighs security or what a change breaks, or is the check before a step that cannot be undone | opus · medium |
| makes a Design as a sub-agent, or builds at length on its own with no confirmed Design to follow | opus · high |

A named agent carries its row as `model:` and `effort:`. A skill that names its agents' models, a [handoff](../handoff/SKILL.md)'s Environment, or the person overrides the table.

## Integrate and land

The orchestrator decides what reaches it at a cap and applies proposals to the files it stewards, then runs the whole-system check. What it relays to a person goes as [`sdlc`'s Reporting](../sdlc/SKILL.md#reporting) says: each item once, the outline only on request or when all work waits on them. When the user has handed it the branch, it commits each unit as it lands, following [`sdlc-author`'s Open](../sdlc-author/SKILL.md#open), so the pull request is a live view of the work in dependency order.
