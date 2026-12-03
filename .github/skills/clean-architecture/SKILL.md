---
name: clean-architecture
description: Apply the project's React Clean Architecture boundaries and file placement conventions.
---

# Clean Architecture for this project

Consult `docs/architecture.md` before adding or moving application code.

- Keep entity models, types, and domain rules in `src/types/<entity>/`,
  independent from UI and infrastructure.
- Place entity components in `src/components/<entity>/` and entity-specific
  operations in `src/services/<entity>/`.
- Reserve `src/components/shared/`, `src/types/shared/`, configuration, and
  top-level integrations for concerns genuinely shared across entities.
- Keep pages focused on composing a screen; keep app bootstrap and providers
  under `src/app/` and `src/contexts/`.
- Before adding a new feature, create a plan in `docs/plans/` using the feature
  plan prompt. Record architectural decisions in `docs/decisions/` and all
  changes in `docs/history/CHANGELOG.md`.
