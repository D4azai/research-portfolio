# Academic documents workflow

This site does not fabricate downloadable documents. Add a real, reviewed PDF only when it exists and its contents are ready to publish.

## CV PDF

1. Place the reviewed file in `public/documents/`, for example `public/documents/aymane-chellak-cv.pdf`.
2. Set `siteConfig.documents.cvPdf` in `src/config/site.ts` to `/documents/aymane-chellak-cv.pdf`.
3. The CV page will automatically render the download link.

Until those steps are complete, the page deliberately shows a non-downloadable status message.

## Reports and research notes

1. Add a report as an MDX file under `src/content/reports/`.
2. Import the reusable research components for equations, figures, tables, citations, diagrams, and code where the supporting evidence exists.
3. Add a typed entry to `src/content/reports.ts` only after the report and its sources are ready to publish.
4. Link supporting documents from `public/documents/` only when the actual files are present.

Do not add a title, citation, DOI, result, figure, or download link unless it can be verified from the underlying source material.

## Publications

Publication records belong in `src/content/publications.ts`. Each record must identify whether it is peer-reviewed, a preprint, or an independent technical report and must include verified citation metadata. The empty registry currently keeps the page out of primary navigation and marks its route as `noindex`.
