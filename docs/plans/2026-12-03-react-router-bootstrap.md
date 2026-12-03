# React Router and Bootstrap

**Status:** complete

## Goal and scope

Add client-side page navigation with React Router and adopt Bootstrap as the
project's UI foundation. Keep the existing home screen and its counter
behavior, while keeping routing in the app composition layer and page UI in
`src/pages/`.

This plan covers a minimal route setup and Bootstrap integration, not a broader
set of product pages. The existing starter screen will be restyled to use a
standard Bootstrap look.

## Acceptance criteria

- The home screen remains available at `/`.
- Unknown paths show a clear not-found page.
- The app uses React Router for route matching and browser navigation.
- Bootstrap is loaded once from the app entry point and is available to pages.
- The existing starter screen still renders and its counter remains functional.
- Existing custom styles are checked for conflicts with Bootstrap and adjusted
  only where needed for the integration.
- Architecture documentation and the changelog describe the resulting
  conventions.

## Affected layers

- `src/app/`: router setup and route definitions.
- `src/pages/`: home and not-found screens.
- `src/styles/` and `src/main.tsx`: Bootstrap stylesheet integration and
  global-style ordering.
- `package.json`: routing and Bootstrap dependencies.
- `docs/architecture.md`, `docs/history/CHANGELOG.md`: document the adopted
  conventions and implementation.

## Implementation steps

1. Add React Router and Bootstrap CSS dependencies.
2. Add a router at the application boundary and define `/` plus a not-found
   fallback; keep route definitions separate from page implementation.
3. Load Bootstrap CSS once before project-specific global styles, then restyle
   the starter screen's layout and controls with Bootstrap classes.
4. Verify the app's counter, direct navigation to `/`, unknown-path behavior,
   lint, and production build.
5. Update architecture documentation and the changelog; mark this plan complete.

## Risks and dependencies

- Bootstrap's global styles may conflict with the starter's global CSS and
  component styles; import order and focused overrides need verification.
- React Router's package/API version must be selected to match the current React
  and Vite application.
- Bootstrap's JavaScript plugins are not required for this initial scope unless
  an interactive Bootstrap component needs them.

## Confirmed decisions

- Use Bootstrap CSS and utilities only; do not add React-Bootstrap.
- Restyle the starter screen to a standard Bootstrap look while preserving its
  content and counter behavior.

## Validation

- `npm run lint` — passed.
- `npm run build` — passed.
- Browser check — `/` renders the home page and counter; an unknown path renders
  the not-found page.
