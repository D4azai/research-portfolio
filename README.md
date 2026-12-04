# Aymane Chellak — Research Portfolio

Personal academic and research portfolio for Aymane Chellak, a final-year engineering student in Data Science and Computer Science preparing for doctoral research in Artificial Intelligence.

The site is intentionally content-first. It presents verified research projects, academic background, teaching activities, technical notes, and future publication records without implying affiliations, results, or peer review that have not been documented.

## Technical architecture

- **Next.js App Router** with static generation for public pages and published research projects.
- **TypeScript** in strict mode.
- **MDX** for research project articles and future reports or research notes.
- **KaTeX** for mathematical notation in research content.
- **CSS** for the monochromatic editorial design system; no UI framework or animation library is required.
- **Vercel-compatible deployment** with no database, API server, paid service, or runtime secret.

Content and presentation are separated as follows:

```text
src/
├── app/          Routes, metadata, sitemap, and robots.txt
├── components/   Reusable presentation and research components
├── config/       Site-wide links, contact fields, and deployment URL
├── content/      Typed academic records and MDX articles
└── lib/          Shared TypeScript types and helpers
public/
├── documents/    Real PDFs and reports when they are available
└── figures/      Locally archived research figures and photographs
docs/             Audit, quality, and document-management notes
```

## Local development

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The available checks are:

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
npm run start
```

The project does not need a local database or external API credentials.

## Content management

Site-wide academic links and contact fields are defined in [`src/config/site.ts`](./src/config/site.ts). Empty values are intentional: a link is not rendered until it has been provided and verified.

Personal, academic, teaching, CV, research, report, and publication content is kept in typed files under [`src/content/`](./src/content/). Presentation components live under [`src/components/`](./src/components/), so content can be edited without changing page layout logic.

Do not add a claim, affiliation, result, citation, or publication record unless it is supported by a source that can be checked. Mark planned work as upcoming or draft, and keep incomplete research outside the public project registry.

## Adding a research project

1. Verify the repository, README, source files, data, experiment scripts, evaluation outputs, and documentation.
2. Add a typed record to [`src/content/projects.ts`](./src/content/projects.ts).
3. Add an MDX article under [`src/content/projects/`](./src/content/projects/).
4. Register the MDX module in [`src/app/projects/[slug]/page.tsx`](./src/app/projects/[slug]/page.tsx).
5. Place verified local figures in [`public/figures/`](./public/figures/) and real technical documents in [`public/documents/`](./public/documents/). Use repository-hosted assets only when their source and availability are clear.
6. Label the project as completed, ongoing, experimental, or engineering work according to the evidence. Do not publish draft records through the public project registry.
7. Run the lint, typecheck, formatting, and production build checks.

Research MDX supports the reusable academic components in [`src/components/research/`](./src/components/research/), including equations, figures, tables, citations, code excerpts, and diagrams. Only include results and baselines that are present in the verified source material.

## Adding publications and reports

Publication records belong in [`src/content/publications.ts`](./src/content/publications.ts). The registry must distinguish peer-reviewed publications, preprints, and independent technical reports and must contain verified citation metadata. The Publications route stays out of primary navigation and public indexing while the registry is empty.

Reports and research notes belong in [`src/content/reports.ts`](./src/content/reports.ts), with supporting MDX files under a future [`src/content/reports/`](./src/content/reports/) directory. Add an entry only when the corresponding content, references, figures, and downloadable document (if advertised) are ready. Do not create placeholder PDFs or fictional citation records.

## Updating the CV

Update the structured CV content in [`src/content/cv.ts`](./src/content/cv.ts). Add a real PDF to [`public/documents/`](./public/documents/) and set `documents.cvPdf` in [`src/config/site.ts`](./src/config/site.ts) only when that document is available and ready to share. The current site intentionally does not advertise a downloadable CV when no verified PDF is present.

## Managing academic links

Edit the `links` object in [`src/config/site.ts`](./src/config/site.ts). Use full HTTPS URLs for verified external profiles. Leave an entry as `null` until the profile is supplied and checked; the navigation and academic link components omit null values automatically.

## Deployment on Vercel

The repository can be imported directly into Vercel. Vercel detects Next.js and uses the existing `build` script; no custom `vercel.json`, database, server process, or paid integration is required.

1. Import the GitHub repository `D4azai/research-portfolio` into Vercel.
2. Keep the project root at the repository root. Use the default Next.js framework preset and the default install/build settings.
3. Add the production environment variable below in Vercel before the first production build:

   ```text
   NEXT_PUBLIC_SITE_URL=https://aymanechellak.vercel.app
   ```

   Set it to the actual assigned production URL if the preferred domain is unavailable. This value controls `metadataBase`, absolute Open Graph URLs, canonical URL generation, `robots.txt`, and the sitemap. Do not add secrets: the application currently has no secret environment variables.

4. Configure the desired `aymanechellak.vercel.app` domain in Vercel only after confirming that it is available. This repository does not claim domain availability and does not perform deployment automatically.
5. Verify the preview deployment at the public routes, then promote it through Vercel after review.

For a local production-equivalent check, create an untracked `.env.local` from [`.env.example`](./.env.example), run `npm run build`, and then run `npm run start`.

## Production readiness

The latest local verification passes `npm run lint`, `npm run typecheck`, `npm run format:check`, and `npm run build`. The remaining deployment decision is external: confirm the preferred Vercel domain, set `NEXT_PUBLIC_SITE_URL` in the Vercel project, and review the generated metadata and sitemap on the resulting preview. See [`docs/quality-review.md`](./docs/quality-review.md) for the broader audit and [`ROADMAP.md`](./ROADMAP.md) for remaining content work.

## Suggested commit message

```text
docs: prepare research portfolio for Vercel deployment
```
