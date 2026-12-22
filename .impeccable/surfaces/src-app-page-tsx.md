---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/projects/[slug]/page.tsx","src/app/clavis-pass/page.tsx","src/app/haru-check/page.tsx","src/app/trading-diary/page.tsx"]
---

# Surface brief — home portfolio (`/`)

## Scope and visitor mode

Home route `/` and the project detail routes (`/clavis-pass`, `/haru-check`, `/trading-diary`, `/projects/[slug]`) that inherit its visual world. Visitor mode: **Experience** (the visitor explores six concrete works — three personal apps and three enterprise platforms — in one quiet, high-craft editorial spread).

## Audience, job, action

Hiring managers, engineering leads, and peers evaluating a senior Data / AI Platform Engineer who also ships standalone native/Flutter products. Their job: scan both personal apps and enterprise systems in seconds without endless scrolling, then open any work's dedicated page or email directly.

## Proof and content

Real evidence only: 3 personal apps (`Clavis Pass`, `하루체크`, `거래 일지`) with real app covers/screenshots, 3 enterprise systems (`LG전자 Self-Service Data/AI Platform`, `딜리버러`, `핏펫`) with real architecture figures, 3 employment records with dates and achievements, real profile photo, education record. No pipeline diagram on home, no modal preview detours, no invented metrics.

## Direction contract

- **THESIS:** The portfolio opens as a Brodovitch-inspired two-page luxury monograph spread divided by a central vertical gutter — refusing both the category's bloated vertical card-grid scroll and the prior dense drafting-sheet resume.
- **OWN-WORLD:** Warm cotton paper (`#F7F5F1` light / `#0F0E0D` dark), quiet spread fog (`#EFECE6` / `#161513`), hairline rules (`#D9D6D1` / `#2A2825`), Didot ink (`#0B0B0B` / `#F5F2EC`), photogravure grey (`#6B6965` / `#9A958C`), and one editorial crimson hairline (`#B11E2A` / `#D94A54`) marking the active work and primary hover/focus rules. Display voice: self-hosted Bodoni Moda paired with Pretendard for Korean and Spline Sans Mono strictly for dates/stack metadata. Zero rounded-box chrome, zero drop shadows, zero eyebrows.
- **STORY:** In one glance the visitor understands who 변승환 is, scans both Personal Apps (03) and Enterprise Systems (03) on the left page, previews the hovered/focused work's plate across the gutter on the right page, clicks straight into its dedicated page, or scrolls briefly to a calm career ledger and contact spread.
- **FIRST VIEWPORT:** A single full-height editorial spread split down a 1px vertical gutter (stacked cleanly on mobile). Left page: crisp top masthead, calm name (`변승환`) + role + concise bio, followed immediately by the separated compact Personal Apps (01–03) and Enterprise Systems (04–06) index rows. Right page: quiet navigation links (`경력`, `연락`), the framed visual plate for the active work with a one-line caption and direct "상세 페이지 열기" link, plus the primary contact action.
- **FORM:** Competitive challenger `brand-identity-canon-brodovitch-bazaar-spread` ("에디토리얼 스프레드"), chosen by the user on the decision page (`seed:c1652eb5fba50928`).
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Constraints

Static export (`output: 'export'`, `trailingSlash: true`) on GitHub Pages. All fonts self-hosted in `public/fonts/`. Dark mode class-based via `ThemeSwitcher`. Korean copy uses `word-break: keep-all`. Minimal, calm transitions only; full `prefers-reduced-motion` support.
