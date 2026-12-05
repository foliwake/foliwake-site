# Design

The visual system of foliwake.org. Tokens live in `styles/styles.css` (`:root`, light and dark).

## World: the printer's proof

Foliwake's promise is that **the preview is what goes live**: someone reviews a proof, and exactly that proof is
printed. The page borrows the printer's proof room: near-neutral proof paper (not cream, not green), a deep
press ink, a broadsheet's ruled columns, and three inks that each do one job. The leaf green comes from the logo.

Mode: **Persuade** (a product's landing page), with Read discipline for the body copy.

## Colour

Owner feedback (2026-12-03): the page read "very green, a bit boring". The paper and the body ink are now
near-neutral, and colour comes from three inks of the proof room, each with one meaning:

- **Leaf green** (the logo): the brand and every action: links, the primary button, scenario buttons, focus,
  Foliwake's own checks in the diagram.
- **Vermilion** (the proofreader's mark): proof marks: the early-beta stamp, and corrections to text (the "Edit
  text" path of the diagram: the changed line, its rule, the new release, the corrected page).
- **Process cyan** (a press ink): site code: the "Change style" path of the diagram, the `$` prompts of the
  command slip, and the two crop marks of the hero sheet. Used sparingly, never for text links.

Colour is never the only cue: the diagram's paths also differ in which card changes, the release label and the
caption; each scenario button carries a chip of its ink as the key.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--color-page` | `#f2f3ef` proof paper | `#101312` press room at night | page ground |
| `--color-surface` | `#e6e8e3` | `#181c1a` | inline code |
| `--color-text` | `#17201b` press ink | `#ebe8df` | text, rules of the feature columns |
| `--color-muted` | `#4d5651` | `#a9b0ab` | secondary text (6.1:1 or more on page and surface) |
| `--color-accent` | `#0b603c` logo green | `#8fd6a9` | brand and action |
| `--color-mark` | `#b23a1d` vermilion | `#ff8d6b` | status stamp, text corrections (5.4:1 / 8.3:1) |
| `--color-process` | `#0a6584` process cyan | `#6ec8e3` | site code, prompts, crop marks (5.9:1 / 9.8:1) |
| `--color-press` | `#18201c` | `#090b0a` | the press bed: the "how it works" band and the command slip |
| `--band-*` | light inks on the press | as dark theme | text, rules and inks on the band (all ≥ 7:1 except rules) |
| `--slip-*` | the paper's own tokens | the dark theme's | paper slips of the diagram lying on the band |

Dark mode is chosen by `prefers-color-scheme`. The logo is dark ink on transparent; in dark mode it sits on a
paper plate (`--color-plate`).

## Type

- Display: **Newsreader** (variable, optical size), weight 400–450, tight tracking (−0.032em at hero size).
  Headings, feature claims, station names, the italic flow note.
- Body: **Schibsted Grotesk** (variable; a face drawn for a news publisher), 17 px, line height 1.6, measure ≤ 62ch.
- Code: the platform monospace stack, only for real commands and URLs.
- Both fonts are self-hosted in `styles/fonts/` (SIL OFL 1.1, licences next to the files).

## Composition

- One page column of 72rem with a fluid gutter (`--gutter`); sections are full-bleed bands.
- The hero is a proof sheet: the headline runs across the whole sheet (up to 5.75rem, two lines at 1280), the
  lead and the stamp share the row under it, and two cyan crop marks sit at opposite corners.
- "How it works" is the one full-bleed dark band (the press bed) in both themes; its diagram slips are paper.
- Sections are Foliwake page sections (`---` in Markdown) styled by `style` in their section metadata:
  `masthead`, `hero`, `how`, `why`, `not`, `try`, `colophon`.
- No cards: features are ruled broadsheet columns; "what it is not" is a ruled list beside its heading.

## Blocks

| Block | Fields | Look |
| --- | --- | --- |
| `stamp` | heading (h2), text × n | rubber-stamp box in the mark colour, double rule, tilted −1.5° on wide screens |
| `flow` | heading (h2)?, list (2–6), text × n | the stations as ruled text columns; with JS above them a diagram of paper slips (sources → Foliwake → your storage → delivery → your site) joined by rules that fill with ink, and two scenario buttons (Edit text, Change style); horizontal ≥ 64rem, vertical below |
| `features` | heading (h2)?, list (2–6) | two ruled columns ≥ 48rem, one below |
| `try` | heading (h2)?, list of inline-code commands, text × n | dark slip with `$` prompts; JS adds copy buttons and sets `  # comments` apart |

## Motion

Two authored moments:

- The stamp lands (rotation and scale settle, 700 ms, exponential ease-out, starting visible).
- The flow diagram explains how one change goes live, in a 7.8 s loop: the changed line of a file is set as a
  correction, ink runs along the rules (650 ms ease-out per step), Foliwake's preview and publish get drawn checks,
  a new release is laid on the storage stack, and the site's page changes. "Edit text" touches one page and leaves
  the code card still; "Change style" is a code release and every page restyles. The loop pauses off screen and in
  a hidden tab. Labels of the diagram live in the block's `ui`; the stations list is the text of record.

With `prefers-reduced-motion` the stamp does not move and the diagram shows its end state without the loop; the
buttons still switch it. Hover: link underline thickens; the primary button lifts 1 px.

## Bans kept

No eyebrow labels, no gradient text, no glass, no icon-card grid, no hero metrics, no invented proof.

## Icons and link preview

Set in `site.yaml` `head`:

- `styles/icons/favicon.svg`: the sprig of the logo (stem and three leaves), drawn to read at 16 px; logo green on
  light tabs, the dark theme's green under `prefers-color-scheme: dark`. `apple-touch-icon.png` (180 × 180) is the
  same mark on proof paper.
- `themeColor`: the page grounds, `#f2f3ef` light and `#101312` dark.
- `styles/social.png` (1200 × 630): the proof sheet as a card: wordmark, the headline in Newsreader, the vermilion
  "Proof approved" stamp and two cyan crop marks. Source `tools/social/social.html`, rendered with
  `node tools/social/render.mjs` (headless Chromium, then a 64-colour palette: images stay small because the whole
  Git history goes with each code release).
