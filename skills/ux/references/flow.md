# Flow

**What does the person carry from step to step, and is each decision made beside what it needs?** A flow is one task from its entry to its done, across as many screens as it takes: signing up, filing a report, approving a change. Reality reports a flow wrong when the task ends, done or abandoned, and its faults live between screens, where no single screen's owner sees them.

## Method

1. **Name the entry, the done, and how often a person runs it.** Where does the task start, what does finished look like to the person, and is it run once, weekly or many times a day? A flow run daily earns speed; one run once earns guidance.
2. **Walk it end to end, counting**: screens, decisions, and facts the person types or carries in their head from one screen to the next. Each count is a finding until it is as low as the task allows.
3. **At each decision point, check what is beside it.** Is the evidence the decision needs on the same screen — the diff beside the approve, the total beside the pay — and is the decision the screen's primary action? A choice of many options at once slows it, by [Hick's law](screen.md#hicks-law).
4. **List what the person supplies that the system already knows** — an earlier answer, their name, a value it could compute or default — and move each into the system, by [Tesler's law](#teslers-law).
5. **Walk the states**: interrupted midway, a step that fails, and resuming later.
6. **Walk the end and the handoff.** Is done unmistakable? Does the last screen say what happens next and lead to it, or leave the person on a dead end?

## Laws

### Tesler's law

Every task carries complexity that cannot be removed, only moved between the system and the person.

**At the flow: move it into the system**: infer, default and compute what you can, so the person supplies only what only they know, and supplies it once.

### Progressive disclosure

Showing what is needed now, and the rest on request, keeps an interface learnable as it grows.

**At the flow: lead with the common path and put advanced options one labelled step behind it**, since each further level hides more of what it holds.

### Goal-gradient effect

People speed up as they near a goal.

**At the flow: break a long task into steps and show progress through them, counting steps already done**, since visible nearness to the end keeps people going.

### Parkinson's law

Work expands to fill the time available for it.

**At the flow: cut each task to what it needs, prefilling what is known, and state how long it takes**, since a task given room takes it.

### Default effect

People tend to keep whatever is preselected.

**At the flow: preselect the option the person would choose for themselves**, since most will keep it unexamined.

### Peak-end rule

People judge an experience mostly by its most intense moment and its end.

**At the flow: design the peaks and the end on purpose**: make success unmistakable, close on a satisfying final screen, and give failures, the negative peaks, the most care, since those are what people remember.

### Doherty threshold

People stay engaged when a system answers within about 400 ms; past that, attention wanders and the task feels slow.

**At the flow: answer each step within about 400 ms, or show at once that work is under way and how far it has got**, so the wait reads as progress and not as a stall.

## Rules

- **Ask for each fact once.** A value given on one step is carried to every later step that needs it, shown where the person can check it, never asked again.
- **Put the evidence beside the decision.** A person approves, pays, publishes or deletes on the screen that shows what they are deciding on.
- **Keep the person's work through every exit**: a draft is saved as they go, so closing the tab, losing the connection or following a link out costs nothing.
- **Let a person go back without losing what they entered**, and say on the step before an irreversible one that it is.
- **End on what happens next**: the done screen names what was made or sent and links to it, and to the next job the person is likely to run.

## States

| State | Asks |
|---|---|
| interrupted | the person leaves midway: is their work kept, and does the product show where they stopped when they return? |
| failed | a step fails: does the flow stay on that step with what was entered intact, say what failed, and offer a retry? |
| resumed | the person returns: do they land on the step they left, with the earlier steps' answers in place? |

## Findings at this tier

- Publishing asks for the project on its third step that the person already picked on its first.
- The approve button sits on a screen without the change it approves; reviewers open a second tab to see it.
- A failed upload on step four returns the person to step one with every field cleared.
- Sign-up ends on a "Thanks" screen with no next step; most people close the tab before their first task.
- A daily task takes six screens because it was designed as a one-time setup wizard.
