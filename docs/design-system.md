# Portfolio design system

This inventory describes recurring visual patterns in the current site and the carbon-oriented third theme. The semantic token system and all three palettes are implemented in `src/styles/global.css`.

## Foundations shared across themes

| Area | Current convention |
| --- | --- |
| Typography | System sans stack (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `Arial`, sans-serif); bold section headings, relaxed 1.75 body leading, monospace not used as a general style. |
| Layout | Centered constrained content (`max-w-3xl` / `max-w-6xl`), generous section padding (`py-16 md:py-24`), consistent horizontal padding. |
| Shape | Mostly square section surfaces; small rounded corners for buttons and chips; larger rounded project cards. |
| Borders | `border-subtle`, `border-strong`, and `border-floating` utilities provide subtle, interactive/control, and elevated outlines. |
| Motion | Color transitions on links and controls; reduced-motion preference disables animation and transition durations. |
| Accessibility | Keyboard focus uses `--focus-ring` with an outline and offset; body and native color scheme follow the selected light/dark theme. |

## Semantic token map

The CSS-first Tailwind theme exposes the following semantic utilities. Components should use these roles rather than hard-coded palette values.

| Utility | CSS variable | Purpose |
| --- | --- | --- |
| `bg-surface` | `--surface` | Page, header, and primary section surface |
| `bg-surface-muted` | `--surface-muted` | Alternate section surface |
| `bg-surface-raised` | `--surface-raised` | Cards, panels, menus, and dialog surfaces |
| `bg-surface-chip` | `--surface-chip` | Neutral chip or compact badge surface |
| `bg-surface-hover` | `--surface-hover` | Hover surface for neutral controls |
| `bg-surface-inverse` | `--surface-inverse` | Inverse footer or dark/contrast surface |
| `text-primary` | `--text-primary` | Headings and body default |
| `text-secondary` | `--text-secondary` | Supporting copy and descriptions |
| `text-muted` | `--text-muted` | Metadata, dates, locations, and quiet labels |
| `text-hover` | `--text-hover` | Emphasized hover text |
| `text-inverse-muted` | `--text-inverse-muted` | Supporting copy on inverse surfaces |
| `text-inverse` | `--text-inverse` | High-emphasis copy on inverse surfaces |
| `text-accent` / `bg-accent` | `--accent` | Interactive accent text and fills |
| `bg-accent-progress` | `--accent-progress` | Showcase progress indicator |
| `bg-accent-showcase-soft` | `--accent-showcase-soft` | Showcase chips and technology labels |
| `text-accent-hover` / `bg-accent-hover` | `--accent-hover` | Accent hover state |
| `bg-accent-soft` | `--accent-soft` | Soft selected/tab surface |
| `text-accent-strong` | `--accent-strong` | Strong accent text on soft surfaces |
| `text-on-accent` / `bg-on-accent` | `--on-accent` | Foreground content on the accent fill |
| `outline-focus-ring` | `--focus-ring` | Visible keyboard focus |
| `bg-overlay-mobile` | `--overlay-mobile` | Mobile navigation scrim |
| `bg-overlay-dialog` | `--overlay-dialog` | Project dialog scrim |
| `shadow-showcase` | `--shadow-showcase-token` | Project showcase shadow |
| `shadow-dialog` | `--shadow-dialog-token` | Project dialog shadow |

## Existing light theme

The light theme uses a nearly white neutral foundation, cool muted surfaces, dark gray text, and a deep blue accent.

| Role | Value | Typical use |
| --- | --- | --- |
| Page / primary surface | `#fcfdfd` | Body, header, hero, experience, skills |
| Alternate section surface | `#f4f7f8` | About, projects, contact |
| Raised/card surface | `#fcfdfd` | Cards, panels, dialog and showcase surfaces |
| Neutral chip / hover | `#edf2f4` / `#e8eef0` | Chips and neutral control hover |
| Inverse surface | `--color-gray-900` | Footer |
| Primary / secondary text | `--color-gray-900` / `--color-gray-700` | Headings, body copy, descriptions |
| Muted / hover / inverse text | `--color-gray-500` / `--color-gray-900` / `--color-gray-300` / `--color-white` | Metadata, hover text, footer copy |
| Accent | `#1748a8` | Links and interactive emphasis |
| Accent hover / strong | `#10377f` | Hover and strong accent text |
| Accent tint | `#e8eef9` | Selected tabs and technology chips |
| Accent foreground | `--color-white` | Text on the accent fill |
| Borders | `--color-gray-200` / `--color-gray-300` / `--color-gray-800` | Separators, controls, elevated outlines |
| Focus ring | `#2863c7` | Visible keyboard focus |
| Mobile / dialog scrims | `rgb(0 0 0 / 0.5)` / `--color-slate-950` | Navigation and dialog overlays |
| Showcase / dialog shadows | `0 5px 5px 0 rgb(0 0 0 / 0.31)` / `0 10px 30px 5px rgb(17 33 50 / 0.44)` | Project showcase and dialog elevation |

