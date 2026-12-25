# Screen

**What is this screen for, and is that the first thing seen and the easiest thing done?** A screen is one view a person arrives at: a page, a dialog, a step of a flow. Reality reports a screen wrong within one visit, as a person who looks, hesitates, and leaves or clicks the wrong thing.

## Method

1. **Name who arrives and from where**: which audience, from which link, flow step or notification, carrying what intent. A screen reached from two places with two intents serves one of them first.
2. **Name the one job, and find its primary action.** It sits in the first view without scrolling, and it [looks unlike everything around it](#von-restorff-effect). If two actions compete for that place, the screen has two jobs, and one goes to another screen or behind a step.
3. **Rank every region against that job**: it leads, it supports, it recedes, or it goes. Apply [`elegance`'s moves](../../elegance/SKILL.md#moves) to each: a region nothing loses is retired, two regions saying one thing merge, a region serving another screen's job moves there.
4. **Count the choices and the repeated facts.** Each control offered at once slows the decision, by [Hick's law](#hicks-law); each fact shown twice is [merged](../../elegance/SKILL.md#moves) here, where the screen decides which region keeps it.
5. **Walk the states**: arriving, returning, empty, error, and no access.

## Laws

### Hick's law

The time it takes to decide grows with the number and complexity of the choices offered.

**At the screen: offer the few choices the job needs, with the likely one marked**, and group or defer the rest, since every added option slows every person who must pass over it.

### Von Restorff effect

Among similar items, the one that differs is the one remembered.

**At the screen: make the one action or fact that matters most the one that differs**, and keep the rest alike, since emphasis spread over many items marks none; carry the difference in shape or text as well as colour, which some readers cannot see.

### Serial position effect

The first and last items of a list are remembered best.

**At the screen: put the most important items at the start and end of a list or navigation bar**, and the least important in the middle.

### Recognition over recall

Recognizing an option is easier than remembering it.

**At the screen: show options, recent items and current values instead of asking for them from memory**: menus, search suggestions, and labels that stay visible once a field is filled.

### Cognitive load

The mental effort an interface asks beyond the task itself is spent before the task gets any.

**At the screen: keep only the elements, choices and words the job needs, and follow the conventions people already know**, since everything new to learn spends attention the job needed.

### Occam's razor

Among designs that do the job equally well, the one with the fewest parts is best.

**At the screen: remove regions until removing another would lose something the person needs**, since each part is one more to see, learn and maintain.

### Aesthetic-usability effect

People judge an interface that looks good as easier to use, and forgive its small faults.

**At the screen: polish what people see first**, since it buys patience; **test with tasks rather than impressions**, since the same polish hides faults from the people reporting on it.

## Rules

- **Bold one or two things per view**, by default, the ones the reader must find first; emphasis works by [contrast with its surroundings](#von-restorff-effect), so each added bold weakens the rest. This is the screen's emphasis budget, shared by every region on it.
- **Give every empty state a call to action**, the one step that fills it, since an empty screen otherwise leaves the reader with nothing to do.
- **Make a landing page's primary call to action much larger than feels normal**, by default the largest control on the page at about one and a half to twice an ordinary button's height, so it [stands apart](#von-restorff-effect) from everything around it.
- **The theme is set before first paint**, by the pre-paint script in [`dev-ui` § Tokens from one source](../../dev-ui/SKILL.md#tokens-from-one-source), so a person arriving in dark mode never sees a light flash.
- **Every image and embed reserves its box before it loads**: `width` and `height` attributes on the `<img>`, or `aspect-ratio` in CSS, since content that jumps as images arrive moves the target a person was about to tap.
- **Every anchor target clears the sticky header**: `scroll-margin-top` on the targets, as tall as the header, since a heading scrolled under the header reads as a link that went nowhere.

## States

| State | Asks |
|---|---|
| arriving | before anything loads, does the layout hold still, the theme already set and image boxes reserved? |
| returning | does the screen keep the person's filters, scroll and selection from their last visit where those still hold? |
| empty | does it say why it is empty and offer the one step that fills it? |
| error | does it say what failed in the person's terms, keep what they entered, and offer a retry or a way back? |
| no access | does it say what the person cannot see, why, and whom to ask, rather than a bare 403 or an empty page? |

## Findings at this tier

- Three buttons of equal weight sit above the fold; the one most visits use is the third.
- The same total appears in the header, a summary card and the table's footer.
- The screen's main job, reviewing pending items, is below a banner and two charts nobody acts on.
- An empty list says "No items" and offers no way to add one.
- A person without access sees a blank page and assumes the product is broken.
