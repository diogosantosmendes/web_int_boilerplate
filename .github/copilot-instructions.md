# Copilot instructions

- Follow the architecture and documentation rules in `docs/architecture.md`.
- For a new feature, start with a plan using
  `.github/prompts/feature-plan.prompt.md` and save it under `docs/plans/`
  before implementation. Update the plan as work progresses and mark it
  complete when done.
- Document non-obvious business rules and reusable patterns where they are
  defined; update the relevant documentation when behavior changes.
- Add an entry to `docs/history/CHANGELOG.md` for every change, including the
  reason and user-visible or architectural impact. Record durable architectural
  decisions as ADRs in `docs/decisions/`.
- Preserve existing behavior unless a change explicitly calls for otherwise.
- Run the smallest relevant validation command and report its result.
