# Architecture

This project uses a pragmatic Clean Architecture approach for a React
application. Organize code by ownership and keep business rules independent of
framework and infrastructure details.

## Source layout

```text
src/
  app/                 # Application entry composition and bootstrap
  components/
    shared/            # UI reusable across domains
    <entity>/          # Components owned by an entity
  config/              # Shared application configuration
  contexts/            # App-wide React providers and contexts
  pages/               # Route/screen composition
  services/            # Shared integrations and entity-specific operations
    <entity>/
  styles/              # Global styles and design tokens
  types/
    <entity>/          # Entity models, types, and domain rules
    shared/            # Cross-entity types/contracts
  utils/               # Small, side-effect-free shared helpers
```

Create entity folders under `types/`, `components/`, or `services/` only when a
real feature needs them; do not add placeholder entities. The existing
`assets/` folder holds static assets.

## Routing and UI

- Keep the router and route table in `src/app/`; route screens belong in
  `src/pages/`. Use router links for in-app navigation.
- Import Bootstrap CSS once in `src/main.tsx` before `src/styles/global.css`.
  Prefer Bootstrap utilities and components in page markup; add custom CSS only
  for project-specific needs.

## Dependency rules

1. Entity models and business rules in `types/<entity>/` must not depend on
   React or infrastructure.
2. Services handle integrations and orchestration; they do not own page markup.
   Put entity-specific operations in `services/<entity>/`.
3. Pages compose UI and application behavior; they should not duplicate domain
   rules.
4. Put entity components in `components/<entity>/` and domain-independent
   reusable UI in `components/shared/`. Cross-entity types belong in
   `types/shared/`.
5. Add an `index.ts` public barrel when a folder has public exports. Avoid
   speculative barrels or exporting implementation details.

## Documentation expectations

- Start every new feature with a reviewed plan in `docs/plans/`.
- Document business rules and reusable patterns next to the relevant code or
  in focused docs, and keep them updated when behavior changes.
- Record every change in `docs/history/CHANGELOG.md`.
- Record durable architecture or product decisions as numbered ADRs in
  `docs/decisions/`.

See [docs/plans/README.md](plans/README.md) and
[docs/decisions/README.md](decisions/README.md) for workflows.
