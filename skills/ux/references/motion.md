# Motion

When to animate, how fast, along which curve, and the touches that make movement feel physical without getting in the way.

## When to animate

- **Under `prefers-reduced-motion: reduce`, keep opacity fades and drop movement**: nothing slides, scales, arcs or rolls, and a change of state still shows as a short fade, since movement can make some people ill while a fade still says something changed.
- **Let a keyboard action land at once**: a shortcut, an arrow-key step or a command palette's toggle changes state with no transition, since a person reaching for the keyboard is moving faster than any animation.
- **Show what is used many times a day instantly**: a list's selection, a tab switch, a context menu, since a delay that pleases once is paid again on every later use.
- **Swap tooltips instantly while one is open**: moving along a toolbar shows each next tooltip with no delay and no animation, since the first one's delay already did its work and the person is now reading.

## Timing and easing

- **Keep a transition short**: about 150–250 ms is a sound default for UI, under about 300 ms for nearly all of it, an exit a little faster than its enter, since a person waits through every animation and a slow one reads as a slow interface.
- **Ease out for enter and exit**, since a curve that starts fast answers the action that summoned or dismissed the element at once and settles where it lands.
- **Ease in and out for something moving on screen**, since an element already present starts from rest and stops at rest, the way an object does.
- **Tune custom curves and keep them as tokens**: `cubic-bezier(0.23, 1, 0.32, 1)` for ease-out and `cubic-bezier(0.77, 0, 0.175, 1)` for ease-in-out are good starting points, judged by eye, since the built-in keywords are mild and a curve held in the tokens gives every surface the same feel.
- **Stagger a group's entrance**: each item starts about 30–50 ms after the one before by default, the whole group inside the duration budget, since items arriving in order read as one group arriving rather than a block popping in.

## Origin and path

- **Start a scale-in from 0.9–0.95 by default, with opacity from 0**, since nothing real grows from a point, and an element scaled from 0 reads as popping out of nowhere.
- **Grow a popover from the button that opened it**: its `transform-origin` sits on the trigger's side, which a positioning library usually exposes as a variable, since the motion ties the panel to its cause, as [Uniform connectedness](laws.md#uniform-connectedness) says a link does.
- **Swap elements in place**: a copy icon becoming a check, or one label replacing another, crossfades within the same box, since the eye stays on one spot and the layout holds still.
- **Blur through an icon change**: the outgoing and incoming icons crossfade with a brief blur of a few pixels and a slight scale, since the blur hides the frames where both shapes overlap and the change reads as one shape becoming another, as the [Law of Prägnanz](laws.md#law-of-prägnanz) predicts.
- **Move along an arc**: something travelling across the screen animates its x and y on different curves so its path bends, since thrown things arc and a straight diagonal looks mechanical.
- **Lift what is in the air**: an element dragged or flying scales up slightly, about 1.02–1.05 by default, and casts a deeper shadow, settling back on landing, since size and shadow say it is above the page.

## Touch and hover

- **Scale a pressed button to 0.97** on `:active`, over about 100–150 ms, since the press answers the finger before anything else happens.
- **Put the hover on a parent that does not move**: the hover selector sits on a still wrapper and the transform on its child, since an element that moves under the cursor slides out from under it and flickers between hovered and not.
- **Scope hover styles to `@media (hover: hover) and (pointer: fine)`**, since a touchscreen applies hover on tap and leaves it stuck afterwards.
- **A small control's tap area** is [the behaviour chapter's](behaviour.md).

## Finishing touches

- **Roll a changing number like an odometer**: each digit slides vertically to its new value, set in `font-variant-numeric: tabular-nums` so the width holds, since the direction shows whether it rose or fell, and details like this make an interface feel more usable, as the [Aesthetic-usability effect](laws.md#aesthetic-usability-effect) says.
- **Fix shaky animation at its cause**, since a jitter undoes the care of every rule above:
  - animate `transform` and `opacity` only, which the compositor runs off the main thread without laying the page out again each frame;
  - set `will-change: transform` only on an element that still jitters, and drop it when the animation ends, since each one holds a layer in memory;
  - keep translations on whole pixels, and let an element that scales own its layer, since text re-rasterized at fractional positions shimmers;
  - animate a stable parent rather than an element whose own size or content is changing.
