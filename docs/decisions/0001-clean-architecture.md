# ADR 0001: Pragmatic Clean Architecture

- **Status:** accepted
- **Date:** 2026-12-03

## Context

This React/Vite boilerplate needs predictable ownership for UI, domain rules,
shared concerns, and integrations as it grows.

## Decision

Use a simple, feature-aware layout: entity models, types, and domain rules live
under `src/types/<entity>/`; entity UI lives under
`src/components/<entity>/`; entity operations live under
`src/services/<entity>/`. Pages compose screens; app-wide contexts, shared
UI/types/configuration, and shared integrations have dedicated folders. Keep
domain rules independent from React and infrastructure.

## Consequences

- Related code is grouped by concern without a separate entities layer.
- Shared folders are reserved for concerns genuinely shared across entities.
- New features need a plan; durable architectural decisions are recorded as
  ADRs and all changes are recorded in the changelog.
- The layout is a convention, not a requirement to create empty layers for a
  feature that does not need them.
