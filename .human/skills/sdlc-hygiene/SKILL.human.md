> A sweep finds drift from the `sdlc` lifecycle in issues, labels and boards, fixes what it may, escalates the rest.

Fires: grooming, sweeping, after a pivot, scheduling it; what is stale or undecided.

Lists reach a loop as [the hub](../sdlc/SKILL.human.md#mechanisms) says. Each call does the most per unit of its cost: REST over GraphQL where both serve, one write per issue. A comment in a public repo first passes [`open-source`'s review](../open-source/references/review.human.md).

|Stage|Runs|⛔|🛑|
|---|---|---|---|
|Precheck|scope: Epic, Initiative, Triumph and the Ideas serving it, board, topic, repos, org, archived repos too for `wrong-home`; classes from the request's words; mapping, a `stale` or `backlog` Hole at its default, asked filled; auth; an empty read checked against a count|no `project` scope; a `short` read; a topic's list|nothing in scope|
|Sweep|`sdlc-sweep` per repo|`short` line|repo unreadable|
|Read|`design-check` per Epic, with `family` or `body-drift`|·|Epic unreadable|
|Adopt|parent proposals|the outline|·|
|Act|on clean, fix or groom, in scope: board; setup on repos, org; sweep-named type, assignee, failing `ready`, `no <field>`, boarded card, closed issue's `ready`, own-ancestor blocker|one yes/no list|rate limit, no retry-after|
|Report|comment per Epic, no question twice; each answer on its issue that turn; a handoff per answered family|open flags|·|

## Adopt

Each orphan or root issue is proposed an existing parent, a parent to file, an Initiative to file held for a later stage, or none, as a line of Act's list under that parent; nothing attaches unanswered.

## Act

A request to clean, fix or groom is the yes to Act's fixes, less what it excludes; any other, a survey or review among them, is read-only, its outline up before any write. Fixes are written only to issues in scope, on a board scope to no other board's cards: an `uncarded` issue boarded outside it goes to the list. [`sdlc-setup.sh`](../sdlc/references/setup.human.md) runs on a repos or org scope; `sdlc-status --apply` settles `board`; on an org scope `wt-sweep` lists worktrees, removing them on a request to clean, and `wt-sync` fast-forwards the main checkouts. Seven flags take the value the sweep names: a type, an assignee, a failing `ready` off, a `no <field>` on its nearest Epic's card in scope, a card under a boarded Initiative, `ready` off a closed issue, a blocker that is its own ancestor dropped. Every other flag, Adopt's proposals and Read's questions go up as one yes/no list, answered in one reply: a missing `ready`; a `publish-order` (a work blocker shipping later, a Publish blocker not earlier, one repo), a move to a later Publish, a renumbering only the delegator's call; a `deadlock`, the Epic's edge moved to its other open children, added before it goes, or, with none, left for the delegator; each other class's fix is its line: a move restoring type, parent, sub-issues, edges and cards, a duplicate's or stale PR's close, a leak rewritten, a mapping row or follow-up filed, unchecked boxes ticked or reopened, a body amended, a parented Idea unparented into `Serves` or accepted, a near-cap issue's children moved to a sibling, a `Serves` re-pointed or its Idea dropped, a framed Idea accepted as a Spike under its Epic, or left with its missing home named. Before it goes up, each line's issue is re-read, unless its sweep this session read its comments, and a line goes when its issue is closed, unless its class reads closed issues, or when a comment there already answers it; an `unanswered` line on hygiene's own Read comment goes too. The list goes up as the summary, a [`human-output`](../human-output/SKILL.human.md) outline: the scope, its classes and the check in plain words; Act's fixes counted by class; each public repo's leak-fix commits counted, a number that should stay zero; then each issue left on a line of its own, under its Epic and Initiative, its link at the end, readable without opening it; an archived repo's moves follow as a person's commands. A request naming a class's fix, or quoting a standing grant, says yes to its lines, but never to a choice of goal, scope or parent, or anything irreversible. Act closes no issue: a yes to a close goes on the issue for its carrier. Writes go one call per issue; a rate-limited one waits out its retry-after, any other refused one is reported, the rest go on.

## Schedule

A weekly cron runs a script on the delegator's machine: it reads the mapping and board status, runs Precheck, Sweep and Read through `claude -p` in a sandbox that reaches only GitHub, on tools that only read, and posts their summary, or what failed, on a private issue. A check needing more is `not run`. Adopt, Act and Report wait for the delegator. Run it once by hand, and read its comment, before the cron line goes in.
