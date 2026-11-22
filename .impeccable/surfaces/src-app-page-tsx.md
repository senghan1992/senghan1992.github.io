---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/projects/[slug]/page.tsx"]
---

# Surface brief — home portfolio (`/`)

## Scope and visitor mode

Home route `/` and the project detail sheets under `/projects/[slug]` that inherit its system. Visitor mode: **Persuade** (a technical reader must decide whether to contact this engineer).

## Audience, job, action

Hiring managers, platform/data leads, and peer engineers screening a senior Data / AI platform engineer. Their job: decide in under a minute whether this person owns real systems. Their action: email, or open a project sheet and check the mechanism. Primary action sits in the title block ("이메일로 연락"), not at the end of the page.

## Proof and content

Only what is true and on hand: three employment records with dates and scope, three real architecture figures (`lg-self-service-platform.png`, `deliverer-e2e.png`, `fitpet-before-after.png`), the real profile photo, the technology lists, the education record. No invented metrics, no public repo claims (all three systems are internal or retired), no placeholder credentials. The pipeline stages in 그림 1 are the real stages of the LG전자 self-service platform.

## Direction and memorable moment

THESIS: the portfolio is a controlled technical document issued by an engineer — a title block, spec tables, a single-line diagram, and a drawing register — refusing the category default of a gradient-blob hero followed by a row of equal icon cards.

OWN-WORLD: cool graphite drawing paper (#E4E6E3 light, #111519 dark), ink (#0F1419 / #E8ECEA), 1px hairline rules (#BEC3C0), and exactly one signal colour, approval-stamp oxide red (#A33725 / #DB6C52). Type: Archivo (variable width) for display and Latin, Pretendard for Korean, Spline Sans Mono for labels, figures, and table data. Material: drafting-paper ground, hairline rules, registration-mark framing, generous binding margins. Component language: title block, spec table, sheet frame, stamp, figure caption.

STORY: the visitor watches the mechanism run (a signal travels the pipeline while each stage's composition is readable), then reads what was built per company, then finds the problems and the solutions per project, then requests the résumé. The page argues "I ship platforms" by showing the flow, never by claiming it.

FIRST VIEWPORT: a 56px document-control bar (document number, revision, section navigation). Below it, the title block occupies the left seven columns — name at 72px, role line, one-line claim, bio, three rows of "made systems", and the primary mail action. The right five columns hold the spec table and the framed profile portrait. The single-line diagram (그림 1) enters at the bottom of the first screen and carries the demonstration.

FORM: assigned — grounded candidate 7 of my grounded list, "Controlled Document / Data Sheet" (seed:36bd7552ddd72bf5).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Constraints

Static export (`output: 'export'`) on GitHub Pages: no server runtime, no image pipeline, no external asset hosts, so all type is self-hosted from `public/fonts`. Dark mode is a class-based inversion of the same document. Korean copy must break between words, never inside a word.

## Unresolved

- Résumé PDF is not in the repository; the page states it is sent on request instead of linking a missing file.
- The starter markdown blog (placeholder posts, third-party authors) is untouched and unlinked from the new navigation; whether to replace or remove it is the owner's call.
