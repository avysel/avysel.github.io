# AGENTS.md

Rules for any agent working on this repository: the personal site of Alexandre Vanryssel (freelance Tech Lead / Solution Architect, Lille), live at avysel.github.io. These are the owner's own rules. Follow them strictly.

## Project

- Static site in plain HTML, CSS and JavaScript. No build step.
- `web/` holds everything that is published: `index.html`, `css/styles.css`, `js/main.js`, `favicon.svg`, `robots.txt`, `sitemap.xml`, the Google verification file and `.nojekyll`.
- The repository root is not published: `README.md`, `AGENTS.md`, `.gitignore` and `design/` (the owner's design library, keep it). Anything that must be published goes in `web/`. Anything that must not be published stays at the root.
- Deployed to GitHub Pages (`avysel/avysel.github.io`, branch `main`) by the GitHub Actions workflow `.github/workflows/pages.yml`, which publishes only `web/`.
- Google Analytics tag (Google's current snippet, `gtm.js?id=G-98S87CHWHM`) sits right after `<head>`. Do not rewrite it.

## How to work

- Preview first. Changes go first into the preview. Update the site files only when the owner asks ("update", "mets à jour").
- Make the minimal change requested. Do not rewrite, remove or reword more than asked. Keep each thing at its right level: a detail stays inside its parent.
- Never invent content about the owner. Use only his CV or his own words. If information is missing, say so or ask. Do not extrapolate (no "from the start", no "Java only", no personal-trait sentences).
- Do not touch the domain, DNS or `CNAME`. The owner handles them.
- Do not talk about commits unless asked. Commit messages: simple, in English. Commits are signed by the owner (`git commit -S`); an agent cannot sign or push.
- Answer only what is asked. No unsolicited advice or lessons. Do not end a reply with a courtesy question. If information is missing, search the web.

## Code

- All code is in English: ids, anchors, classes, file names and comments. No French comment anywhere.
- French appears only in visitor-facing text.
- Translations: French lives in the HTML. English lives in `data-en` attributes (text) and `data-en-label` (aria-labels). `js/main.js` contains no text.
- Theme: `data-theme="light|dark"` on `<html>`. localStorage keys: `theme`, `lang`.
- Google-hosted fonts are fine (Onest, JetBrains Mono).

## Design

- Light, clean, modern, tech, classic. Not too artistic. Not heavy or aggressive.
- Hero in two sides (left and right), never centred. Small name. No photo.
- Each project is a card. The homelab stays in its own card.
- Path (Parcours): vertical swim lanes showing simultaneous activities. All details stay inside the blocks at every screen size. No vertical text.
- Section backgrounds alternate grey and white: Ce que je fais (grey), Parcours (white), Conférences (grey), Projets (white), Langues (grey), Contact (white). Keep the alternation when adding a section.
- Palette (cool, terracotta accent). Light: bg `#ffffff`, tint/card `#f4f6f8`, ink `#0e1116`, soft `#545c68`, line `#dde2e8`, accent `#c8492b`. Dark: bg `#0e1116`, tint `#151a21`, card `#1a2029`, ink `#eef1f5`, soft `#a7b0bc`, line `#2d3540`, accent `#f2643f`.
- Lane colours stay the warm ones: frame `#e8e6e3` / `#383431`, delivery `#f9ddd0` / `#5c3627`, chain `#f7e8bf` / `#4f431f`, ai `#d8e8dc` / `#2b4634` (light / dark).
- Hover states use the ink colour.
- The GitHub button uses the GitHub logo, not `<>`.

## Texts

- Natural, human, flowing sentences. Not stiff, not bombastic, not "AI-sounding".
- No lists disguised as sentences (no run of "I do X, I do Y, I do Z"). Prefer a flowing sentence.
- Focus on what, not when: no dates or timeline wording in summary texts.
- No bold in site texts.
- Do not write "POC" or "proofs of concept" in text you write. Existing occurrences in the owner's own texts are left as they are.
- Do not cite small personal projects in the summary text. Generalise.
