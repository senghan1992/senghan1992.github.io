---
name: Editorial Spread Portfolio
description: A Brodovitch-inspired two-page editorial monograph spread — central vertical gutter, warm cotton paper, hairline rules, and one crimson signal — for 변승환's Data / AI Platform & Product portfolio.
colors:
  paper: "#F7F5F1"
  paper-dark: "#0F0E0D"
  sheet: "#FBFAF7"
  sheet-dark: "#141312"
  sheet-2: "#EFECE6"
  sheet-2-dark: "#191816"
  ink: "#0B0B0B"
  ink-dark: "#F5F2EC"
  ink-2: "#2F2F2F"
  ink-2-dark: "#C4BFB6"
  ink-3: "#666460"
  ink-3-dark: "#948F87"
  rule: "#D9D6D1"
  rule-dark: "#2C2A27"
  rule-2: "#B8B4AD"
  rule-2-dark: "#44413C"
  stamp: "#B11E2A"
  stamp-dark: "#EC6870"
typography:
  doc-display:
    fontFamily: "Bodoni Moda, Pretendard, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  doc-head:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  doc-title:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  doc-lead:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: "-0.01em"
  doc-body:
    fontFamily: "Pretendard, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.8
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
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "8px 20px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  spread-frame:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
---

# Design System: Editorial Spread Portfolio

## Overview

**Creative North Star: "The Editorial Spread."**

Modeled on Alexey Brodovitch's two-page *Harper's Bazaar* monograph spreads, the portfolio replaces bloated vertical card stacks and dense resume templates with a calm, high-contrast two-page layout divided by a razor-thin 1px vertical central gutter. The left page holds identity and a compact, separated index of Personal Apps (03) and Enterprise Systems (03); the right page answers across the gutter with the framed visual plate of the active work and direct navigation to its dedicated page.

**Key Characteristics:**

- Two-page spread topology (`lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)]`) with top and bottom horizontal hairlines aligned continuously across the central spine.
- Sharp 0px editorial geometry — no rounded card shells, no drop shadows, no background grids, no floating widgets.
- One editorial crimson accent (`stamp`) reserved strictly for the active work's hairline rule, active titles, and hover/focus underline cues.
- Zero modal detours: every index row navigates directly to its dedicated route (`/clavis-pass`, `/haru-check`, `/trading-diary`, `/projects/[slug]`).

## Colors

| Token | Light | Dark | Role |
|---|---|---|---|
| `paper` | `#F7F5F1` | `#0F0E0D` | Warm cotton paper / obsidian cotton-charcoal (left spread ground) |
| `sheet` | `#FBFAF7` | `#141312` | Bright editorial frame surface |
| `sheet-2` | `#EFECE6` | `#191816` | Quiet fog spread (right spread ground) |
| `ink` | `#0B0B0B` | `#F5F2EC` | Headings, primary button fill, primary index copy |
| `ink-2` | `#2F2F2F` | `#C4BFB6` | Body copy and secondary links |
| `ink-3` | `#666460` | `#948F87` | Tabular dates, stack hints, and uppercase labels (≥4.5:1) |
| `rule` | `#D9D6D1` | `#2C2A27` | 1px vertical gutter and horizontal hairline rules |
| `rule-2` | `#B8B4AD` | `#44413C` | Emphasized border and scrollbar thumb |
| `stamp` | `#B11E2A` | `#EC6870` | Editorial crimson — active row hairline, active state, hover accent |

## Typography

- **Display — Bodoni Moda** (self-hosted variable 400–600). Used for Latin nameplate, role line, and monograph markers with high hairline contrast.
- **Body & Korean Headings — Pretendard** (self-hosted variable 45–920). Crisp Korean hierarchy with `word-break: keep-all` enforced globally.
- **Metadata — Spline Sans Mono** (self-hosted 400–500). Reserved strictly for tabular dates, project index numerals (`01`–`06`), email address, and compact tech stack hints.

## Layout

- Maximum width `1440px` bounded by 1px vertical outer hairlines (`border-x border-rule`).
- First viewport (`lg:min-h-[100svh]`) presents the complete two-page project spread so all 6 works fit above the fold on desktop.
- Below the fold, Career (`#career`) and Contact (`#contact`) inherit the exact same 1:1 central gutter split.

## Elevation & Depth

Flat tonal layering only (`paper` vs `sheet-2` separated by `1px solid rule`). No drop shadows, no glassmorphism, no blur panels.

## Shapes

Strict `0px` corners across all plates, buttons, toggles, and portraits.

## Components

- **Editorial Spread (`editorial-spread.tsx`):** Two-page split with separated `개인 앱` / `회사 시스템` compact index on the left and live-switched visual plate on the right.
- **Career Register (`career-register.tsx`):** Left-page portrait + education paired across the gutter with an expandable 3-company ledger on the right.
- **Closing Sheet (`closing-sheet.tsx`):** Two-column contact colophon with primary mail CTA and quiet metadata ledger.
- **Theme Toggle (`theme-switcher.tsx`):** Inline `자동 / 다크 / 라이트` hairline toggle mounted inside the top nav bar (no floating overlay).
- **Project Detail (`project-detail.tsx`):** Inherits the same 0px border, cotton/fog split, and hairline hierarchy across `/clavis-pass`, `/haru-check`, `/trading-diary`, and `/projects/[slug]`.

## Do's and Don'ts

- **Do** keep top and bottom horizontal hairlines aligned across the central 1px vertical gutter.
- **Do** link every project entry directly to its dedicated page without modal detours.
- **Don't** add eyebrows/kickers above headings, rounded card grids, drop shadows, or gimmicky animations.
- **Don't** introduce floating corner controls that can overlap content on mobile.
