---
name: sdlc
description: The issue lifecycle on the Triumph/Initiative/Epic/Task/Bug ladder, and the `sdlc-mapping.md` that binds it. Trigger when setting a repository up for issues, writing or auditing an `sdlc-mapping.md`, asking how issues, labels, boards or status work or whether an issue is ready, and reporting up to a person.
---

**The ladder exists for focus.** Each tier holds one scope and only the context that scope needs, so every agent decides with what its choice turns on and nothing more; that protection of focus and context is what makes outcomes better and decisions clearer. A tier that does a lower tier's work spends its context on detail it does not own and blurs whose decision each is, so a delegator hands work down and decides, and 99 times in 100 does none of it itself.

## The ladder

| Jira | GitHub | Notes |
|---|---|---|
| **Theme** | Issue `type: Triumph` | A stage of the roadmap carried to done. Holds its Initiatives and the Rollout that ships them, and takes no parent. Body: [its form](forms/triumph.yml). |
| **Initiative** | Issue `type: Initiative` | A finish line: one outcome. Holds the Epics that exist for it, two or more by preference; the only parent an Epic takes. One held for a later stage holds only work that waits for it. Body: [its form](forms/initiative.yml). |
| **Epic** | Issue `type: Epic` | Weeks. Holds Tasks. |
| **Story / Task** | Issue `type: Task` | Minutes to days. One PR. |
| **Spike** | Issue `type: Task`, titled `Spike: …` | Its deliverable is a decision. |
| **Bug** | Issue `type: Bug` | Same size as Task. |
| **Publish** · **Release** · **Rollout** | Issue `type: Publish`, `Release`, `Rollout` | Production: one version out, one change to production, Releases in order. [production](references/production.md). |
| **Sub-task** | *none* | A Task wanting children is an Epic. |
| **Idea** | Issue `type: Idea` | Not work: no parent, no children, never `ready`, never built from. It becomes work only when accepted, by a retype and a parent set in one step. Body: [its form](forms/idea.yml). |

Bars come from `elegance`: [2A roadmap](../elegance/references/cells/2A-roadmap.md) for Triumph, [3A design](../elegance/references/cells/3A-design.md) for Initiative, [4A plan](../elegance/references/cells/4A-plan.md) for Epic, [5A criteria](../elegance/references/cells/5A-criteria.md) for Task and Bug.

A Task files where its PR lands, unless whoever carries the Epic keeps it beside the Epic; then its Verification names the repo it runs in. An Epic files where most of its work lands; an Initiative, where its delegator names, else the home the mapping suggests.

## Mechanisms

