> A UI test runs at the lowest layer that can fail for its reason; every route meets axe in a real browser.

Fires: writing front-end tests; a browser suite or accessibility check; smoke-testing a UI image.

Layer → Routes → Keyboard → Image → SSR → Contrast → Harness

## Choose the layer by what a failure would mean

| Layer | Catches |
|---|---|
| Logic | a wrong result; golden state-machine fixture |
| DOM | markup, labels, each form state |
| Browser | layout, hydration, focus, CSP, colour |
| Artifact | what the shipped image answers |

⚠️ A render to a string is not a DOM test. A behaviour is asserted at one layer.

## Every route in a real browser

axe on every globbed route, light and dark in one page load, open dialogs and form states included; any WCAG 2.2 A or AA violation fails. ⚠️ Not jsdom; a gap is one rule's `test.fail()` naming its issue, never an allow-list.

## Keyboard paths are tests

✅ Tab in order with focus visible · Escape returns focus · Enter submits.

## Probe the image as built

Base page, deep link, hashed asset, missing asset 404, unknown path 404, headers, `robots.txt`, healthcheck.

## A package renders without a browser

The built package renders with browser globals as throwing getters.

## Contrast is computed from the tokens

✅ 4.5:1 for text, 3:1 for the rest, from `light-dark()` pairs. ⚠️ A role in no pair fails.

## One harness

One shared Playwright preset against the build, third parties blocked; `make test` · `test-browser` · `test-artifact`. `test-browser` runs through the shared `playwright.yml`: engine × shard, one merged report. ⚠️ Flaky twice: `@quarantine`, excluded from the gate and the aggregate, an issue in the title, back when it closes. ⚠️ Every app has a dark theme: colour-independent walks run light only; axe sweeps both schemes per route. ✅ CI workers: Playwright `workers: 2` + `fullyParallel`, vitest `maxWorkers: 2`, `node --test --test-concurrency=3`; defaults scale with cores (2 private, 4 public), so explicit counts keep runs alike. No hand-built runner or machine-local browser path.
