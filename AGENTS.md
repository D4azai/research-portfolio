# Research Portfolio Development Rules

## Purpose

This repository is the personal academic and research portfolio of Aymane Chellak. It should read like the website of an AI researcher in training at a reputable university.

## Development rules

- Use strict TypeScript and keep presentation components separate from academic content.
- Prefer server components and static generation. Add client components only when interaction requires them.
- Keep reusable UI in `src/components`, site-wide configuration in `src/config`, typed content in `src/content`, and shared helpers in `src/lib`.
- Store MDX articles and research notes in `src/content`; keep figures in `public/figures` and documents in `public/documents`.
- Use accessible semantic HTML, visible focus states, keyboard-friendly navigation, and descriptive link text.
- Keep dependencies small and justify new dependencies in the change description.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` before considering a change complete.

## Design philosophy

The visual language should be restrained, readable, scholarly, and content-first. Favor typography, whitespace, clear hierarchy, and durable layouts over promotional effects. The site is not a commercial portfolio, freelance landing page, or SaaS dashboard.

## Academic integrity

- Never fabricate publications, citations, affiliations, awards, research results, employment, teaching activity, or academic achievements.
- Mark planned or incomplete work clearly.
- Preserve the distinction between personal projects, coursework, research experience, and peer-reviewed scholarship.
- Cite external sources accurately when content is added.
- Do not imply peer review, institutional endorsement, or experimental results without evidence.
