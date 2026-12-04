# Website quality review

**Review date:** 4 December 2026  
**Scope:** Technical, visual, responsive, accessibility, performance, metadata, and academic-integrity review of the local research portfolio

## Verification summary

| Check                   | Result                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------- |
| TypeScript strict check | Passed with `npm.cmd run typecheck`                                                     |
| ESLint                  | Passed with `npm.cmd run lint`                                                          |
| Prettier                | Passed with `npm.cmd run format:check`                                                  |
| Production build        | Passed with `npm.cmd run build`; all application routes generated successfully          |
| Browser route checks    | All public routes and both published project routes returned HTTP 200 locally           |
| Mobile layout           | Checked at 375px; no document overflow after the MDX table fix                          |
| Tablet layout           | Checked at 768px; no document overflow                                                  |
| Desktop layout          | Checked at 1440px; no document overflow                                                 |
| MDX hydration           | Citation markup corrected; fresh browser checks reported no new console errors          |
| Mathematical rendering  | KaTeX equation rendered on the NeuroJSCC-LDPC project page                              |
| Image loading           | Repository-hosted research figure loaded successfully in the browser check              |
| Navigation              | Publications is absent from the primary navigation; verified CV and GitHub links remain |

## Corrections made

### Responsive design and mobile usability

The site uses a shared content width, grid layouts that collapse at the mobile breakpoint, readable line lengths, and touch-sized text links. The project article initially allowed its wide experimental table to expand the document on a 375px viewport. The article grid now permits its content column to shrink, and the table remains scrollable within its own wrapper. Browser checks reported document widths of 360px at the 375px viewport, 753px at the 768px viewport, and 1425px at the 1440px viewport.

### Typography and spacing

The visual system remains monochromatic and editorial: serif display headings, sans-serif body text, thin borders, restrained labels, and generous section spacing. The review ran Prettier across the repository so the source style is consistent and the format check is clean.

### Navigation and keyboard access

The header uses semantic `header` and `nav` elements with descriptive link text. A visible-on-focus “Skip to content” link now targets the main landmark. Focus outlines remain visible for keyboard users. The navigation wraps on narrow screens instead of requiring a hidden menu interaction.

### Semantic HTML and accessibility

Pages use `main`, `header`, `footer`, `section`, `article`, `figure`, `figcaption`, headings, definition lists, and table headers with scopes where appropriate. Research figures have descriptive alternative text; equations expose an accessible label; research tables include captions. The project page's citation markup was changed from nested paragraph elements to valid block structure, removing the browser hydration warning.

An automated axe or screen-reader audit is not yet part of the repository. Manual browser inspection covered landmarks, heading presence, link names, keyboard focus entry, table semantics, and mobile overflow.

### Metadata, indexing, and structured data

The root layout now provides title templates, descriptions, Open Graph metadata, Twitter summary metadata, and a Schema.org `Person` record containing only the verified name, role description, GitHub profile, and AYNKO Studio link. No affiliation, publication, award, or institutional endorsement is encoded in structured data.

`/robots.txt` allows the public site and disallows `/publications`, which has no verified records. The Publications route also sets `noindex, nofollow` metadata and is absent from primary navigation. `/sitemap.xml` is implemented and includes public routes plus published project pages when `NEXT_PUBLIC_SITE_URL` is configured.

### Performance and assets

The production build is static for the content pages and statically generates both published project pages. The only published research image is a genuine repository-hosted figure and is loaded with asynchronous decoding. No fabricated portrait, chart, logo, or research figure was added.

The current figure is referenced from GitHub's raw asset URL because the source repository was audited without modifying or cloning it. A future deployment should archive a verified copy under `public/figures/` and use a configured image component or local static asset for stronger caching and image optimization.

Unused dependencies identified during the audit were removed: `@mdx-js/react`, `gray-matter`, `lucide-react`, `rehype-katex`, and `remark-math`. The active MDX loader and KaTeX renderer are the only dependencies needed for the current content path.

## Academic-integrity review

The public project registry contains only NeuroJSCC-LDPC and CO₂ FieldLab because the audit found enough verified material for those two project companions. PolyTg-Bench and PoseAdapt remain in the draft registry because their central experiments were not verified. The upcoming Grenoble research internship is labelled as upcoming wherever it appears.

The publications registry is empty. No publication, preprint, DOI, citation, technical report download, student record, testimonial, private contact detail, experimental result, or affiliation was added without supporting evidence. The CV deliberately presents the verified academic and technical record without claiming peer review or completed outcomes.

## Remaining limitations

- A deployment URL has not been provided. Until `NEXT_PUBLIC_SITE_URL` is set, the sitemap is intentionally empty and canonical absolute URLs cannot be emitted without inventing a domain.
- There is no verified CV PDF or public technical report, so the site exposes status messages and a documented workflow instead of fake downloads.
- LinkedIn, Google Scholar, and direct email links remain absent because they were not provided or verified.
- The research figure remains an external raw GitHub asset and should be archived locally before deployment.
- Automated accessibility testing, external link monitoring, and document-download tests remain to be added.
- The application has no authenticated or private area; only content placed in the public repository and public assets directory is publishable.

## Follow-up actions

1. Set `NEXT_PUBLIC_SITE_URL` in the deployment environment and verify the generated sitemap and canonical metadata.
2. Add a real reviewed CV PDF under `public/documents/` and configure its path in `src/config/site.ts`.
3. Add verified reports as MDX entries under `src/content/reports/` with source-backed figures, equations, tables, and references.
4. Add automated accessibility and link checks before deployment.
5. Archive the verified research figure under `public/figures/` and recheck the production asset path.
