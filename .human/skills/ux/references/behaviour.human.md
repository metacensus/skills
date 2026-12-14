> Interaction behaviour: how a page loads, takes input, waits and fails.

```
Loading → Input → Waiting and failing
```

## Loading

✅ Images reserve their box (`width`, `height`, `aspect-ratio`). Anchors clear the sticky header (`scroll-margin-top`). Theme before paint: [`dev-ui`](../../dev-ui/SKILL.human.md#tokens-from-one-source).

## Input

| Rule | Mechanism |
|---|---|
| Targets 24×24 px minimum, 44×44 default | padding or `::after` hit area |
| Enter submits | a `<form>` |
| Validate on blur, re-check once invalid | blur and submit handlers |
| Submit once | [`dev-ui`](../../dev-ui/SKILL.human.md#submitting-a-form) |

## Waiting and failing

✅ Every request ends in an error state with retry. Toasts pause on hover and focus; duration scales with text, by default. ⚠️ An error needing action stays in place, never a toast.
