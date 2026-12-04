export type PublicationKind =
  "peer-reviewed" | "preprint" | "independent-technical-report";

export type PublicationEntry = {
  title: string;
  kind: PublicationKind;
  year: number;
  venue: string;
  href?: string;
};

export const publicationKindLabels: Record<PublicationKind, string> = {
  "peer-reviewed": "Peer-reviewed publication",
  preprint: "Preprint",
  "independent-technical-report": "Independent technical report",
};

// Keep this empty until a publication or report has verified citation metadata.
export const publications: PublicationEntry[] = [];
