import type { Metadata } from "next";
import { DocumentStatus } from "@/components/document-status";
import { publications } from "@/content/publications";

export const metadata: Metadata = {
  title: "Publications",
  description: "Verified publications and scholarly records.",
  robots: { index: false, follow: false },
};

export default function PublicationsPage() {
  return (
    <div className="publications-shell">
      <header className="publications-intro">
        <p>Scholarship / verified records</p>
        <h1>Publications</h1>
        <p>
          This section distinguishes peer-reviewed publications, preprints, and
          independent technical reports. It remains unpublished until accurate
          citation metadata is available.
        </p>
      </header>
      <section className="publications-status" aria-label="Publication status">
        {publications.length ? (
          publications.map((publication) => (
            <article key={`${publication.title}-${publication.year}`}>
              <p>{publication.kind}</p>
              <h2>{publication.title}</h2>
              <span>
                {publication.venue} · {publication.year}
              </span>
            </article>
          ))
        ) : (
          <DocumentStatus
            title="No verified publications"
            description="No peer-reviewed publication, preprint, or independent technical report is currently listed. This page is excluded from the primary navigation and public indexing until verified records exist."
            status="Not published"
          />
        )}
      </section>
    </div>
  );
}
