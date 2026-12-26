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

The light theme is primarily white with gray hierarchy and blue interactive emphasis. The semantic tokens reference Tailwind 4's own palette variables directly, so the established values do not depend on copied or approximated color literals.

| Role | Value | Typical use |
| --- | --- | --- |
| Page / primary surface | `--color-white` | Body, hero, experience, skills, cards |
| Alternate section surface | `--color-gray-50` | About, projects, contact |
| Primary text | `--color-gray-900` | Body default, headings |
| Secondary text | `--color-gray-700` | Paragraphs and role descriptions |
| Muted text | `--color-gray-600`; metadata uses `--color-gray-500` | Supporting links, dates, metadata |
| Border / divider | `--color-gray-200`; controls use `--color-gray-300` | Section separators, cards, controls |
| Accent | `--color-blue-600`; focus uses `--color-blue-500` | Links and interactive emphasis |
| Primary action fill | `--color-blue-600` with white text | Main contact action and selected project-view control |
| Accent tint | `--color-blue-50` with `--color-blue-700` text | Technology chips and selected states |

## Existing blue-dark theme

Dark mode is predominantly Tailwind gray rather than a fully custom blue palette. The blue hue appears in interactive accents, while section surfaces alternate between near-black and dark gray. The tokens reference the same Tailwind 4 variables that the original `dark:` utilities used, with separate semantic roles where the old surfaces had different values.

| Role | Value | Typical use |
| --- | --- | --- |
| Page / primary surface | `--color-gray-950` | Body, hero, experience, skills, header |
| Alternate section surface | `--color-gray-900` | About, projects, contact |
| Raised/card surface | `--color-gray-800` | Project cards, showcase panels, skill chips |
| Primary text | `--color-gray-100` | Headings and body default |
| Secondary text | `--color-gray-300` | Paragraphs and descriptions |
| Muted text | `--color-gray-400`; metadata and disabled states retain their own roles | Dates, supporting links, quiet controls |
| Border / divider | `--color-gray-800`; control, footer, and project dividers retain their original shades | Section separators, cards, controls |
| Accent | `--color-blue-400`; hover and labels use `--color-blue-300` | Links, focus, labels |
| Primary action fill | `--color-blue-600` with white text; selected project view uses `--color-blue-500` | Main contact action and selected project-view control |
| Accent tint | `--color-blue-950`; showcase project chips retain `#161c2f` | Technology chips and selected tabs |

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

## Carbon theme

The third theme uses a neutral charcoal foundation with a subtle cool cast, crisp off-white typography, restrained steel-gray layers, and one clear blue accent. It keeps surfaces distinct and avoids pure black. This palette is implemented; contrast values have not been independently certified.

| Role | Value | Intended use |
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

### Application notes

- The existing section alternation and component hierarchy use neutral carbon surfaces.
- The accent marks actions, links, focus, and selected states; ordinary headings and borders remain neutral.
- Raised surfaces distinguish cards and overlays, with a separate higher surface for hover feedback.
- Spacing, typography, and interaction patterns remain shared across all themes.

## Source map

- Global token, body defaults, focus, and reduced motion: `src/styles/global.css`
- Header and mobile navigation: `src/components/Header.astro`, `src/components/MobileMenuSidebar.astro`
- Main section and content surfaces: `Hero.astro`, `About.astro`, `Experience.astro`, `ExperienceItem.astro`, `Projects.astro`, `ProjectCompactCard.astro`, `ProjectDetailCard.astro`, `Skills.astro`, `Contact.astro`, and `Footer.astro` under `src/components/`
- Dense project display and dialog surfaces: `src/components/ProjectShowcase.astro`

Components use semantic tokens for recurring colors. A few roles remain intentionally distinct because the original surfaces used different colors, such as control borders, metadata, selected project states, and showcase chips.
