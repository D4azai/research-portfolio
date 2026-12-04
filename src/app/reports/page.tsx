import { DocumentStatus } from "@/components/document-status";
import { SectionHeading } from "@/components/section-heading";
import { reportKindLabels, reports } from "@/content/reports";

export default function ReportsPage() {
  return (
    <div className="reports-shell">
      <header className="reports-intro">
        <p className="reports-intro__eyebrow">
          Writing / research documentation
        </p>
        <h1>Reports and research notes</h1>
        <p>
          A structured home for independent research reports, technical
          articles, experimental reports, literature reviews, and notes that are
          ready to share.
        </p>
      </header>
      <section className="reports-section" aria-labelledby="report-types-title">
        <SectionHeading
          index="01 / Formats"
          title="A place for careful writing"
          intro="Each published entry will carry its type, supporting material, references, and the limits of what it establishes."
        />
        <div id="report-types-title" className="report-type-grid">
          {Object.entries(reportKindLabels).map(([kind, label]) => (
            <div className="report-type" key={kind}>
              <p>{String(kind).replaceAll("-", " ")}</p>
              <h2>{label}</h2>
            </div>
          ))}
        </div>
      </section>
      <section className="reports-section" aria-labelledby="reports-list-title">
        <SectionHeading index="02 / Archive" title="Published writing" />
        <div id="reports-list-title" className="report-list">
          {reports.length ? (
            reports.map((report) => (
              <article className="report-item" key={report.slug}>
                <p>{reportKindLabels[report.kind]}</p>
                <h2>{report.title}</h2>
                <span>{report.summary}</span>
              </article>
            ))
          ) : (
            <DocumentStatus
              title="No reports published yet"
              description="Future reports can be authored as MDX files in src/content/reports, registered in src/content/reports.ts, and linked to verified figures, references, tables, or documents."
              status="Archive in preparation"
            />
          )}
        </div>
      </section>
      <section
        className="reports-section reports-materials"
        aria-labelledby="report-materials-title"
      >
        <SectionHeading
          index="03 / Materials"
          title="Supporting material"
          intro="Mathematical notation, references, figures, tables, and technical documents can be attached when their sources are available."
        />
        <p id="report-materials-title">
          No public technical reports or research notes are available at this
          time.
        </p>
      </section>
    </div>
  );
}
