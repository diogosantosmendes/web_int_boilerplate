---
mode: agent
description: Plan a feature before implementation
---

Create or update a feature plan in `docs/plans/` before implementing the
requested feature.

1. Inspect relevant code and existing documentation.
2. Clarify the goal, user-visible behavior, constraints, and acceptance criteria.
3. Identify affected architecture layers, files, dependencies, and risks.
   Follow `docs/architecture.md`: entity models/types/domain rules go in
   `src/types/<entity>/`, entity components in `src/components/<entity>/`, and
   entity operations in `src/services/<entity>/`.
4. Break the work into small implementation steps and specify validation.
5. Record open questions rather than inventing product behavior.

Use `docs/plans/README.md` for the required plan format. Do not implement the
feature until its plan is written and reviewed with the user.
