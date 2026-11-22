---
name: SHP–DP–001 Portfolio
description: A controlled technical document — title block, spec tables, and a single-line diagram — for a Data / AI platform engineer.
colors:
  paper: "#E4E6E3"
  paper-dark: "#111519"
  sheet: "#F4F5F2"
  sheet-2: "#ECEEEB"
  ink: "#0F1419"
  ink-2: "#3E474F"
  ink-3: "#5C656D"
  rule: "#BEC3C0"
  rule-2: "#969C99"
  stamp: "#A33725"
  stamp-dark: "#DB6C52"
typography:
  doc-display:
    fontFamily: "Archivo, Pretendard, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  doc-head:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  doc-title:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  doc-lead:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.75
    letterSpacing: "-0.01em"
  doc-body:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: "0em"
  doc-small:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  doc-micro:
    fontFamily: "Spline Sans Mono, Pretendard, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.02em"
  doc-label:
    fontFamily: "Spline Sans Mono, Pretendard, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.16em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.stamp}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.stamp-dark}"
    textColor: "#FFFFFF"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  chip-tag:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  sheet-frame:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
  spec-table:
    backgroundColor: "{colors.sheet-2}"
    textColor: "{colors.ink-2}"
---

# Design System: SHP–DP–001 Portfolio

## Overview

**Creative North Star: "The Controlled Document."**

This site is a technical document issued by an engineer, not a landing page. Everything on it behaves like a drawing sheet set: a document-control bar at the top with a document number and revision, a title block that carries the identity and the meta data, spec tables with hairline rules instead of prose blobs, one single-line diagram that shows the system running, a drawing register for the career record, one sheet per project, and a closing sheet with an approval stamp. The visitor is reading a released document, and the person who released it is the subject of the document.

The world is the drafting office, not the "developer portfolio" genre: cool graphite paper, hairline rules, one stamp colour, tabular figures, monospaced annotations, and square corners. Restrained by default and committed in one place only — the stamp colour marks the primary action, the live stage in the diagram, the active row marker, and the closing stamp. Nothing else is coloured.

**Key Characteristics:**

- Square, ruled, and gridded: every panel is separated by a 1px hairline, never by a shadow or a gap of white.
- One signal colour (approval-stamp oxide red) that always means "this is the live or approved thing".
- Numbers are tabular and monospaced; labels are uppercase monospace with wide tracking; Korean copy breaks between words, never inside one.
- Depth comes from paper, not from glass: panels are near-white sheets on a graphite ground, separated by hairline rules.
- One authored motion only — a signal travelling the pipeline diagram.

## Colors

| Token | Light | Dark | Role |
|---|---|---|---|
| `paper` | `#E4E6E3` | `#111519` | the ground the sheets sit on (Graphite Paper / Night Drafting) |
| `sheet` | `#F4F5F2` | `#181D22` | primary panel surface |
| `sheet-2` | `#ECEEEB` | `#1E242A` | secondary panel, one step down |
| `ink` | `#0F1419` | `#E8ECEA` | headings, body copy, primary rules |
| `ink-2` | `#3E474F` | `#B0B8BC` | secondary copy, table values |
| `ink-3` | `#5C656D` | `#828B91` | labels, captions, metadata (never for body copy) |
| `rule` | `#BEC3C0` | `#2D353B` | 1px hairline rules |
| `rule-2` | `#969C99` | `#475158` | node marks, emphasised rules |
| `stamp` | `#A33725` | `#DB6C52` | the single signal colour |

**The One Colour Rule.** `stamp` is the only saturated colour in the system and it is reserved for four jobs: the primary action, the live or selected stage of the diagram, the expanded/active state marker, and the closing approval stamp. If a new element wants a colour, it wants `ink`, `ink-2`, or `ink-3` instead.

## Typography

- **Display — Archivo** (variable, `wdth` 112%). Latin headlines, sheet numbers, role lines, the stamp word. Tight tracking (`-0.035em`), heavy weights (700–800), never below `1.02` line-height at display size.
- **Body — Pretendard** (variable 45–920). All Korean copy, from the one-line claim down to table values. Body measure stays at 64–72ch; line-height `1.75–1.85`.
- **Data — Spline Sans Mono.** Labels, captions, dates, periods, technology lists, stage codes. Uppercase with `0.16em` tracking for labels; tabular numerals for every figure.
- The ramp is fixed and named (`doc-display`, `doc-head`, `doc-title`, `doc-lead`, `doc-body`, `doc-small`, `doc-micro`, `doc-label`); use those steps in Tailwind rather than one-off literal sizes.
- Korean text must never break inside a word: `word-break: keep-all` on the body is mandatory.
- Latin technical terms stay Latin (`FastAPI`, `n8n`, `Webhook`) — do not translate them inside Korean sentences.

