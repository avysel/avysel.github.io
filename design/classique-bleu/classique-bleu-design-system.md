# Classique Bleu Design System

## Overview

Classique Bleu is a calm, classic light design system for a technical personal site: white and pale grey sections, one blue accent, thin borders and gently rounded corners. It favours content over effects.

Unlike the other systems of this collection, it does not use Bootstrap: layout relies on CSS Grid and Flexbox. It ships with a light and a dark theme.

## Design Principles

1. **One accent**: a single blue for links, icons and the primary button
2. **Thin and light**: 1px borders, no shadows, two font weights
3. **Rhythm through sections**: white and pale grey alternate
4. **Modest hierarchy**: no oversized titles
5. **Color has a job**: other tints only identify timeline lanes

## Color Palette

### Light theme

```css
--bg: #ffffff;              /* Page background */
--band: #f5f7fa;            /* Alternate section background */
--card: #ffffff;            /* Card background */
--ink: #1b2433;             /* Primary text */
--soft: #576377;            /* Secondary text */
--line: #dde3eb;            /* Thin separators */
--accent: #2d5bd0;          /* Accent: links, icons, primary button */
--on-accent: #ffffff;       /* Text on accent */
--lane-frame: #e0e6ee;      /* Timeline lane: context */
--lane-delivery: #d3e2fb;   /* Timeline lane: delivery */
--lane-chain: #dcdcf8;      /* Timeline lane: blockchain */
--lane-ai: #d0ebea;         /* Timeline lane: AI */
```

### Dark theme

Applied with `data-theme="dark"` on the `<html>` element.

```css
--bg: #11161f;              /* Page background */
--band: #19202c;            /* Alternate section background */
--card: #171d28;            /* Card background */
--ink: #e9edf4;             /* Primary text */
--soft: #a5b0c2;            /* Secondary text */
--line: #2c3646;            /* Thin separators */
--accent: #8eb0ff;          /* Accent: links, icons, primary button */
--on-accent: #11161f;       /* Text on accent */
--lane-frame: #303a4a;      /* Timeline lane: context */
--lane-delivery: #254170;   /* Timeline lane: delivery */
--lane-chain: #3a3a72;      /* Timeline lane: blockchain */
--lane-ai: #1d5054;         /* Timeline lane: AI */
```

## Typography

```css
--font-primary: Figtree, system-ui, sans-serif;
```

| Element | Size | Weight |
|---|---|---|
| H1 | `clamp(30px, 3vw, 38px)` | 500 |
| H2 | 32px | 500 |
| H3 | 19px (22px in large cards) | 500 |
| Body | 17px, line-height 1.55 | 400 |
| Card text | 16px | 400 |
| Labels and dates | 15px | 400 |

## Shapes

| Element | Radius |
|---|---|
| Buttons | 12px |
| Cards, timeline lanes, avatar | 16px |
| Timeline blocks | 12px |
| Profile panel | 20px |

Cards and secondary buttons use a `1px solid var(--line)` border. No shadows.

## Components

### Buttons

- `.btn-primary`: filled with the accent
- `.btn`: page background with a thin border, which turns to the accent on hover

### Cards

- `.card`: page background, thin border, 16px radius
- `.card.project`: icon, title, meta, text, links aligned at the bottom

### Hero

Two sides: text on the left, a pale grey profile panel on the right, three highlight cards below. Stacked below 860px.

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

- Sections: 64px of vertical padding, alternating plain and `.band` backgrounds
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

- `index-classique-bleu.html`: showcase, with all CSS inline
- `classique-bleu-design-system.md`: this document

## Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500&display=swap">
```
