# Terracotta Design System

## Overview

Terracotta is a light design system for a technical personal site: a terracotta accent on cool greys. It avoids the usual blue and the usual rounded corners: its signature is the **folded corner**, a card with its top-right corner cut and folded like an index card. Code-style labels give it a tech tone without decoration.

Unlike the other systems of this collection, it does not use Bootstrap: layout relies on CSS Grid and Flexbox. It ships with a light and a dark theme.

## Design Principles

1. **No blue, no rounded corners**: one terracotta accent, cut corners instead of radius
2. **Light and quiet**: white page, very pale cool grey, no shadows, no borders on cards
3. **Tech through type**: dates and labels in monospace, everything else in a soft sans-serif
4. **Modest hierarchy**: two weights, no oversized titles
5. **One filled button**: every other action is an underlined link

## Color Palette

### Light theme

```css
--bg: #ffffff;              /* Page background */
--tint: #f4f6f8;            /* Alternate section background */
--card: #f4f6f8;            /* Card background */
--ink: #0e1116;             /* Primary text */
--soft: #545c68;            /* Secondary text */
--line: #dde2e8;            /* Thin separators */
--accent: #c8492b;          /* Accent: links, icons, primary button */
--on-accent: #ffffff;       /* Text on accent */
--fold: #c8492b;            /* Folded corner */
--lane-frame: #e8e6e3;      /* Timeline lane: context */
--lane-delivery: #f9ddd0;   /* Timeline lane: delivery */
--lane-chain: #f7e8bf;      /* Timeline lane: blockchain */
--lane-ai: #d8e8dc;         /* Timeline lane: AI */
```

### Dark theme

Applied with `data-theme="dark"` on the `<html>` element.

```css
--bg: #0e1116;              /* Page background */
--tint: #151a21;            /* Alternate section background */
--card: #1a2029;            /* Card background */
--ink: #eef1f5;             /* Primary text */
--soft: #a7b0bc;            /* Secondary text */
--line: #2d3540;            /* Thin separators */
--accent: #f2643f;          /* Accent: links, icons, primary button */
--on-accent: #0e1116;       /* Text on accent */
--fold: #f2643f;            /* Folded corner */
--lane-frame: #383431;      /* Timeline lane: context */
--lane-delivery: #5c3627;   /* Timeline lane: delivery */
--lane-chain: #4f431f;      /* Timeline lane: blockchain */
--lane-ai: #2b4634;         /* Timeline lane: AI */
```

## Typography

```css
--font-primary: Onest, system-ui, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, monospace;
```

| Element | Size | Weight |
|---|---|---|
| H1 | `clamp(29px, 2.9vw, 36px)` | 500 |
| H2 | 28px | 500 |
| H3 | 18px (21px in large cards) | 500 |
| Body | 16.5px, line-height 1.6 | 400 |
| Card text | 15.5px | 400 |
| Labels and dates | 13px, monospace | 400 |

## Shapes

No `border-radius` anywhere. The cut corner comes from `clip-path`, sized by one variable:

```css
--cut: 22px;   /* cards */
/* 32px on large cards, 18px in the timeline, 16px on the avatar */

clip-path: polygon(0 0, calc(100% - var(--cut)) 0, 100% var(--cut), 100% 100%, 0 100%);
```

The fold itself is a `::after` triangle filled with `--fold`. On project cards it turns to `--ink` on hover.

No shadows. `clip-path` also clips outlines, so the primary button draws its focus ring inside its own edge.

## Components

### Buttons

- `.btn-primary`: filled with the accent, bottom-right corner cut
- `.btn`: plain text with an icon and a 2px underline in `--fold` (turns to `--ink` on hover)

### Cards

- `.card`: pale fill, folded corner, no border
- `.card.project`: icon, title, meta, text, tags, links aligned at the bottom

### Tags

- `.tags li`: small monospace label on a lane colour (`--lane-frame` by default, `--lane-chain` for blockchain, `--lane-ai` for AI)

### Languages

- `.langs`: one row per language, name in `--ink` and level in `--soft`, two columns that stack below 640px

### Hero

Two sides separated by a diagonal. The right side is tinted and runs to the edge of the screen. Below 860px it moves under the text and the diagonal becomes its top edge.

### Timeline (vertical swim lanes)

- Time runs downwards, one column per lane: context, delivery, blockchain, AI
- Each block spans the grid rows of its real duration, so simultaneous periods sit side by side
- Row heights follow the text; the scale is not proportional
- All text stays inside its block and stays horizontal at every size
- On narrow screens the lanes scroll sideways

## Layout

```css
max-width: 1160px;   /* .container */
padding: 0 28px;
```

- Sections: 64px of vertical padding, alternating plain and `.band` backgrounds (keep the alternation when adding a section)
- Project grid: 2 large cards, then 3 columns

## Responsive Design

| Breakpoint | Change |
|---|---|
| 1000px | Project grid goes from 3 to 2 columns |
| 860px | Hero and split sections stack, timeline scrolls sideways |
| 640px | Every grid becomes a single column |

## Accessibility

- Visible focus on every link and button
- Semantic landmarks: header, nav, main, footer
- Decorative icons are hidden from screen readers

## Files

- `index-terracotta.html`: showcase, with all CSS inline
- `terracotta-design-system.md`: this document

## Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Onest:wght@400;500&display=swap">
```