## Layout

- Maximum content width `1440px` with `20px` gutters on mobile and `40px` from `md` up; the sheet set is centred and never bleeds.
- The page is a vertical stack of sheets with `32–40px` between them; a sheet is a bordered surface whose internal columns are separated by 1px rules, never by whitespace gaps.
- The title block splits 1.32fr / 1fr on desktop (identity and action left, spec table and portrait right) and stacks on mobile.
- Section headers pair a heavy Korean heading with a right-aligned monospace sheet reference (`SHEET 03 · CAREER REGISTER`) — the reference identifies the sheet inside the document, it is not a decorative number.
- Responsive: the pipeline diagram is a horizontal single line with orthogonal connectors from `md` up, and a vertical routed run with drop connectors below it; tables collapse their label column rather than scroll.

## Elevation & Depth

Depth is structural, not decorative. There is one shadow in the system, on the sheet surface itself:

```
0 1px 0 0 rgb(var(--ink) / 0.04), 0 22px 48px -32px rgb(var(--ink) / 0.45)
```

It reads as the sheet lifting a millimetre off the paper ground. Never blur a panel, never glow a border, never float a card. Hierarchy is created by the sheet ground (`paper`), the sheet surface (`sheet`), and the hairline rules between them.

## Shapes

- **Concentric rounded corners.** Outer sheets use `16px` (`rounded-2xl`), nested frames, stage cards, and media containers use `12px` (`rounded-xl`), buttons and interactive controls use `8px` (`rounded-lg`), small checkmarks use `4px` (`rounded`), and node dots/pills use `9999px` (`rounded-full`).
- Frames are drawn, not masked: images sit inside a 1px `rule` border with their own background, never cropped with a geometric mask or a gradient fade.
- Checkmarks and arrows are hand-drawn inline SVG at a single 1.5px stroke; no icon font, no emoji, no glyph substitutes.

## Components

- **Document control bar** — sticky, 56px, hairline bottom rule: stamp square, document number, revision, section navigation, external link.
- **Title block** — the identity sheet: name at display size, role line in stamp, one-line claim, bio, a "made systems" list, the primary mail action, plus a spec table and a framed portrait.
- **Spec table** — `dl` of label/value rows separated by hairlines; the label is monospace `ink-3`, the value is `ink-2`.
- **Single-line diagram** — five stage cells joined by orthogonal connectors; a signal sweeps each connector in sequence, the active stage is outlined in stamp, and a readout below names the stage, its composition, and its explanation.
- **Drawing register (career)** — one row per employer: period in mono, organisation, role in stamp, a one-line summary; the row expands to the list of responsibilities with drawn checkmarks.
- **Project sheet** — header (sheet reference, title, period, role), a bordered figure with a numbered caption, `ISSUE` / `SOLUTION` / `FEATURES` columns, a `TECHNICAL COMPOSITION` table, and a link panel that states plainly that no public repository exists.
- **Approval stamp** — a rotated, 3px stamp-coloured frame with the document number, the word `RELEASED`, and the revision.
- **Theme switch** — a small monospace button (AUTO / LIGHT / DARK) fixed bottom-right, square, hairline border.

## Do's and Don'ts

**Do:**

- Show the mechanism: the diagram, the composition table, the issue/solution pairs.
- Keep every rule 1px and every corner square.
- Use tabular, monospaced figures for periods, dates, stage codes, and technology lists.
- Let the stamp colour mean exactly one thing at a time: live, active, approved.
- Write plain Korean with the real technical vocabulary, and keep the copy honest about what cannot be shown publicly.

**Don't:**

- Don't use gradient text, glass/blur panels, glow shadows, or glassmorphism chrome.
- Don't build a grid of equal cards with an icon, a heading, and a paragraph as the page structure.
- Don't put an eyebrow label above a heading, or a badge row under a hero.
- Don't colour things that are not live, active, or approved.
- Don't round corners, fade images, mask them with shapes, or use emoji as icons.
- Don't invent metrics, testimonials, public repositories, or credentials that the person does not have.
