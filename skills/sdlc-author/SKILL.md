---
name: sdlc-author
description: Carry an issue from pickup to closed, and any change in a shared repository from its first edit to merged. Trigger when picking up, starting, working, finishing or landing an issue, answering its review, or asking what work is ready; before the first edit of a change, and before any commit, push or PR; when waiting on CI or a background agent; and when merging a PR, or a merge is refused.
---

The author's stages, each run as [the hub's protocol](../sdlc/SKILL.md#stages) says, the mapping's Checks rows included. A stage fixes what it can before it reports, in an earlier stage's work if that is where the fix lies. A change with no issue runs Implement, Self-review and Open's checks, and stops where Open escalates. An action the environment refuses is not retried, nor reached through another tool, script, identity or path; a different method to the same end, one the refusal's reason does not reach, under its own grant, goes first, else it goes up, both [as the hub says](../sdlc/SKILL.md#escalation).

## Precheck

Ready work: [the hub's query](../sdlc/SKILL.md#status).

- Its body carries its form's required fields.
- Its [derived status](../sdlc/SKILL.md#status) is Ready, or In progress assigned to the acting identity, `gh api user --jq .login`.
- Every `blocked by` is closed; its parent is open.
- A blocker typed Publish, Release or Rollout is read by title and state alone; its blockers are never walked.
- A Task that bumps a dependency, an image or a submodule to a version a [Publish](../sdlc/references/production.md#shipping) carries is blocked by that Publish, the edge added where missing.
- Its card, if any, sits in its status's column, then [`sdlc-status --apply`](../sdlc/SKILL.md#status).

**Pass** goes to Design, or to Implement on an issue carrying `designed`. **Escalate** on a fix the author may not [make](../sdlc/SKILL.md#roles), such as a missing field in another's body, which is the delegator's [Frame](../sdlc/SKILL.md#phases), or on a version to adopt that no Publish carries and no registry serves. **Stop** when it is assigned to another, blocked, under a closed parent, past In progress, or an Idea, whatever its labels or assignee.

## Design

- The body is written for a person: scoped, summarized, explained.
- The comment proposes a design for what the body leaves open.
- The issue meets the bar [the ladder](../sdlc/SKILL.md#the-ladder) names for its type.

**Escalate** until the delegator applies `designed`. **Stop** when the issue fails its bar.

## Implement

- Status is In progress: assign the acting identity, then [`sdlc-status --apply`](../sdlc/SKILL.md#status).
- The branch is cut from `origin/<default>` (`gh repo view --json defaultBranchRef`) after `git fetch origin`, never from the local default branch, which is as old as its last pull: a change cut from a stale base is reviewed against code that no longer exists. A branch resumed rather than cut [syncs](#sync) before the first edit.
- It is named `<your-name>/<topic>`, `alex/retry-backoff`: the owner prefix says whom to ask about a stale branch, and the topic names the change's subject rather than a ticket or the tool that made it. An environment that pushes only under a fixed prefix (`claude/…`) keeps that prefix, the topic after it. A harness-assigned name is renamed (`git branch -m`) before the first push.
- An edit has a worktree of its own: `git worktree add <root>/<repo>/<branch> -b <branch> origin/<default>`, `<root>` the machine's worktree root. Reading, reviewing and designing make none: they run in the main checkout, or through `git show origin/<default>:<file>`, and a branch under review is read with `git show <ref>:<file>` or `git diff`. A worktree the harness made is checked: `git rev-list --count HEAD..origin/<default>` is 0, or it [syncs](#sync).
- An edit's commands run from its worktree root with absolute paths, never in another checkout. The stash stack is shared across worktrees: work set aside goes in a WIP commit, not `git stash`.
- [`elegance`](../elegance/SKILL.md) governs every line written.
- Work too large for one agent goes to [`parallelize`](../parallelize/SKILL.md), answered: units are the design's pieces, edges the contracts it settled, the action is to build each, done is its criteria and the gate, checks are `elegance`.

**Escalate** when the design or requirements shift, or new context calls the work into question. **Stop** when a criterion cannot be met, or the parent must change.

## Self-review

- The branch [syncs](#sync), so what follows runs on what will merge.
- The issue's Verification block exits 0, and so does the repository's gate, run locally even where CI repeats it. A failure that names a rule is read before it is worked around.
- Where the repository has an `elegance-mapping.md`, `node ${CLAUDE_PLUGIN_ROOT}/scripts/check-cells.mts --diff` is read as [`elegance`'s Before you finish](../elegance/SKILL.md#before-you-finish) says: an unexpected cell is an alteration to undo.
- In a public repository, [`dev-ci-github`'s pre-push check](../dev-ci-github/SKILL.md#before-a-public-push) passes before the push.

**Escalate** on a secret in pushed history. **Stop** when the Verification block cannot pass as written.

## Open

- The branch is not the default, and is named per [Implement](#implement).
- Each new record, field or file copies the exact shape of two or three siblings that solved the same problem, key by key: schema-valid is not conventional.
- Nothing derived is authored: neither what the system computes (counts, indices, lists of contents, claims over a set) nor a fact a later edit would falsify, such as "the first X in Y" or a date restated beside its field. Each fact is written once, in its field, in the present tense.
- Whatever else references an edited entity is grepped and re-read against the change.
- The diff is surgical: only the lines the change needs, no file reformatted or re-serialized, and encoding, line endings and order restored where a tool rewrote them. A PR onto another's branch carries only its own edits, a rebase or merge of their base offered as a branch of its own.
- `git --no-pager diff` is read, every line, as another's: its line count is proportional to the change, additions net of removals (`git diff --shortstat origin/<default>...HEAD`) match it, and one that only adds where it could replace says why; nothing moved that need not; no file is in it unmeant; every behavior change is tested.
- Commits match `git log` and answer to [5C](../elegance/references/cells/5C-commit.md); the PR body is drafted to [4C](../elegance/references/cells/4C-merges.md) and describes only `git diff origin/<default>...HEAD`. Both end with the session's attribution lines.
- The branch is [linked](../sdlc/SKILL.md#linking-an-issue-to-its-branch-and-pr), then pushed.
- `gh pr create` opens the PR with the drafted body and `Closes #N`. One opened before its diff is verified is a draft (`--draft`) until `gh pr ready`: [review stops on a draft](../sdlc-review/SKILL.md#precheck).
- The reviewers the remit names are requested.
- A change to what a [consumer](../sdlc/references/production.md#consumers) builds against files what each consumer owes through [`sdlc-capture`](../sdlc-capture/SKILL.md), and the PR body links each item. An edit nameable now is that consumer's adopt Task, the edit in its body, blocked by the Publish the change joins where the consumer pins a version, else by the issue the change closes. A needed edit not nameable now, a consumer behind the version the change follows among them, is one issue in that consumer. A pin bump alone, or a maybe, files nothing.
- Where the work blocks a Publish itself, not through its Epic, it joins one as [Joining a Publish](../sdlc/references/production.md#joining-a-publish) says.
- Status is In review, then [`sdlc-status --apply`](../sdlc/SKILL.md#status).

**Escalate** before the first commit or push, unless the remit hands over the branch, and on moving work that is not the author's.

## Respond

- Each finding of [the review](../sdlc-review/SKILL.md) is applied or declined, in [the review loop](../elegance/SKILL.md#the-review-loop).
- The reply on the PR lists which, and why.
- The Verification block and the gate exit 0 on the new head.

**Escalate** on a span disputed at the loop's cap. **Stop** on a finding that reopens the design or a criterion.

## Land

- The PR merges only when the `commit.oid` of the latest `pass` verdict in `gh pr view N --json headRefOid,reviews` is the PR's head and that head's checks are green, `gh pr merge --match-head-commit <sha>` making GitHub refuse a head that moved; a later push is reviewed again first. It [waits](#waiting) without sleeping, and recovers [a refused merge, or one landed by mistake](references/refused-merge.md). Where no check is required `--auto` merges at once, so a [watch](#waiting) runs first; where the repository runs no check, the review's pass alone gates.
- Where it ships, it goes out in the Publish it or its Epic blocks, cut by [`sdlc-cut`](../sdlc-cut/SKILL.md), under its Release where one holds it; the author never tags.
- The issue is closed per [the hub's Closing table](../sdlc/SKILL.md#closing).
- The author leaves its worktree and removes it from the main checkout: `git -C <tree> status --porcelain` prints nothing, `git -C <tree> log HEAD --not --remotes` prints nothing unless HEAD is the merged PR's head, then `git worktree remove <tree>` and `git branch -D <branch>`. A delegator that completes Land for an escalated author does the same.
- Follow-up work is captured through [`sdlc-capture`](../sdlc-capture/SKILL.md).
- Status is Done, then [`sdlc-status --apply`](../sdlc/SKILL.md#status).

**Escalate** the merge where the remit does not reach it, and the close only when `deviated` or **not planned**, before a merge would close it; a plain completion never escalates, and the close goes on to the delegator's [Accept](../sdlc/SKILL.md#phases). The run ends there, and whoever takes the escalation completes Land. **Stop** when the PR cannot merge without reopening a criterion.

## Sync

`git fetch origin`; a branch behind `origin/<default>` brings it in:

- Rebase only before the branch's first push; after it, merge, so no push is ever forced.
- A conflict in a generated file, a lockfile or generated code, is regenerated, never merged by hand.
- `git diff origin/<default>...HEAD` shows only the change.

## Waiting

A foreground `sleep` is blocked, and looking by hand spends a turn per look. Wait on one command that blocks until the condition holds, under `run_in_background`, which re-invokes on exit: `gh pr checks N --watch --interval 60`, `gh run watch RUN --exit-status --interval 60`, or, where none fits, one `until` loop over `gh api` at 60s or more. `Monitor` serves when each check's result is wanted as it lands. The API rate limit is a budget every agent on the identity shares: a wait is one watch at a time, never a poll by hand, and a limit hit waits for its reset (`gh api rate_limit`) instead of retrying. A delegated agent waits as [`parallelize`'s brief](../parallelize/SKILL.md#the-brief) says.

- **Before waiting on a PR's checks**, `gh pr view N --json mergeable --jq .mergeable` reads `MERGEABLE`: GitHub starts no CI on a PR that conflicts with its base, so a `CONFLICTING` one [syncs](#sync) first, and `UNKNOWN` is read again before the watch starts.
- **The loop exits on every terminal state**, failure and cancel among them: silence is not success.
- **Stall watchdog**: it also exits once nothing has moved for about twice the run's usual length, naming what stalled. A run queued with no step output goes to [Where CI stops](../dev-ci-github/SKILL.md#where-ci-stops).
- **A background agent notifies** when it finishes; its output is not polled, only checked by the watchdog past its bound.

## Without a pull request

A Spike goes from Design to Land, and ends at its confirmed `Decision:`. An action Task, a step only a role can take, hands that role the command and its expected output in place of Implement through Respond; its Verification closes it at Land.
