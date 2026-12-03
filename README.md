# React + TypeScript + Vite boilerplate

This repository is a React 19 and TypeScript starter powered by Vite.

## Getting started

```sh
npm install
npm run dev
```

Run `npm run lint` for linting and `npm run build` for type-checking and a
production build.

## Project conventions

- Read [docs/architecture.md](docs/architecture.md) before adding application
  code.
- Create and review a plan in [docs/plans/](docs/plans/) before implementing a
  feature.
- Record every change in [docs/history/CHANGELOG.md](docs/history/CHANGELOG.md)
  and durable architectural decisions in [docs/decisions/](docs/decisions/).
- Routes are defined in `src/app/` with React Router; pages use Bootstrap CSS
  and utilities, imported once in `src/main.tsx`.
- GitHub Copilot configuration lives in `.github/`: repository and path-specific
  instructions, prompt files (slash commands), skills, and agent profiles.

The starter screen is implemented in `src/pages/home/` and composed in
`src/app/`. Entity models and types belong in `src/types/<entity>/`, entity
components in `src/components/<entity>/`, and entity operations in
`src/services/<entity>/`. Create these folders only when a real entity is
introduced.
