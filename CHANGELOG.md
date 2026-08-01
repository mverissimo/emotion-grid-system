# emotion-grid-system

## 2.0.0

### Major Changes

- dd8f3c7: Fix theme merging, SSR and packaging.

  **Fixes**

  - Partial themes are now deep merged with `DEFAULT_THEME`. Previously
    `theme={{ grid: { gutter: { md: '1rem' } } }}` dropped every other scale and
    crashed the render (`Cannot convert undefined or null to object`).
  - `useBreakpoint` is SSR safe (`useSyncExternalStore`): the server resolves to
    the `initial` breakpoint and hydration no longer mismatches. It also listens
    to `matchMedia` `change` events instead of every `resize`/`orientationchange`.
  - Breakpoints are resolved in `BREAKPOINTS` order instead of relying on
    `Object.keys` ordering — both in `getBreakpoint` and in `mediaOnly`.
  - Unknown breakpoint keys (e.g. the legacy `xs`) are ignored with a development
    warning instead of throwing `Breakpoint 'xs' not found in theme.`
  - Sized columns get `width`/`max-width` alongside `flex`, so wide content no
    longer overflows the column. `size: 'auto'` now sizes to its content
    (`flex: 0 0 auto`) instead of growing.
  - `noGutters` also resets the row's negative margins and only targets direct
    children, so nested rows keep their gutters.
  - `DevTools`: invalid `font-family` value fixed, stable column keys instead of
    `crypto.randomUUID()` (which remounted the overlay on every render), and a
    new `zIndex` prop.
  - The build no longer fails to emit types, and `pnpm check-exports` verifies the
    files referenced by `exports` actually exist.

  **Added**

  - `Display.Visible` / `Display.Hidden` accept `mode="css"`, hiding children via
    media queries (SSR friendly, no flash) instead of unmounting them.
  - Public exports: `useTheme`, `media`, `mediaRange`, `mediaOnly`, `responsive`,
    `getBreakpoint`, `mergeGridTheme`, `BREAKPOINTS`, `DEFAULT_THEME` and the
    `Breakpoint` / `GridTheme` / `ResolvedGridTheme` types.
  - The Emotion `Theme` augmentation now ships with the published types.

  **Breaking**

  - `@emotion/css` and `@emotion/react` moved from `dependencies` to
    `peerDependencies` (`^11`) — install them alongside the package.
  - `react` peer range widened to `^18 || ^19`; the unused `react-dom` peer was
    removed.
  - `size: 'auto'` no longer grows to fill the remaining space.

## 1.1.1

### Patch Changes

- [#3](https://github.com/mverissimo/emotion-grid-system/pull/3) [`99fec91`](https://github.com/mverissimo/emotion-grid-system/commit/99fec91e3777f8a5c53236070a73d6d536068899) Thanks [@mverissimo](https://github.com/mverissimo)! - update dependencies

## 1.1.0

### Minor Changes

- [#1](https://github.com/mverissimo/emotion-grid-system/pull/1) [`df9fb8e`](https://github.com/mverissimo/emotion-grid-system/commit/df9fb8e25790b0b818087ff516a5930dc45ce225) Thanks [@mverissimo](https://github.com/mverissimo)! - Add initial release for emotion-grid-system