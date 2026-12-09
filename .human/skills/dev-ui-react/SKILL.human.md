> What a React app or plugin needs beyond what every UI shares.

Fires: a React app's or plugin's components, folders, routes, data, forms, lint or `tsconfig`; wiring a plugin into its host.

```
Components → Structure → Routing → Data → Forms → Plugins → Lint
```

## Components

Design-system package first, then Radix; a native element is an equivalent. ⚠️ No clickable `div`; `<dialog>` with `showModal()`; `aria-current` on nav. No outer layout in a component.

## Structure

`features/<feature>/` with `components/`, `data/`, `model/`. ⚠️ No `shared` or `utils`. ✅ `max-lines` 300.

## Routing

TanStack file routes in an app; a plugin exports a typed route tree its host mounts at its base. ⚠️ No conventions or shims the framework ignores.

## Data

`queryOptions` once per resource, reused by loaders, components and invalidation. ✅ Every call through the session seam.

## Forms

The package's field kit; React Hook Form with zod, typed against the generated request; submits per [`dev-ui`](../dev-ui/SKILL.human.md#submitting-a-form).

## Plugins into a host

The route tree and data schemas as the default export; one host object of data, identity and session, no navigation. ⚠️ No `lazy()`; host and plugin never cross; the host owns global styles.

## Lint and types

✅ `jsx-a11y` strict, zero warnings, import boundaries, `strict` with `noUncheckedIndexedAccess`, knip.