| Mechanism | Carries |
|---|---|
| **Type** | Triumph / Initiative / Epic / Task / Bug, Idea, and Publish / Release / Rollout, set org-wide; no others. Outside an organization, the title states it. |
| **Parent / sub-issue** | An Initiative's or Rollout's parent, if any, is a Triumph; an Epic's, an Initiative; a Task's or Bug's, an Epic: `gh issue edit N --parent P`, cross-repo within one account. An Idea takes none; its `Serves` field links the goal it would serve. |
| **Dependency** | `blocked by` / `blocking`: the issue cannot start while its blocker is open, `gh issue edit N --add-blocked-by M`. A wait to finish is never linked; it is checked where the issue closes. An agent reads a blocker typed Publish, Release or Rollout by title and state alone, and never walks its blockers. |
| **Production** | Work relates to a Publish, Release or Rollout by `blocked by` alone, as [production](references/production.md) says: read it when work ships in, adopts, or is blocked by one. |
| **Label** | Three roles, named by the [mapping](#the-mapping): `ready` (see [Ready](#status)), `designed` (a person can read the issue alone and know what will be built) and `deviated` (see [Closing](#closing)). |
| **Board** | A projection of [status](#status) and Priority, per the mapping's Boards rows, the default board holding the rest; [Setup](#setup) builds it. Writing to it needs the `project` scope. |
| **Priority** | The organization's Priority issue field, on the issue. People set it on Initiatives and on any issue that differs from its parent; a blank one inherits its parent's, raised to the highest of the open issues it blocks, a Publish, Release or Rollout aside. The mapping's Priority rows say what each value means on each board; work held for a later stage sits at its lowest until `--reset` re-ranks it. |

Driving `gh` from zsh, these post the wrong thing without an error:

- **Lists.** zsh does not word-split an unquoted variable, so `for n in $list` runs once on the whole string: a list iterates as an array, `ns=(12 34); for n in $ns`, or a line at a time, `… | while read -r n`.
- **Bodies.** `gh api … -f body=@FILE` posts the literal `@FILE`, and `-F body=@FILE` the file. A body file is named for its issue, `body-343.md`, so a reused scratch name cannot post one draft's text under another, a private draft into a public repository among them.
- **References.** `--parent`, `--blocked-by` and `--add-blocked-by` take a number in `-R`'s repository, else the issue's URL, never `OWNER/REPO#N`; `--project` takes the board's title.

## Status

Derived from GitHub facts alone by `node ${CLAUDE_PLUGIN_ROOT}/scripts/sdlc-status.mts OWNER/N | OWNER/REPO#N... --mapping PATH`, which prints each issue's status, taking `ready` as curated, its Priority and its Initiative; `--apply` moves its cards, archives one whose status has no column, and fills a blank Priority or [inherited field](references/mapping.md); `--reset` makes everything under the issues it names inherit Priority again, which is how a subtree is re-ranked. The last row that holds names it.

| Status | Holds when |
|---|---|
| Backlog | open |
| Blocked | open, with an open `blocked by` |
| Ready | open, `ready`, unassigned, no open `blocked by`, and the body carries its form's required fields |
| In progress | open and assigned; a parent, also once a child is In progress, In review or Done |
| In review | an open PR closes it |
| Done | closed **completed** |
| Dropped | closed **not planned** |

An Idea has no status and goes on no board; its list is `type:Idea is:open`.

Work starts only on a Task or Bug in Ready, highest Priority first, `gh issue list --search 'label:<ready> no:assignee -is:blocked type:Task,Bug'` with the type in the title outside an organization, or on one assigned to the acting identity.

## Roles

| Role | Takes | Default |
|---|---|---|
| `delegator` | what the delegate cannot own: a stage's escalation or stop, filing an Initiative or Epic, a root issue | whoever handed the work over, the user or an agent at a wider scope; else the person who started the work, on whom the run waits |
| `reviewer` | a PR's review | `CODEOWNERS`, else none |

A **remit** is what a delegator writes when handing work down: the choices the delegate owns. A comment relying on one cites it. Each grant it carries names its exact action and target, "merge PR #N into main", and covers that one action unless it says it is standing: a permission check weighs a delegate's calls against its own brief, so a grant naming only a verb clears nothing, and a command chaining writes with `&&`, `;` or a loop is weighed as a whole and clears none: each write is its own command. A choice is the delegate's when nobody outside its unit has to agree, [`elegance`'s scope test](../elegance/references/scope.md#which-tier-is-this), or when the remit hands it down; otherwise it escalates. Changing how the plan is carried out stays with the delegate; changing the plan escalates. Deferring scope is a person's word; inside its remit an agent decides reversible operational calls itself, neither deferring nor escalating them.

A remit hands choices down short of its **stops**, the kinds of choice, or the issues by name, that escalate however much else it hands over. Unless the remit names its own, they are a fact only a person knows, canon or ontology, policy, a message to others, a choice a person raised or its giver decided, and closing an Initiative or a Triumph. `designed` is applied by the issue's delegator, never by the agent whose Design proposed it.

An agent three tiers below a session has no Agent tool, so the checks and reviews it would start are started by its delegator.

An agent acts, or escalates in a comment:

| Action | Task / Bug | Epic / Initiative |
|---|---|---|
| Type, and labels but [`ready` and `designed`](#phases) | may | escalate |
| Parent or stated `blocked by` | may | escalate |
| Close an issue it carries, completed as planned | may | may |
| Assign; close another's issue or edit its body | escalate | escalate |

A request to pick an issue up is the delegator's yes to assigning.

## Escalation

A delegate **escalates** a choice it cannot own, **consults** a person on a question whose choice stays its own, and **reports** what its delegator should know and need not answer. A delegator may **steer**, **halt** or **query** its delegate unprompted.

What goes up is sized to the receiver's scope: the choice, its options and a recommendation, never the work behind them. To a person it goes as [Reporting](#reporting) says.

An escalation climbs one tier at a time. Each tier answers it within its remit or hands it to its own `delegator`, and a person, the last tier, receives only what no agent's remit reaches.

A refusal stops the method it names, not the goal. An agent never retries the refused command, nor reaches it by another identity, script or tool; a different method to the same end, one the refusal's reason does not reach, run under the agent's own grant, goes first: a tracked foreground run for a refused detached one, one git step per call for a refused chained commit and push.

A refused action no such method reaches climbs one tier at a time, and no sibling or lower agent retries it. Each tier reads its target and judges it against its own work. An action that work needs, inside the delegate's remit and the tier's grant, it runs once in its own session. An action the work does not need stays refused, and the tier corrects the brief. An action no agent's grant reaches goes to the person once.

A delegate that cannot be resumed, its session gone or its context lost, is restarted by its delegator from what GitHub holds: its issue, its children, its PRs and their heads. The delegator does not take the work over, 99 times in 100.

## Handoff

A fresh session starts from a [handoff](../handoff/SKILL.md).

## Reporting

**A person's attention is spent once per item.** What goes up to a person — an escalation, a consult, a report — names each item once, in the turn it arises or changes. A later turn repeats nothing unchanged, no rolling "still for you" or "still to do"; what a run holds for the person is [`human-queues`](../human-queues/SKILL.md)'s.

**State outside the transcript is read, not recalled.** A claim that something is merged, published, deployed, released, stopped, sent, written or exists rests on a read made this turn; one not yet read is reported as unread.

**The status outline** goes out only when the person asks for status, or when all work waits on them. Their queue leads it, their acts alone, ordered by what each unblocks; the rest is the product's state, never the orchestration's: no agent names, PR churn or process narration.

A decision made in chat is recorded on its issue the same turn.

[`human-output`](../human-output/SKILL.md) gives each item, and the outline, its shape.

## Stages

Each stage belongs to a skill. It runs its own checks and the mapping's Checks rows for its stage and paths, then posts one comment, on the PR for a reviewer and on the issue otherwise, unless a filed issue or a label it applies already says it:

```markdown
### <skill> · <Stage>: pass|escalate|stop
- [x] <check>
- [ ] <check>: <what failed>
```

| Ends in | When | Then |
|---|---|---|
| pass | every check holds, a finding applied as written among them | proceed |
| escalate | a choice that is not the delegate's would pass it | the `delegator` takes it, as [Escalation](#escalation) says |
| stop | there is no way forward | the same climb |

A comment naming a private repository lands only in a private one.

## Phases

Every tier runs three phases. Its delegator frames and accepts; the skill that carries the tier, its carrier, designs, works and reviews, in [stages](#stages) of its own. The steps mirror around the work, and nobody confirms their own:

| Phase | Step | Whose | Asks | Answered by |
|---|---|---|---|---|
| **Design** | Frame | `delegator` | what is the problem? | `ready` |
| | Design | the carrier | what is the plan? | `designed`, applied by the `delegator` |
| **Delivery** | Work | the carrier | · | a PR, or the children closed |
| | Review | the carrier | did we follow the plan? | a cold reviewer's verdict, and `deviated` |
| **Record** | Accept | `delegator` | did we solve the problem? | the close kept or reopened |

Each step hands on, in turn, the issue, the Design, the PR or the children, and the record. Two steps send work back: a Review finding to Work, and a miss at Accept, reopening the issue, to Design.

Design meets the bar [the ladder](#the-ladder) names; an Epic's or Initiative's Delivery is its children's whole lifecycle; Delivery ends in a delivery record, which Accept reads: what landed and where it left the plan, in [4C](../elegance/references/cells/4C-merges.md), or [3C](../elegance/references/cells/3C-release.md) for an Initiative.

**Frame** checks an issue's body before it is `ready`: its type, parent and repository as [the ladder](#the-ladder) and [Mechanisms](#mechanisms) say; its [form](forms/)'s required fields; the bar its type takes, a Spike's decision standing as its criterion; the problem first, with its evidence, naming a solution only where one is decided or is itself the constraint; no emojis, nothing its evidence does not supply, and no line breaks inside a paragraph; and everything that must hold before an [irreversible step](../../agents/code-review.md), each its own criterion. On a pass the `delegator`, or a delegate whose [remit](#roles) names it, applies `ready`, with `designed` when the body settles every choice and none is a [stop](#roles), then [`sdlc-status --apply`](#status); anyone else escalates the pass. A parent's children are framed only once all are filed, so Frame reads the whole set.

**Accept** checks a closed issue against its frame: its Goal, criteria and Non-goals observed where the work now lives, on the default branch or the version released, and its record read for deviations and what was accepted unchecked; never its diff, which review read. A miss reopens the issue with `ready` and without `designed`, naming what is unmet. It follows the close, except where closing is one of the remit's [stops](#roles): an Initiative's, and any issue the stops name.

| Tier | Frames and accepts | Carrier |
|---|---|---|
| Task, Bug | [`sdlc-crew`](../sdlc-crew/SKILL.md#delegate), else a person | [`sdlc-author`](../sdlc-author/SKILL.md) |
| Epic | [`sdlc-fleet`](../sdlc-fleet/SKILL.md#delegate), else a person | [`sdlc-crew`](../sdlc-crew/SKILL.md) |
| Initiative | [`sdlc-armada`](../sdlc-armada/SKILL.md#frame), else a person; its close a person's | [`sdlc-fleet`](../sdlc-fleet/SKILL.md) |
| Triumph | a person | [`sdlc-armada`](../sdlc-armada/SKILL.md) |

A production tier runs Plan, Change and Verify instead, as [production](references/production.md#phases) says.

A Spike is design work carved into a Task, at any tier: its answer is confirmed by the parent's delegator, the `designed` gate one tier up, and Accept checks it. `sdlc-review` and [`sdlc-hygiene`](../sdlc-hygiene/SKILL.md) are drift checks on triggers of their own, not phases.

## Closing

| Outcome | Close |
|---|---|
| Done as planned | **completed** |
| Done differently | **completed** + `deviated`, from the review's verdict, which names how; without a PR, from whoever closes it |
| Spike answered | **completed** + a `Decision:` comment, once its parent's delegator confirms the answer and it is in the body that reads it |

Completion is not deviation: a plain **completed** closes with no escalation. The issue holds the problem and its Design the solution, so a Design settling what the body left open is no deviation; contradicting the body, or settling a [stop](#roles), is. `deviated` and **not planned** escalate to the `delegator`.

A child's `deviated` is its own: its parent's delivery record names it, and the parent closes `deviated` only for its own departure from its Design.

## Linking an issue to its branch and PR

- `Closes #N` in the PR body, `Closes OWNER/REPO#N` across repositories.
- `gh issue develop N --name <branch>`, under the name [`sdlc-author`'s Implement](../sdlc-author/SKILL.md#implement) gives, at its [Open](../sdlc-author/SKILL.md#open) before the push: it creates the remote branch. When one already exists, or it cannot run, skip it and rely on `Closes #N`. **`--name` is required**. Add `-R OWNER/REPO --branch-repo OWNER/PR-REPO` when the issue and the PR live apart.

## The mapping

`sdlc-mapping.md` binds the lifecycle to an organization; see its [schema](references/mapping.md).

## Setup

Once per repository, before filing there, [Setup](references/setup.md) runs.