## Existing blue-dark theme

Dark mode is predominantly Tailwind gray rather than a fully custom blue palette. The blue hue appears in interactive accents, while section surfaces alternate between near-black and dark gray.

| Role | Value | Typical use |
| --- | --- | --- |
| Page / primary surface | `--color-gray-950` | Body, header, hero, experience, skills |
| Alternate section surface | `--color-gray-900` | About, projects, contact |
| Raised/card surface | `--color-gray-800` | Project cards, showcase panels, dialog surfaces |
| Neutral chip / hover | `--color-gray-800` / `--color-gray-700` | Chips and neutral control hover |
| Inverse surface | `--color-gray-950` | Inverse footer or contrast surface |
| Primary / secondary text | `--color-gray-100` / `--color-gray-300` | Headings, body copy, descriptions |
| Muted / hover text | `--color-gray-400` / `--color-gray-200` | Dates, supporting links, emphasized hover text |
| Inverse text | `--color-gray-400` / `--color-gray-100` | Muted and essential text on inverse surfaces |
| Accent / accent hover | `--color-blue-400` / `--color-blue-300` | Links, labels, and hover emphasis |
| Accent progress | `--color-gray-400` | Showcase progress indicator |
| Accent soft / showcase soft / strong | `--color-blue-950` / `#161c2f` / `--color-blue-300` | Selected tabs, chips, and labels |
| Accent foreground | `--color-gray-950` | Text on the accent fill |
| Borders | `--color-gray-800` / `--color-gray-700` | Separators, cards, controls |
| Focus ring | `#60a5fa` | Visible keyboard focus |
| Mobile / dialog scrims | `rgb(0 0 0 / 0.5)` / `--color-slate-950` | Navigation and dialog overlays |
| Floating border | `--color-gray-800` | Elevated or floating outlines |
| Showcase / dialog shadows | `0 5px 5px 0 rgb(0 0 0 / 0.31)` / `0 10px 30px 10px rgb(17 33 50 / 1)` | Project showcase and dialog elevation |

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
| Neutral chip / hover | `#24282d` / `#2b3036` | Chips and active neutral controls |
| Inverse surface | `#17191c` | Inverse footer or contrast surface |
| Primary / secondary text | `#f2f4f7` / `#c2c8d0` | Headings, essential copy, descriptions |
| Muted / hover / inverse text | `#929ba6` / `#f2f4f7` / `#929ba6` / `#f2f4f7` | Supporting metadata and emphasized/quiet text |
| Accent | `#78aaff` | Links and selected states |
| Accent hover / strong | `#a0c2ff` / `#c6dcff` | Hover emphasis and labels |
| Accent progress | `#78aaff` | Showcase progress indicator |
| Accent tint / showcase tint | `#26364d` | Chips and selected tabs |
| Accent foreground | `#111827` | Text on the accent fill |
| Borders | `#343a42` / `#454d57` / `#343a42` | Section rules, card edges, controls |
| Focus ring | `#91baff` | Visible keyboard focus |
| Mobile / dialog scrims | `rgb(10 12 15 / 0.58)` / `rgb(10 12 15 / 0.78)` | Navigation and dialog overlays |
| Showcase / dialog shadows | `0 5px 5px 0 rgb(0 0 0 / 0.34)` / `0 10px 30px 5px rgb(0 0 0 / 0.5)` | Project showcase and dialog elevation |

### Application notes

- The existing section alternation and component hierarchy use neutral carbon surfaces.
- The accent marks actions, links, focus, and selected states; ordinary headings and borders remain neutral.
- Raised surfaces distinguish cards and overlays, with a separate higher surface for hover feedback.
- Spacing, typography, and interaction patterns remain shared across all themes.

## Source map

- Global token, body defaults, focus, and reduced motion: `src/styles/global.css`
- Header and mobile navigation: `src/components/Header.astro`, `src/components/MobileMenuSidebar.astro`
- Main section and content surfaces: `Hero.astro`, `About.astro`, `Experience.astro`, `ExperienceItem.astro`, `Projects.astro`, `ProjectCompactCard.astro`, `ProjectDetailCard.astro`, `Skills.astro`, `Contact.astro`, and `Footer.astro` under `src/components/`
- Dense project display and dialog surfaces: `src/components/ProjectShowcase.astro`, `src/components/ProjectLightbox.astro`, `src/components/ProjectAccordionCard.astro`

Components use semantic tokens for recurring colors. A few roles remain intentionally distinct because the original surfaces used different colors, such as control borders, metadata, selected project states, and showcase chips.
