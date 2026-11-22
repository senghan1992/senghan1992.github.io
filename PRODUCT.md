# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: hiring managers and technical recruiters screening senior backend / data / AI platform engineering candidates. They need a fast read of what the candidate has actually built and how deep the technical work goes.
- Secondary: engineering peers and hiring managers evaluating whether this person can design and operate a platform, not just ship features.
- Tertiary: collaborators and recruiters sourcing a data/AI platform engineer for a team.

## Product Purpose

A single public portfolio that makes one claim credible: this engineer can take raw data through automation all the way to AI inference, and can productionize the result as a platform other teams use. Success means a technical reader finishes the page and can describe the candidate's mechanism (request → extraction → transformation → AI inference → workflow orchestration) and cite concrete systems they have operated.

## Positioning

End-to-end data-to-AI platform ownership: self-service data request automation inside security-constrained enterprise environments, conversational AI agent workflows (n8n + webhook orchestration), and the backend/frontend surfaces around them. The mechanism is the pipeline-plus-orchestration loop, not a list of technologies.

## Operating Context

- Deployed as a static-exported Next.js site at senghan1992.github.io (GitHub Pages), so no server runtime, no image pipeline, and no external asset hosts.
- The candidate's work happens inside LG Electronics: security-constrained internal data platforms, request-driven pipelines, AI agent workflows.
- Earlier work: startup founding engineer (Deliverer, delivery/operations SaaS), backend/API and admin work (Fitpet).
- The site also carries a small markdown blog and project detail routes; those exist and must keep working.

## Capabilities and Constraints

- Home route `/` is the portfolio: profile, about, experience, skills, projects, contact.
- `/projects/[slug]` detail pages exist for each project with challenges, solutions, tech stack, and screenshots.
- `/posts/[slug]` markdown blog with `/posts` and `/posts/[slug]` routes.
- All portfolio content is data-driven from `src/data/portfolio.json`; content changes should not require component rewrites.
- Tailwind CSS is the styling system; dark mode is class-based with a system default and a manual switch.
- `resumeUrl` points to `/files/resume.pdf`, which does not exist in the repository yet.
- `certifications` currently contains a placeholder entry ("자격증 이름 / 발급 기관") and must not be presented as a real credential.
- Project screenshots currently reference `placehold.co` placeholder images; they are not real artifacts.

## Brand Commitments

- Name: 변승환 (Seunghwan Byeon). Title: Data / AI Platform Engineer.
- Voice: Korean-first, plain-spoken, engineering-specific; no hype adjectives, no invented claims.
- Existing assets to preserve: `public/images/profile-seunghwan.jpg`, `public/images/lg-self-service-platform.png`, `public/images/deliverer-e2e.png`, `public/images/fitpet-before-after.png`.

## Evidence on Hand

- Real: profile photo; three real project screenshots; employment history with dates and scope; technology lists; education history (Korea University, Urban Engineering B.S., Computer Science M.S.).
- Missing and must not be fabricated: quantitative metrics, user counts, latency or cost numbers, testimonials, customer names beyond the employer, public repository URLs (GitHub links currently resolve to the account profile, not to project repositories), a résumé PDF, real credential entries, and real project screenshots beyond the three on hand.

## Product Principles

1. Show the mechanism, not the adjectives. Every section should let a reader see data moving, not read that data moves.
2. Prove depth with system artifacts: architecture, orchestration, constraints, and trade-offs, using only facts already true.
3. One page, one argument. The home page has a thesis; every block serves it.
4. Technical credibility outranks decoration. Craft belongs in the system's own visual logic, not in effects layered over generic cards.
5. Honest by default. Where a project has no public repo or metric, the design says so plainly instead of implying one.

## Accessibility & Inclusion

- Korean-first copy with English technical terms retained as-is.
- Dark mode supported site-wide; text contrast must hold in both themes.
- Motion and any canvas/animated background must respect `prefers-reduced-motion`.
