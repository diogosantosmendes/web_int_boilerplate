# Change history

Record every project change here, newest first. Include the date, summary,
reason, and meaningful behavior or architecture impact. Use Git history for
line-level detail; this file is the human-readable evolution context.

## 2026-12-03 — Plan routing and Bootstrap

- **Change:** Added a proposed feature plan for React Router navigation and
  Bootstrap UI adoption.
- **Reason:** Agree on routing scope and Bootstrap integration before changing
  dependencies or application code.
- **Impact:** No runtime changes; implementation is pending review of the
  plan's open questions.

## 2026-12-03 — Simplify entity organization

- **Change:** Removed the separate `src/entities/` folder and moved its ownership
  guidance to `src/types/<entity>/`, `src/components/<entity>/`, and
  `src/services/<entity>/`.
- **Reason:** Reduce architectural overhead while retaining clear entity-level
  organization.
- **Impact:** Updated architecture documentation and Copilot guidance; no
  runtime behavior changed.

## 2026-12-03 — Establish project conventions

- **Change:** Added Copilot-native instructions, prompt, skill, and planner
  agent; documented architecture, plans, ADRs, and change-history workflow.
- **Reason:** Make future feature work consistent, planned, and AI-assisted.
- **Impact:** Established the `src/` ownership boundaries and moved the starter
  screen into `pages/home/`, composed by `app/App.tsx`; visible starter behavior
  is intended to remain unchanged. The shared app name can be overridden with
  `VITE_APP_NAME`.
