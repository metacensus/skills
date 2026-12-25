# Element

**Does it read as what it is, can it be hit, and does it answer?** An element is one control or run of text: a button, a field, a link, a label, a heading. Reality reports an element wrong within one tap, as a miss, a stare, or a second press. Its movement is [motion.md](motion.md)'s.

## Method

1. **Form**: does it look like what it does — a button like a button, a link like a link — and like every other element that does the same?
2. **Target**: can a finger or cursor hit it without care?
3. **Response**: does it answer the press at once, and show its state?
4. **Type, color and space**: the rules below.
5. **Walk the states**: rest, hover, focus, pressed, disabled, busy, invalid.

## Laws

### Law of Prägnanz

People read a complex or ambiguous image as the simplest form it can be.

**At the element: build it from the simplest shapes that carry it**, since the eye settles on the simple reading first and works harder for any other.

### Law of similarity

Elements that look alike read as related, wherever they sit.

**At the element: give things that behave alike one look, and things that behave differently another**, since a link styled as body text, or a label styled as a button, is read as what it resembles.

### Fitts's law

The time to reach a target grows with its distance and shrinks with its size.

**At the element: make the controls used most large and near where the hand or cursor already is**, and keep small or distant only what is rare or dangerous.

The [Doherty threshold](flow.md#doherty-threshold) governs its response: a press answers visibly at once, whatever the work behind it takes.

## Rules

### Type

- **Left-align any paragraph longer than two lines**, by default, since centered lines each start somewhere new and the eye hunts for every line's start, a [cognitive load](screen.md#cognitive-load) a heading can carry and a paragraph cannot.
- **Set body text in the regular weight**, since weight is a signal, and text that carries it everywhere has none left for what matters; how much may be bold is the [screen's budget](screen.md#rules).
- **Set headlines tighter than body text**: line height about 1.1–1.2 for a headline and about 1.5 for body by default, since large type at body spacing falls apart into separate lines while small type needs the room to be read.
- **Write labels, buttons and headings in sentence case**, since it reads as speech, scans faster than a row of capitals, and keeps a proper noun distinguishable.
- **Align text of mixed sizes on a shared baseline**, never on their centers, since the eye follows the line the letters sit on, and centered runs look staggered.

### Color

- **Tint grays slightly toward blue**, a few percent of saturation by default, since a neutral gray reads as dull beside any color while a cool one reads as clean; a warm brand may tint toward its own hue instead.
- **On a colored background, set text in a darker or lighter shade of that background's hue**, never black or gray, since a neutral sits on color like a stain while a tint looks part of the surface; contrast still has to pass, as [`dev-ui` § Tokens from one source](../../dev-ui/SKILL.md#tokens-from-one-source) asserts.
- **Keep one hue across every shade of a color**, moving lightness and saturation only, so the shades [read as one family](#law-of-similarity) and a state change never looks like a different color.
- **Lower the saturation of brand colors in dark mode, and set lightness so contrast still passes**, since a color tuned for a white page glares against a dark one; the values are chosen here, and how they are wired is [`dev-ui` § Tokens from one source](../../dev-ui/SKILL.md#tokens-from-one-source).

### Space and depth

- **Pad a control or container about twice as much on the sides as on the top and bottom**, by default, since text is wider than tall and even padding looks cramped at the ends.
- **Build a shadow from two or three layers**, by default a tight, darker one for contact and a wide, faint one for lift, since real light casts both and one large blur looks pasted on; depth that looks right [earns trust in the rest](screen.md#aesthetic-usability-effect).

### Controls

- **Size button text at about half the button's height**, so the label fills the button without crowding it.
- **Label every button with what it does**, "Save changes" or "Send invite", since a generic "Submit" makes the reader [recall](screen.md#recognition-over-recall) what the form was for.
- **Every target is at least 24×24 CSS px, and 44×44 by default**, WCAG 2.2's minimum and the size a thumb reliably hits, as [Fitts's law](#fittss-law) predicts. A small icon keeps its drawn size and grows its hit area: padding on the control, or an absolutely positioned `::after` with a negative `inset` on a control set to `position: relative`, so layout does not move.

## States

| State | Asks |
|---|---|
| rest | does it read as what it does, with nothing else styled alike? |
| hover | does it change on a pointer that can hover, and only there, as [motion.md](motion.md#touch-and-hover) scopes it? |
| focus | is the focus ring visible against every background it sits on? |
| pressed | does it answer the press at once? |
| disabled | does it say, nearby or on hover, why it is disabled? |
| busy | does it show the work under way and refuse a second press? |
| invalid | does it say what is wrong and how to fix it, beside the field, not by colour alone? |

## Findings at this tier

Element findings batch into one sweep, ideally a gate: "icon buttons under 24 px across the toolbar", "body text set in medium weight throughout".
