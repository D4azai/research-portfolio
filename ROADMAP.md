# Roadmap

## Phase 1 — Foundation

- [x] Initialize Next.js App Router with strict TypeScript.
- [x] Establish shared layout, navigation, metadata, and accessible focus styles.
- [x] Add route scaffolding for academic pages and project detail pages.
- [x] Add typed research project metadata and content directories.
- [x] Document permanent development and academic integrity rules.
- [ ] Add verified academic content and source documents.

## Phase 1.5 — Editorial interface

- [x] Establish monochromatic editorial visual system and responsive homepage.
- [x] Add reusable section heading, academic link, portrait placeholder, and project preview components.
- [x] Add explicit pending states for unverified profiles and unavailable research updates.

## Phase 2 — Content system

- [x] Add MDX loading for verified research project companions.
- [ ] Add frontmatter validation for project and article metadata.
- [x] Add KaTeX rendering for mathematical notation.
- [x] Add research figures and static document handling.
- [x] Add typed report and publication registries with an academic document workflow.

## Phase 3 — Research presentation

- [x] Establish the monochromatic editorial visual system and responsive page layouts.
- [x] Add project filters and archive navigation.
- [x] Add CV and document-status presentation without fabricated downloads.
- [x] Add metadata, sitemap, robots, Open Graph, Twitter, and structured Person data.
- [x] Remove Publications from primary navigation and indexing until verified records exist.

## Phase 4 — Verification and launch

- [x] Perform responsive browser checks at mobile, tablet, and desktop widths.
- [x] Check MDX hydration, mathematical rendering, image loading, and horizontal overflow.
- [ ] Add automated representative-content and accessibility tests.
- [ ] Verify all external links and document downloads after deployment URL and documents are provided.
- [x] Run the production build on Vercel-compatible settings.
- [x] Review academic claims against the GitHub audit and keep upcoming work explicitly marked.
- [ ] Publish only after a deployment URL, real documents, and final content review are available.

## Phase 5 — Content expansion

- [ ] Add verified technical reports and research notes as MDX entries.
- [ ] Add a reviewed CV PDF under `public/documents/` and configure its download path.
- [ ] Add verified publication metadata only when peer-reviewed, preprint, or independent-report records exist.
- [ ] Set `NEXT_PUBLIC_SITE_URL` so production sitemap and canonical metadata resolve to the deployed site.

## Phase 6 — Production deployment preparation

- [x] Document the Vercel architecture, environment variable, local checks, and content workflows in `README.md`.
- [x] Add a safe `.env.example` without secrets or external service credentials.
- [x] Verify that no database, backend, paid infrastructure, or custom Vercel configuration is required.
- [ ] Confirm `aymanechellak.vercel.app` availability and set `NEXT_PUBLIC_SITE_URL` in Vercel.
- [ ] Review a Vercel preview deployment before any production release.

## Phase 7 - Unified academic presentation

- [x] Consolidate primary navigation into Home, Research, Beyond Academia, and CV.
- [x] Make the homepage a complete academic and personal overview.
- [x] Combine research projects, reports, and publications under the Research archive.
- [x] Combine teaching, music, languages, and independent engineering under Beyond Academia.
- [ ] Add verified reports, publications, and downloadable documents as they become available.
