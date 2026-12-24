# Portfolio design systems

This inventory describes recurring visual patterns in the current site and the carbon-oriented third theme. The semantic token system and all three palettes are implemented in `src/styles/global.css`.

## Foundations shared across themes

| Area | Current convention |
| --- | --- |
| Typography | System sans stack (`-apple-system`, Segoe UI, Roboto, Arial); bold section headings, relaxed 1.75 body leading, monospace not used as a general style. |
| Layout | Centered constrained content (`max-w-3xl` / `max-w-6xl`), generous section padding (`py-16 md:py-24`), consistent horizontal padding. |
| Shape | Mostly square section surfaces; small rounded corners for buttons and chips; larger rounded project cards. |
| Borders | Thin gray separators between sections and content; cards and controls use a slightly stronger border. |
| Motion | Color transitions on links and controls; reduced-motion preference disables animation and transition durations. |
| Accessibility | Keyboard focus uses a visible blue outline with offset; body and native color scheme follow selected light/dark mode. |

## Existing light theme

The light theme is primarily white with gray hierarchy and blue interactive emphasis. Values below are Tailwind defaults used by the classes in the repository; the accent is explicitly declared in `global.css`.

| Role | Value | Typical use |
| --- | --- | --- |
| Page / primary surface | `#ffffff` (`white`) | Body, hero, experience, skills, cards |
| Alternate section surface | `#f9fafb` (`gray-50`) | About, projects, contact |
| Primary text | `#111827` (`gray-900`) | Body default, headings |
| Secondary text | `#374151` (`gray-700`) | Paragraphs and role descriptions |
| Muted text | `#4b5563` (`gray-600`), `#6b7280` (`gray-500`) | Supporting links, dates, metadata |
| Border / divider | `#e5e7eb` (`gray-200`), controls sometimes `#d1d5db` (`gray-300`) | Section separators, cards, controls |
| Accent | `#3b82f6` (`blue-500` token); controls commonly use `#2563eb` (`blue-600`) | Links, primary action, selected filters, focus |
| Primary action fill | `#2563eb` (`blue-600`) with white text | Main contact action and selected project-view control |
| Accent tint | `#eff6ff` (`blue-50`) with `#1d4ed8` (`blue-700`) text | Technology chips and selected states |

## Existing blue-dark theme

Dark mode is predominantly Tailwind gray rather than a fully custom blue palette. The blue hue appears in interactive accents, while section surfaces alternate between near-black and dark gray. There are a few local exceptions in the project showcase.

| Role | Value | Typical use |
| --- | --- | --- |
| Page / primary surface | `#030712` (`gray-950`) | Body, hero, experience, skills, header |
| Alternate section surface | `#111827` (`gray-900`) | About, projects, contact |
| Raised/card surface | `#1f2937` (`gray-800`) | Project cards, showcase panels, controls |
| Primary text | `#f3f4f6` (`gray-100`) | Headings and body default |
| Secondary text | `#d1d5db` (`gray-300`) | Paragraphs and descriptions |
| Muted text | `#9ca3af` (`gray-400`), sometimes `#6b7280` (`gray-500`) | Metadata, quiet controls |
| Border / divider | `#1f2937` (`gray-800`), raised surfaces sometimes `#374151` (`gray-700`) | Section separators, cards, controls |
| Accent | `#60a5fa` (`blue-400`), `#3b82f6` (`blue-500`) and `#2563eb` (`blue-600`) | Links, focus, primary actions, selected filters |
| Primary action fill | `#2563eb` (`blue-600`) with white text | Main contact action and selected project-view control |
| Accent tint | `#172554` (`blue-950`) or local `#161c2f`, with blue-200/300 text | Chips and selected showcase tabs |

## Recurring surface patterns

| Surface | Current treatment |
| --- | --- |
| Header | Sticky, primary page surface, bottom divider; brand brightens to blue on hover. |
| Hero and main sections | Alternating primary and soft gray surfaces; clear headings and spacious vertical rhythm. |
| Experience entries | Mostly unboxed rows separated by bottom rules; dates and location use muted text. |
| Project cards / showcase | Bordered raised panels; project metadata uses blue labels and tinted technology chips. Showcase has denser segmented controls and a modal presentation. |
| Controls | Blue filled primary action / selected filter; neutral outlined secondary controls; icon buttons use bordered square hit areas. |
| Footer | Dark gray in light mode and page-dark in dark mode, with a top divider and muted copy. |
| Scrim | Black translucent overlay for mobile navigation; slate-tinted backdrop for project modal. |

## Proposed third theme: Carbon

Direction: a neutral charcoal foundation with a subtle cool cast, crisp off-white typography, restrained steel-gray layers, and one clear blue accent. The goal is a more modern dark appearance while keeping surfaces distinct and avoiding pure black. This is a starting palette for review, not a measured contrast certification.

| Role | Proposed value | Intended use |
| --- | --- | --- |
| Page / primary surface | `#17191c` | Body, header, hero, main sections |
| Alternate section surface | `#1d2024` | Alternating sections and footer transition |
| Raised/card surface | `#24282d` | Cards, showcase panels, menus |
| Higher control surface | `#2b3036` | Hover and active neutral controls |
| Primary text | `#f2f4f7` | Headings and essential copy |
| Secondary text | `#c2c8d0` | Paragraphs and descriptions |
| Muted text | `#929ba6` | Dates, locations, supporting metadata |
| Border / divider | `#343a42` | Section rules, card edges, control outlines |
| Accent | `#78aaff` | Links, focus, selected states; preserve the existing blue identity |
| Primary action fill | `#78aaff` with `#111827` text | Main contact action and selected project-view control |
| Accent hover | `#a0c2ff` | Link hover and emphasized icon states |
| Accent tint | `#26364d` | Chips and selected tabs, with `#c6dcff` text |

### Suggested application

- Keep the same section alternation and component hierarchy; shift the surfaces from blue-gray to neutral carbon.
- Reserve the accent for actions, links, focus, and selected states. Keep ordinary headings and borders neutral.
- Use the raised surface for cards and overlays, then use the higher control surface only for hover/active feedback.
- Preserve existing spacing, typography, and interaction patterns so this remains a color-system change rather than a layout redesign.

## Source map

- Global token, body defaults, focus, and reduced motion: `src/styles/global.css`
- Header and mobile navigation: `src/components/Header.astro`, `src/components/MobileMenuSidebar.astro`
- Main section and content surfaces: `Hero.astro`, `About.astro`, `Experience.astro`, `ExperienceItem.astro`, `Projects.astro`, `ProjectCard.astro`, `Skills.astro`, `Contact.astro`, and `Footer.astro` under `src/components/`
- Dense project display and dialog surfaces: `src/components/ProjectShowcase.astro`

The current classes are repeated directly in components, so shades are not yet centralized into semantic surface/text tokens. Several showcase and project-link states use local values or component-specific classes; the tables summarize dominant recurring usage.
