# A well-formed mapping

```markdown
## Example

A fenced heading is not a section.
```

### Roots

A lower heading with a section's title is not that section.

## Roots

| Root | Name | Layout | Members | Address | Holds | Says |
|---|---|---|---|---|---|---|
| `docs/guides/` | Guides | co-located | — | `/guides` | how to use the product, for its users | current |
| `docs/design/` | Design | co-located | — | `/design` | a target and its plan | target, under the headings `docs/design/README.md` declares |
| `.human/` | Agent docs | mirrored | `AGENTS.md` at any depth \| `.md` under `skills/` | `/ai` | the twins of what agents are told | current |

## Panes

| Root | Kind | Registry | Entry | For | View |
|---|---|---|---|---|---|
| `docs/guides/` | `examples` | `web/examples/index.ts` | `"<base>"` → `{ heading, render }` | — | `/guides/<base>` |
| `docs/guides/` | `examples` | `web/examples/index.ts` | `"<base>"` → `{ heading, render }` | — | the guides modal |
| `docs/design/` | `slides` | `web/slides/registry.ts` | `"<base>"` → `{ heading, slideId }` | a layout | `/design/<base>` |
| `docs/design/` | `slides` | `owner/name:src/demos.ts` | `"<base>"` → `{ heading, render }` | a component | `/design/<base>` |

## Settings

```sh
# A fenced heading between a section and its table does not end the section.
```

| Setting | Value |
|---|---|
| `renderer` | the docs site |
| `order` | Hole: undecided |

## Checks

| Check | Command | Where |
|---|---|---|
| `pairing` | `make docs-check` | this repository, before the push |
| `references` | Hole: nothing resolves a link yet | — |
