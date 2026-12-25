---
name: human-queues
description: Hold what a delegated run needs from its person in one queue, in the one session the person talks to, ordered by what each item unblocks and shown one at a time. Trigger when a person delegates a run of agents, as an sdlc-crew or sdlc-fleet does, when a step needs the person's hands, grant or decision, and when they ask for their queue.
---

**One queue, in one session: the one the person talks to.** That session is the delegator itself, or a parent whose child runs the orchestration.

## Grants

A grant the person gives in that session reaches only that session: it does not pass through a sub-session or sub-agent down to its children, since a permission check reads only the acting agent's transcript. A step needing the person's grant runs in the queue's session, or by the person's hands as a [`human-steps`](../human-steps/SKILL.md) command; a child that meets a refusal returns the step [up the delegator chain](../sdlc/SKILL.md#escalation).

## The queue

- Each item is a command only the person's hands run, a step needing their grant, or a decision: a remit's [stop](../sdlc/SKILL.md#roles), or a merge the remit keeps, asked as a yes.
- Each is asked once, held on its issue with enough beside it to act on without the run's context (the quoted span, the record, why it matters), until it is answered or withdrawn.
- It is ordered by what each item unblocks, never split by kind.
- It is shown one item at a time, through [`human-steps`](../human-steps/SKILL.md), each checked before the next.
- A background notice that changes no item the person would see, an agent or a CI run finishing among them, gets no reply and no line.
- Answers are read from the issues; threads run on meanwhile.

## Lookahead

A step only the person's hands can take, [as `human-steps` says](../human-steps/SKILL.md#whose-step), is started ahead of the work that needs it. At each wave's plan and each delegate's return, the delegator reads the waves ahead for such steps; once one needs only the person and work ahead depends on it, a session of its own walks the person through it as [`human-steps`](../human-steps/SKILL.md) says, so no work stacks up waiting on it. Its steps are the queue's items, taken early: the queue stays the one list, its decisions and grants stay in its session, and the delegator reads each step's completion from its issue.
