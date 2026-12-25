> Every organization on the Triumph / Initiative / Epic / Task / Bug ladder shares one lifecycle; its `sdlc-mapping.md` binds it ([mapping](references/mapping.human.md)).

**The ladder exists for focus:** each tier holds one scope and its context alone, for better outcomes and clearer decisions; a delegator does no delegate's work 99 times in 100.

Fires: setting up issues, writing a mapping, asking how status works, reporting up. Setup runs first.

Backlog → Ready → In progress → In review → Done (↘ Blocked, Dropped)

## The ladder

|Jira|GitHub|Size|
|---|---|---|
|Theme|`type: Triumph`|a roadmap stage; its Initiatives and Rollout, no parent|
|Initiative|`type: Initiative`|one outcome; its own Epics, ≥ 2 preferred|
|Epic|`type: Epic`|weeks|
|Story / Task|`type: Task`|days, one PR|
|Spike|Task titled `Spike: …`|a decision|
|Bug|`type: Bug`|as a Task|
|Publish · Release · Rollout|`type: Publish`, …|production: [its tiers](references/production.human.md)|
|Sub-task|·|a Task wanting children is an Epic|
|Idea|`type: Idea`|not work: no parent or children, never `ready`; accepted by a retype and a parent in one step|

![Issue types: a Triumph holding code changes, Initiative over Epic over Task and Bug, and production changes, Rollout over Release over Publish; a Publish is blocked by the Epic it ships, and a consumer's Task by the Publish it adopts; Ideas outside it, a dotted Serves line to a Triumph or Initiative](../../../skills/sdlc/figures/types.svg)

## Mechanisms

|Mechanism|Carries|
|---|---|
|Parent|Triumph › Initiative, Rollout; Initiative › Epic › Task, Bug; an Idea none, `Serves` linking its goal|
|Dependency|`blocked by`; a Publish, Release or Rollout read by title and state only|
|Label|`ready`, `designed`, `deviated`|
|Board|status and Priority, projected|
|Priority|set on Initiatives; blank inherits|

`blocked by` means can't start; a wait to finish is checked at the close, never linked.

⚠️ From zsh: a list loops as an array, never an unquoted `$var`; `gh api -F body=@FILE` posts the file, `-f` the path; one body file per issue; `--project` by title; a parent or blocker outside `-R` by URL.

## Status

`sdlc-status.mts OWNER/N --mapping PATH [--apply] [--reset]` derives it.

|Status|Holds when|
|---|---|
|Backlog|open|
|Blocked|an open `blocked by`|
|Ready|`ready`, unassigned, unblocked, fields filled|
|In progress|assigned|
|In review|an open PR closes it|
|Done|closed **completed**|
|Dropped|closed **not planned**|

An Idea has no status and no board: `type:Idea is:open`.

Work starts on a Ready Task or Bug, highest Priority first.

## Roles

|Role|Takes|
|---|---|
|`delegator`|what the delegate cannot own; default, whoever handed over the work|
|`reviewer`|a PR's review; default `CODEOWNERS`|

A **remit** hands choices down short of its **stops**: by default a person's fact, canon, policy, a message to others, a choice a person raised or its giver decided, closing an Initiative or a Triumph. Each grant names its action, its target and whether it stands, one write per command. Deferring scope is a person's; a reversible operational call inside the remit is the agent's own. `designed` comes from the delegator, never the Design's author. An agent acts on a Task or Bug, ⛔ on an Epic or Initiative; assigning and editing another's issue ⛔. Three tiers below a session there is no Agent tool: the delegator starts the checks.

## Escalation

A delegate ⛔ escalates a choice it cannot own, one tier at a time. A refusal stops its method, not its goal: a method its reason doesn't reach goes first, never the command again by any identity or script. Else it climbs, never retried below: a tier runs it once if its work needs it and its grant reaches, else fixes the brief; the person only when no grant does. An unresumable delegate restarts from GitHub.

## Handoff

A fresh session starts from a [handoff](../handoff/SKILL.human.md).

## Reporting

Each item goes up once, when it arises or changes; nothing unchanged repeats. Merged, deployed, sent or exists only from a read this turn; else said unread. A status outline only when asked, or when all waits on the person: their queue first, by what it unblocks; product, not process. A decision made in chat goes on its issue the same turn. Shape: [`human-output`](../human-output/SKILL.human.md).

## Stages

A stage runs its checks and posts one comment:

```markdown
### <skill> · <Stage>: pass|escalate|stop
```

|Ends in|Then|
|---|---|
|pass|proceed|
|escalate|the `delegator` takes it, [escalation](#escalation)|
|stop|the same climb|

## Phases

![The flows: a code tier runs Frame, Design, Work, Review, Accept, a finding returning to Work and a miss reopening to Design; a production tier runs Plan, Change, Verify; each pairs its mirrored questions](../../../skills/sdlc/figures/flows.svg)

![Inside sdlc, each code and production tier's carrier and the agents its steps start, its Work fanning out to the tier below; project management beside them; the standards, communication and dev skills outside](../../../skills/sdlc/figures/carriers.svg)

The delegator frames and accepts; the carrier designs, works and reviews.

|Tier|Frames and accepts|Carrier|
|---|---|---|
|Task, Bug|[`sdlc-crew`](../sdlc-crew/SKILL.human.md#delegate), else a person|`sdlc-author`|
|Epic|[`sdlc-fleet`](../sdlc-fleet/SKILL.human.md), else a person|`sdlc-crew`|
|Initiative|[`sdlc-armada`](../sdlc-armada/SKILL.human.md), else a person; its close a person's|`sdlc-fleet`|
|Triumph|a person|`sdlc-armada`|

**Frame**: the delegator applies `ready` once the body meets its type, parent, repository, form, bar and problem first; `designed` too when it settles every choice short of a stop.

**Accept**: the delegator checks a closed issue against its frame, never its diff; a miss reopens it with `ready` and without `designed`. It follows the close, but an Initiative's, and any a stop names, wait on it.

## Closing

|Outcome|Close|
|---|---|
|Done as planned|**completed**|
|Done differently|**completed** + `deviated` from the review, ⛔|
|Not planned|**not planned**, ⛔|

A child's `deviated` stays its own, in its parent's record. The issue holds the problem, its Design the solution: a Design settling what the body left open is not `deviated`; contradicting the body, or settling a stop, is.

## Linking an issue to its branch and PR

`Closes #N` in the PR body; `gh issue develop N --name <branch>` before the push.

## Setup

Once per repository, before filing: [setup](references/setup.human.md).
