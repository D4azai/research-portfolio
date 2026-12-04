export type ReportKind =
  | "independent-research"
  | "technical-article"
  | "experimental-report"
  | "literature-review"
  | "research-note";

export type ReportEntry = {
  slug: string;
  title: string;
  kind: ReportKind;
  status: "published" | "draft";
  summary: string;
  href?: string;
};

export const reportKindLabels: Record<ReportKind, string> = {
  "independent-research": "Independent research report",
  "technical-article": "Technical article",
  "experimental-report": "Experimental report",
  "literature-review": "Literature review",
  "research-note": "Research note",
};

// Add an entry only when its MDX file and supporting evidence are ready to publish.
export const reports: ReportEntry[] = [];
