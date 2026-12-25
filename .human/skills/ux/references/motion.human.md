> Motion, the element tier's movement: when to animate, how fast, along which curve, and the finishing touches.

## When to animate

- Reduced motion: opacity fades stay, movement goes
- Keyboard and very frequent actions: instant
- Next tooltip while one is open: instant

## Timing and easing

| What | Default |
|---|---|
| UI transition | 150–250 ms, nearly all under 300 ms; exit faster than enter |
| Enter, exit | ease-out |
| Moving on screen | ease-in-out |
| Custom curves | `cubic-bezier(0.23, 1, 0.32, 1)` out · `(0.77, 0, 0.175, 1)` in-out, as tokens |
| Stagger step | 30–50 ms |

## Origin and path

- Scale-in from 0.9–0.95, with a fade
- Popover grows from its button
- Swap in place; blur through an icon change
- Travel on an arc; lift mid-air with scale and shadow

## Touch and hover

- Pressed button → 0.97
- Hover on a still parent
- Hover only under `@media (hover: hover) and (pointer: fine)`
- Tap area: [element](element.human.md)

## Finishing touches

- Numbers roll like an odometer, tabular digits
- Shaky? `transform` and `opacity` only · `will-change` sparingly · whole pixels · animate a stable parent
