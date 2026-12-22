# 변승환 — Data / AI Platform Engineer portfolio

This repository serves one thing:

- **The portfolio** (`/`, `/projects/[slug]`, and standalone app pages `/clavis-pass`, `/haru-check`, `/trading-diary`): a static-exported Next.js site built as a controlled technical document. Content lives in `src/data/portfolio.json`; see [`PORTFOLIO_GUIDE.md`](./PORTFOLIO_GUIDE.md) for how to edit it, [`DESIGN.md`](./DESIGN.md) for the visual system, and [`PRODUCT.md`](./PRODUCT.md) for the product truth.
- **Static legal docs** (`/clavis-pass/privacy.html`, `/clavis-pass/terms.html`): plain HTML in `public/clavis-pass/`, copied to the export as-is.

## Development

```bash
npm run dev     # http://localhost:3000
npm run build   # static export to out/
```

Pushing to `main` triggers [deploy.yml](./.github/workflows/deploy.yml), which builds and publishes `out/` to GitHub Pages.

## Notes

- Started from Vercel's `blog-starter` example; the sample blog has since been removed.
- Styling is [Tailwind CSS](https://tailwindcss.com) v3 plus the document palette in `src/app/globals.css`.
