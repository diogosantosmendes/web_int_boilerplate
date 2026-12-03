# Project conventions and architecture

**Status:** complete

## Goal

Make the React/Vite boilerplate ready for AI-assisted development, establish
Clean Architecture file ownership, and provide feature planning, decision, and
change-history conventions.

## Acceptance criteria

- GitHub Copilot has repository instructions, frontend instructions, prompt
  command, skill, and planner agent.
- Source folders and architecture boundaries are documented.
- Shared app configuration is exported through a central index.
- The starter screen is composed through `app/` and implemented as a page.
- Plans, decisions, and changes have clear documentation workflows.
- Existing starter behavior remains intact and the production build passes.

## Implementation

1. Add Copilot instruction, prompt, skill, and agent files.
2. Document source layout, dependency rules, planning, and history.
3. Move the starter screen into `pages/home/` and keep app composition in
   `app/`.
4. Run lint and production build.

## Validation

- `npm run lint`
- `npm run build`
