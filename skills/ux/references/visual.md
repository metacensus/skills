# Visual craft

Small rules of type, color, space and layout that make a screen look deliberate and read in the right order. Where a value is marked a default, it is a starting point the design system may move.

## Type

- **Left-align any paragraph longer than two lines**, by default, since centered lines each start somewhere new and the eye hunts for every line's start, a [cognitive load](laws.md#cognitive-load) a heading can carry and a paragraph cannot.
- **Set body text in the regular weight**, since weight is a signal, and text that carries it everywhere has none left for what matters.
- **Bold one or two things per view**, by default, the ones the reader must find first; emphasis works by [contrast with its surroundings](laws.md#von-restorff-effect), so each added bold weakens the rest.
- **Set headlines tighter than body text**: line height about 1.1–1.2 for a headline and about 1.5 for body by default, since large type at body spacing falls apart into separate lines while small type needs the room to be read.
- **Write labels, buttons and headings in sentence case**, since it reads as speech, scans faster than a row of capitals, and keeps a proper noun distinguishable.
- **Align text of mixed sizes on a shared baseline**, never on their centers, since the eye follows the line the letters sit on, and centered runs look staggered.
- **Space stacked text, such as a title over its caption, by the line height of the smaller text**, so the pair [reads as one unit](laws.md#law-of-proximity) and not as two blocks.
- **Give a heading more space above it than below**, about twice by default, so it [binds to the section it introduces](laws.md#law-of-proximity) rather than the one it ends.
- **Set numbers in tables with tabular numerals (`font-variant-numeric: tabular-nums`) and right-align them**, so digits of the same place line up and a column compares at a glance.

## Color

- **Tint grays slightly toward blue**, a few percent of saturation by default, since a neutral gray reads as dull beside any color while a cool one reads as clean; a warm brand may tint toward its own hue instead.
- **On a colored background, set text in a darker or lighter shade of that background's hue**, never black or gray, since a neutral sits on color like a stain while a tint looks part of the surface; contrast still has to pass, as [`dev-ui` § Tokens from one source](../../dev-ui/SKILL.md#tokens-from-one-source) asserts.
- **Keep one hue across every shade of a color**, moving lightness and saturation only, so the shades [read as one family](laws.md#law-of-similarity) and a state change never looks like a different color.
- **Lower the saturation of brand colors in dark mode, and set lightness so contrast still passes**, since a color tuned for a white page glares against a dark one; the values are chosen here, and how they are wired is [`dev-ui` § Tokens from one source](../../dev-ui/SKILL.md#tokens-from-one-source).

## Space and depth

- **Pad a control or container about twice as much on the sides as on the top and bottom**, by default, since text is wider than tall and even padding looks cramped at the ends.
- **Build a shadow from two or three layers**, by default a tight, darker one for contact and a wide, faint one for lift, since real light casts both and one large blur looks pasted on; depth that looks right [earns trust in the rest](laws.md#aesthetic-usability-effect).

## Controls and copy

- **Size button text at about half the button's height**, so the label fills the button without crowding it.
- **Label every button with what it does**, "Save changes" or "Send invite", since a generic "Submit" makes the reader [recall](laws.md#recognition-over-recall) what the form was for.
- **Place a destructive action away from the safe one**, at the other end of the bar or behind its own step, since [neighbours read as alike](laws.md#law-of-proximity) and a click aimed at save must never land on delete.
- **Put a field's label above it**, never only as a placeholder, since the placeholder disappears once typing starts and the reader must then [remember what the field asked](laws.md#recognition-over-recall); when the field is checked is [behaviour](behaviour.md).
- **Give every empty state a call to action**, the one step that fills it, since an empty screen otherwise leaves the reader with nothing to do.
- **Make a landing page's primary call to action much larger than feels normal**, by default the largest control on the page at about one and a half to twice an ordinary button's height, so it [stands apart](laws.md#von-restorff-effect) from everything around it.
