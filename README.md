# Personal portfolio

A single-page portfolio website built with Astro, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Astro 7.x
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with @tailwindcss/vite
- **Package Manager:** pnpm
- **Deployment:** GitHub Actions

## Project Structure

- `src/pages/`: Contains the routing. i18n is implemented using directory-based routing with subdirectories for each language (`/en`, `/es`).
- `src/components/`: Reusable UI components (`.astro` files).
- `src/layouts/`: Base layout wrapper for pages.
- `src/data/`: Site configuration, types, and content collections.
- `src/i18n/`: Internationalization utilities and UI strings.
- `src/scripts/`: Client-side JavaScript for interactive features like dark mode and language switching.
- `src/styles/`: Global CSS styles.
- `src/constants/`: Shared constants used across the application.
- `tests/e2e/`: End-to-end tests.
- `tests/unit/`: Unit tests.

## Key Design Principles

- **i18n:** Language switching is handled both via routing and client-side scripts (`src/scripts/lang-switch.ts`).
- **Content Management:** Site data is centralized in `src/data` and typed for safety.
- **Styling:** Uses Tailwind CSS v4 with `@tailwindcss/vite` for modern, utility-first styling.

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm 11+

### Run the project

- `pnpm install && pnpm run dev`
