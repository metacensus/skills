# Region

**Does the group show what belongs together, and say each fact once?** A region is one group on a screen: a form, a panel, a table, a list, a toolbar. Reality reports a region wrong within one step of the task, as a field filled in the wrong box or a value read from the wrong row.

## Method

1. **Check the grouping.** Do space, boundaries and connectors show what belongs together, by [proximity](#law-of-proximity), [common region](#law-of-common-region) and [connectedness](#uniform-connectedness), and does nothing unrelated share a group?
2. **Check for repetition.** A fact shown in two regions, or twice in one, merges up to the screen: it lives once, where the job reads it, and other places link to it.
3. **Check the chunking.** Is a long run of fields, rows or options broken into named groups a person can take in one at a time, as [Miller's law](#millers-law) asks?
4. **Check the mechanics of its kind.** A form: labels, Enter, validation, submit once, errors. A table: alignment, numerals, sort. A notice: where it appears and how long it stays. For data, the form that suits each kind — a status, a structure, a sequence — is [`human-output`'s families](../../human-output/SKILL.md#families).
5. **Walk the states**: loading, empty, filled, partial, error.

## Laws

### Law of proximity

Elements near each other read as a group.

**At the region: set the space within a group smaller than the space between groups**, so spacing alone shows what belongs together: a label sits closer to its own field than to the one above.

### Law of common region

Elements inside a shared boundary read as a group.

**At the region: draw a border or background around a group where spacing alone cannot separate it**, and nest regions sparingly, since a region outranks proximity and nested regions compete.

### Uniform connectedness

Elements joined by a line or a shared container read as more related than elements only near or alike.

**At the region: connect the steps of a sequence and the parts of a pair**, as a stepper's rail does, since connection outranks both proximity and similarity.

### Miller's law

People hold only a few chunks in working memory at once, so a long run is grasped by breaking it into groups.

**At the region: group a long run into a few named chunks** — a phone number in parts, a form in sections, a table's columns under headers — and treat the law as a reason to chunk, never as a cap on how many items a region may hold.

## Rules

### Forms

- **Put a field's label above it**, never only as a placeholder, since the placeholder disappears once typing starts and the reader must then [remember what the field asked](screen.md#recognition-over-recall).
- **Fields sit inside a `<form>` with a submit button**, so Enter submits, as people expect without reading any instruction: the [paradox of the active user](journey.md#paradox-of-the-active-user).
- **A field validates when it loses focus, and again on submit**, never while it is being typed into, since an error shown mid-word is about input that is not finished yet and adds to the [cognitive load](screen.md#cognitive-load) of the task. A field already marked invalid re-checks as it is edited, so the error clears the moment it is fixed.
- **A form submits once**, guarded as [`dev-ui` § Submitting a form](../../dev-ui/SKILL.md#submitting-a-form) says.
- **Place a destructive action away from the safe one**, at the other end of the bar or behind its own step, since [neighbours read as alike](#law-of-proximity) and a click aimed at save must never land on delete.

### Text and tables

- **Give a heading more space above it than below**, about twice by default, so it [binds to the section it introduces](#law-of-proximity) rather than the one it ends.
- **Space stacked text, such as a title over its caption, by the line height of the smaller text**, so the pair [reads as one unit](#law-of-proximity) and not as two blocks.
- **Set numbers in tables with tabular numerals (`font-variant-numeric: tabular-nums`) and right-align them**, so digits of the same place line up and a column compares at a glance.

### Waiting and failing

- **Every request has an error state with a retry**: the timeout from [`dev-ui`'s session seam](../../dev-ui/SKILL.md#generated-clients-only) ends the spinner, the message says what failed, and a retry sends the request again. An endless spinner leaves the task open ([Zeigarnik effect](journey.md#zeigarnik-effect)), and failure is what the visit is remembered by ([peak-end rule](flow.md#peak-end-rule)).
- **A toast's timer pauses while it is hovered or holds focus**, so it cannot vanish under the person reading it, and resumes when they leave.
- **A toast stays about 1 second per 3 words, never under 4 seconds**, by default; a surface tunes it to its readers.
- **An error that needs action is never a toast**: it stays in place, beside what it concerns, in a `role="alert"` notice until it is resolved, since a message that times out cannot be acted on.

## States

| State | Asks |
|---|---|
| loading | does the region hold its size while it loads, so nothing below it jumps? |
| empty | does it say why, and offer the step that fills it? |
| filled | does it read as one group, each fact once? |
| partial | with some items loaded or some fields filled, is it clear what is missing and what to do about it? |
| error | is the failure shown inside the region, beside what it concerns, with a retry? |

## Findings at this tier

- A card repeats the status the row beside it already shows.
- A form's thirty fields run in one column with no sections.
- "Delete" sits next to "Save" in the same style.
- An error toast vanishes before the person can read which field it means.
