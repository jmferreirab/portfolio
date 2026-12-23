# Agent Guide

## Project Context

A bilingual, single-page professional portfolio built with Astro 7, TypeScript, and Tailwind CSS 4.

The project prioritizes:

- Professional credibility and accurate representation.
- Simplicity and maintainability.
- Performance and accessibility.
- Minimal client-side JavaScript.
- Consistent English and Spanish experiences.

## Commands

| Command                 | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| `pnpm run dev`          | Development server                        |
| `pnpm run build`        | Production build                          |
| `pnpm run sync`         | Astro type generation and synchronization |
| `pnpm run test:unit`    | Vitest unit tests                         |
| `pnpm run test:e2e`     | Playwright Chromium tests                 |
| `pnpm run test:e2e:all` | All configured Playwright projects        |
| `pnpm run preview`      | Preview production build                  |

## Project Authority

Use the following sources according to their respective responsibilities:

- `README.md`: Setup and general project information.
- `AGENTS.md`: Implementation guidance, conventions, and workflow.
- `specs/spec.md`: Product requirements, intended design, and technical direction.

## Core Engineering Principles

### Simplicity First

- Implement the simplest solution that adequately addresses the request.
- Prefer existing capabilities, native browser APIs, and established project patterns.

### Surgical Changes

- Keep implementation proportional to the requested scope.
- Avoid unrelated refactoring, formatting changes, and cleanup.

### Think Before Coding

- Understand the intended outcome, relevant implementation, tests, and architectural implications before proceeding.
- Identify meaningful assumptions and trade-offs.

---

## Architecture & Conventions

### Astro and TypeScript

- Introduce client-side JavaScript only when actual interaction requires it.
- Prefer native HTML and browser capabilities.
- Keep components focused without creating abstractions for their own sake.
- Follow existing TypeScript conventions and preserve type safety.

### Internationalization

The site supports English (`en`) and Spanish (`es`).

- Preserve both locales when changing user-facing content or functionality.
- Keep shared interface translations in `src/i18n/ui.ts`.
- Use Astro's existing i18n routing and URL utilities.
- Ensure navigation, metadata, and language switching remain consistent.

### Content and Data

Follow existing ownership boundaries:

- `src/data/site.ts`: Site-wide information and technical skills.
- `src/data/collections.ts`: Structured professional experience and project information.
- `src/i18n/ui.ts`: Translated interface and editorial copy.

Do not introduce alternative content storage mechanisms.

### Styling

- Use Tailwind CSS 4 with the existing Vite integration.
- Avoid unnecessary custom CSS and duplicate styling mechanisms.
- Follow the existing CSS-first configuration in `src/styles/global.css`.
- Reuse established design conventions.
- Preserve responsive behavior, accessibility, and reduced-motion support.

## Development Workflow

Inspect -> Plan -> Implement -> Validate -> Review.

- Compare relevant specifications with the current implementation.
- Identify discrepancies resulting from natural product evolution instead of assuming that `spec.md` is automatically correct.
- For major changes, define a high-level roadmap and a detailed plan for each step, identifying the tasks required to meet its definition of done.
- Do not introduce major changes merely to align the implementation with outdated docs.
- Interview the owner to resolve material conflicts or uncertainty before settling on an implementation plan.

## Validation

- Run the smallest meaningful set of checks during development. Expand validation according to the scope and impact of the changes.
- Run relevant unit tests for changed logic.
- Run relevant E2E tests for affected user journeys.
- Validate both locales when changing shared UI or routing.
- Run the production build for changes affecting application integration, configuration, or rendering.
- Avoid repeatedly running the entire test suite after every small fix. Use targeted checks during development, followed by appropriate broader validation before final delivery.
- Do not claim that tests or builds passed unless they were executed successfully.

## Git Workflow

- Use dedicated feature branches for substantive changes and open draft pull requests once work is ready for review.
- Prefer commits that represent coherent units of work contributing to the task's completion, rather than micro-commits.
- Prefer squash merging to maintain a clean history.
- Do not merge pull requests without authorization.

## Documentation

- Update `spec.md` when requirements or architectural decisions materially change.
- Update the `README.md` when setup or operational instructions change.
