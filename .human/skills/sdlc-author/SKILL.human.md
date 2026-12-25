> The author carries an issue from pickup to closed, and any change from its first edit to merged, one stage at a time.

Fires: picking up or landing an issue; answering its review; a first edit, commit, push or PR; waiting on CI; merging, or a refused merge.

Precheck → Design → Implement → Self-review → Open → Respond ⟲ → Land

Stages run [the hub protocol](../sdlc/SKILL.human.md#stages); each fixes what it can first. A change with no issue runs Implement through Open. ⚠️ A refused action is never retried, nor reached by another identity, script or tool; a different method its reason doesn't reach goes first, else it goes up.

|Stage|Pass →|⛔|⏸️|
|---|---|---|---|
|Precheck|Design (Implement if `designed`)|fix not the author's; a version nothing plans or serves|assigned elsewhere; an Idea|
|Design|`designed` applied|until `designed`|fails its bar|
|Implement: from current `origin/<default>`, named branch, a worktree only for an edit, stay inside|Self-review; large: `parallelize`|design shifts|criterion unmeetable|
|Self-review: scripts only|Open|secret in pushed history|Verification cannot pass|
|Open|review|before the first commit or push; moving another's work|·|
|Respond|Land|dispute at loop cap|finding reopens design|
|Land|closed, then the delegator's Accept|a merge no remit reaches; a `deviated` or not-planned close|PR cannot merge|

Precheck reads a Publish, Release or Rollout blocker by title and state alone; a Task bumping a dependency, image or submodule is blocked by its version's Publish.

Self-review runs [sync](#sync), Verification, the gate, `check-cells.mts --diff`, and in a public repo [`gitleaks`](../dev-ci-github/SKILL.human.md#before-a-public-push).

## Open

|Check|Holds|
|---|---|
|Branch|not the default; `<your-name>/<topic>`|
|Precedent|copy 2-3 siblings, key by key|
|Derived|no computed or falsifiable fact; each fact once|
|Falsified|grep the entity; re-read each reference|
|Surgical|needed lines only; ⚠️ never reformat a file|
|Diff|read `git --no-pager diff` as a reviewer|
|Text|commit [5C](../elegance/references/cells/5C-commit.human.md), PR [4C](../elegance/references/cells/4C-merges.human.md)|
|Unverified|a draft until `gh pr ready`|

Work that blocks a Publish itself joins one as [production](../sdlc/references/production.human.md) says.

## Sync

Fetch and bring in main: rebase only before the first push, merge after; ⚠️ no push is ever forced. Regenerate a generated file's conflict.

## Land

Merge only on the head the review passed, CI green on it (`--match-head-commit`), ⚠️ never on `--auto` alone where no check is required, recovering [a refused merge](references/refused-merge.human.md); it ships in the Publish it or its Epic blocks, through [`sdlc-cut`](../sdlc-cut/SKILL.human.md), never tagged here. [Close](../sdlc/SKILL.human.md#closing), capture follow-ups, remove the tree from the main checkout once clean and pushed.

## Waiting

⚠️ Never `sleep`: one blocking watch that exits on every terminal state, or once stalled past twice the usual length; never a poll by hand, the API rate limit being one budget the fleet shares. Read `mergeable` first: a conflicted PR gets no CI. A delegated agent keeps its turn open: [`parallelize`'s brief](../parallelize/SKILL.human.md#the-brief).

## Without a pull request

|Case|Path|
|---|---|
|Spike|Design → Land, ending at `Decision:`|
|Action Task|a role runs the command, then Land|
