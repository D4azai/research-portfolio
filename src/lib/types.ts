export type ResearchStatus =
  "completed" | "experimental" | "ongoing" | "planned";

export type ResearchDomain =
  | "artificial-intelligence"
  | "communications"
  | "computational-science"
  | "machine-learning"
  | "scientific-computing";

export type ResearchProject = {
  slug: string;
  title: string;
  summary: string;
  status: ResearchStatus;
  statusLabel: string;
  classification: string;
  domains: ResearchDomain[];
  topics: string[];
  year: number;
  repository: string;
  repositoryLabel: string;
  abstract: string;
  contentModule: "neurojscc-ldpc" | "co2-fem-simulator";
  featured: boolean;
  hasResults: boolean;
};

export type DraftResearchProject = Omit<ResearchProject, "contentModule"> & {
  contentModule: "polytg-benchmark" | "poseadapt";
};
