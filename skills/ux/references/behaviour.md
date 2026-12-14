# Interaction behaviour

How a page behaves as it loads, takes input, waits and fails: the mechanics that keep an interface trustworthy under real use.

## Loading

- **Every image and embed reserves its box before it loads**: `width` and `height` attributes on the `<img>`, or `aspect-ratio` in CSS, since content that jumps as images arrive moves the target a person was about to tap.
- **Every anchor target clears the sticky header**: `scroll-margin-top` on the targets, as tall as the header, since a heading scrolled under the header reads as a link that went nowhere.
- **The theme is set before first paint**, by the pre-paint script in [`dev-ui` § Tokens from one source](../../dev-ui/SKILL.md#tokens-from-one-source).

## Input

- **Every target is at least 24×24 CSS px, and 44×44 by default**, WCAG 2.2's minimum and the size a thumb reliably hits. A small icon keeps its drawn size and grows its hit area: padding on the control, or an absolutely positioned `::after` with a negative `inset` on a control set to `position: relative`, so layout does not move.
- **Fields sit inside a `<form>` with a submit button**, so Enter submits, as people expect without reading any instruction: the [Paradox of the active user](laws.md#paradox-of-the-active-user).
- **A field validates when it loses focus, and again on submit**, never while it is being typed into, since an error shown mid-word is about input that is not finished yet and adds to the [Cognitive load](laws.md#cognitive-load) of the task. A field already marked invalid re-checks as it is edited, so the error clears the moment it is fixed. Labels sit above their fields, as [`visual.md`](visual.md) holds.
- **A form submits once**, guarded as [`dev-ui` § Submitting a form](../../dev-ui/SKILL.md#submitting-a-form) says.

## Waiting and failing

- **Every request has an error state with a retry**: the timeout from [`dev-ui`'s session seam](../../dev-ui/SKILL.md#generated-clients-only) ends the spinner, the message says what failed, and a retry button sends the request again, since an endless spinner leaves the task open with no way to finish it, the [Zeigarnik effect](laws.md#zeigarnik-effect), and failure is a moment the whole visit is remembered by, the [Peak-end rule](laws.md#peak-end-rule).
- **A toast's timer pauses while it is hovered or holds focus**, so it cannot vanish under the person reading it, and resumes when they leave.
- **A toast's duration defaults to scale with its text**: about 1 second per 3 words, never under 4 seconds, by default, which a surface tunes to its readers.
- **An error that needs action is never a toast**: it stays in place, beside what it concerns, in a `role="alert"` notice until it is resolved, since a message that times out cannot be acted on.
