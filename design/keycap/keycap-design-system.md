# Keycap Design System

## Overview

Keycap is the design of the TinyTwo page. It looks like a native Mac page: Apple system fonts, a menu-bar header, pill buttons, white cards on a light grey page, and keyboard keys drawn as thick-bottomed keycaps. It has one blue accent and follows the system light or dark setting. No Bootstrap: layout relies on CSS Grid and Flexbox.

## Design Principles

1. **Looks native**: Apple system fonts, system blues and greys, a header that imitates the macOS menu bar
2. **One accent**: a single blue for links, section titles, buttons and the selected key
3. **Paper on grey**: white cards with a thin border on a light grey page, no shadows
4. **Keys are the signature**: shortcuts are `kbd` keycaps with a thicker bottom border
5. **Follows the system**: light and dark come from `prefers-color-scheme`, there is no toggle

## Color Palette

### Light theme

```css
--bg: #f4f4f6;             /* Page background */
--paper: #ffffff;          /* Cards, text field, cells */
--ink: #1d1d1f;            /* Primary text */
--muted: #6e6e73;          /* Secondary text */
--line: #d2d2d7;           /* Thin borders */
--key: #ffffff;            /* Menu bar key fill */
--key-edge: #1d1d1f;       /* Menu bar key outline */
--accent: #0071e3;         /* Links, section titles, primary button, selected cell */
--accent-ink: #ffffff;     /* Text on accent */
--bar: #ececee;            /* Menu bar background */
--palette: #e8e8ea;        /* Palette panel background */
--focus: #0071e3;          /* Focus ring */
```

### Dark theme

Applied automatically with `@media (prefers-color-scheme: dark)`. Only these variables change:

```css
--bg: #1c1c1e;
--paper: #2c2c2e;
--ink: #f5f5f7;
--muted: #a1a1a6;
--line: #3a3a3c;
--key: #3a3a3c;
--key-edge: #f5f5f7;
--accent: #0a84ff;
--bar: #2a2a2c;
--palette: #3a3a3c;
--focus: #0a84ff;
```

The logo is inverted in dark mode with `filter: invert(1)`.

## Typography

```css
body: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
h2:   "New York", "Iowan Old Style", ui-serif, Georgia, serif;
kbd:  ui-monospace, SFMono-Regular, Menlo, monospace;
```

| Element | Size | Weight |
|---|---|---|
| H1 | `clamp(36px, 6vw, 56px)`, line-height 1.05, letter-spacing -0.035em | 700 (default) |
| H2 | 24px, serif, accent color, letter-spacing -0.02em | 700 |
| Body | 17px, line-height 1.5 | 400 |
| Lede | 19px, muted | 400 |
| Buttons | inherited | 600 |
| Menu bar | 13px, muted | 400 (name 600) |
| Meta and hints | 12 to 13px, muted | 400 |
| Palette symbols | 18px | 650 |
| `kbd` | 13px, monospace | 600 |

## Shapes

Rounded, with a radius that grows with the size of the element:

| Element | Radius |
|---|---|
| Pill buttons | 980px |
| Gesture cards, screenshot frame | 14px |
| Palette panel | 12px |
| Text field | 10px |
| Palette cells, skip link | 8px |
| `kbd` | 7px |
| Menu bar key | 4px |

No shadows. Cards are a white fill with a 1px `--line` border.

## Components

### Menu bar

A full-width bar in `--bar` with a bottom border, the app name in bold on the left, the page links on the right and a small keycap icon at the end. It imitates the macOS menu bar.

### Buttons

- `.btn-primary`: filled with `--accent`, white text, pill shape
- `.btn-ghost`: transparent with a 1px `--line` border

### Hero

The logo on the left (168px wide), then the title, the lede and the actions. It becomes a single column below 760px.

### Keycap (`kbd`)

White key with a 1px border and a 2px bottom border, 7px radius, monospace text.

### Gesture cards

White paper cards, one `kbd` and one line of muted text. Three columns.

### Text field and palette

- Text field (`.doc`): white, 1px border, 22px text, a thin accent caret
- Palette panel: `--palette` background, 12px radius, header with title and a pin icon
- Palette grid: 10 columns, 6px gap. Each cell is a white button with the symbol on top and its key below. The selected cell has a 2px accent border.

### Facts

A two-column list. The bold title sits above a muted line.

### Settings screenshot

A window screenshot in a bordered white frame with a 14px radius, 75% wide and centered.

## Layout

```css
width: min(920px, calc(100% - 40px));   /* .wrap */
padding: 56px 0 40px;
```

- Sections are separated by 56px of vertical space
- Gestures: 3 columns with 12px gap. Facts: 2 columns.

## Responsive Design

| Breakpoint | Change |
|---|---|
| 760px | Hero, gestures and facts become a single column. Demo and screenshot go to full width. The palette cells get smaller. |

## Accessibility

- Skip link to the content
- Visible 2px focus ring in `--focus` on every link and button
- Semantic landmarks: header, nav, main, footer
- The page respects `prefers-reduced-motion` for smooth scrolling

## Files

- `index-keycap.html`: showcase, with all CSS and JS inline
- `keycap-design-system.md`: this document
- `tinytwo-square-small.png`, `pin.png`, `settings.png`: images used by the showcase

## Fonts

No web font: the page relies on the system fonts listed in Typography.
