# A malformed mapping

## Roots

| Root | Name | Layout | Members | Address | Holds | Says |
|---|---|---|---|---|---|---|
| `docs/guides/` | Guides | colocated | — | `/guides` | how to use the product | current |
| `docs/design/` | Design | co-located | `*.md` | `/design` | a target | target |
| `.human/` | Agent docs | mirrored | — | `/ai` | twins | now |
| `docs/extra/` | Extra | co-located | — | `/extra` | more |
| `docs/guides/` | Guides again | co-located | — | `/g` | the same root | current |

## Panes

| Root | Kind | Registry | Entry | For | View |
|---|---|---|---|---|---|
| `docs/design/` | `slides` | `web/slides.ts` | `"<base>"` | — | `/design/<base>` |
| `docs/design/` | `slides` | `web/demos.ts` | `"<base>"` | a component | `/design/<base>` |
| `docs/nowhere/` | `slides` | `web/other.ts` | `"<base>"` | — | `/nowhere` |

## Settings

| Setting | Value |
|---|---|
| `ordering` | by name |

## Checks

| Check | Command |
|---|---|
| `pairing` | `make docs-check` |

## Notes

A mapping holds no prose section.
