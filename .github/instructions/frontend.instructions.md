---
applyTo: "src/**/*.{ts,tsx}"
---

# Frontend conventions

- Keep bootstrap and composition in `src/app/`, route-level views in
  `src/pages/`, and app-wide providers in `src/contexts/`.
- Put entity models, types, and domain rules in `src/types/<entity>/`, and
  cross-entity types in `src/types/shared/`.
- Put entity-specific UI in `src/components/<entity>/` and domain-independent
  reusable UI in `src/components/shared/`.
- Keep integrations in `src/services/`, with entity-specific operations in
  `src/services/<entity>/`, and shared configuration in `src/config/`.
- Keep dependencies flowing inward: domain rules must not depend on React,
  browser APIs, or infrastructure. Pages and UI can depend on application
  services through clear interfaces.
- Add or update focused documentation when introducing business rules or
  reusable patterns.
