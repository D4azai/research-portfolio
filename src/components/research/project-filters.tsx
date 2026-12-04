import Link from "next/link";
import type { ResearchDomain, ResearchStatus } from "@/lib/types";

type ProjectFiltersProps = {
  activeDomain?: ResearchDomain;
  activeStatus?: ResearchStatus;
};

const domains: Array<{ value: ResearchDomain; label: string }> = [
  { value: "artificial-intelligence", label: "Artificial intelligence" },
  { value: "machine-learning", label: "Machine learning" },
  { value: "communications", label: "Communications" },
  { value: "computational-science", label: "Computational science" },
  { value: "scientific-computing", label: "Scientific computing" },
];

const statuses: Array<{ value: ResearchStatus; label: string }> = [
  { value: "completed", label: "Completed" },
  { value: "experimental", label: "Experimental" },
  { value: "ongoing", label: "Ongoing" },
];

function filterHref(domain?: ResearchDomain, status?: ResearchStatus) {
  const search = new URLSearchParams();
  if (domain) search.set("domain", domain);
  if (status) search.set("status", status);
  const query = search.toString();
  return query ? `/projects?${query}` : "/projects";
}

export function ProjectFilters({
  activeDomain,
  activeStatus,
}: ProjectFiltersProps) {
  return (
    <div className="project-filters" aria-label="Filter research projects">
      <div>
        <p className="project-filters__label">Research domain</p>
        <div className="project-filters__links">
          <Link
            className={!activeDomain ? "is-active" : ""}
            href={filterHref(undefined, activeStatus)}
          >
            All domains
          </Link>
          {domains.map((domain) => (
            <Link
              className={activeDomain === domain.value ? "is-active" : ""}
              href={filterHref(domain.value, activeStatus)}
              key={domain.value}
            >
              {domain.label}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <p className="project-filters__label">Status</p>
        <div className="project-filters__links">
          <Link
            className={!activeStatus ? "is-active" : ""}
            href={filterHref(activeDomain, undefined)}
          >
            All statuses
          </Link>
          {statuses.map((status) => (
            <Link
              className={activeStatus === status.value ? "is-active" : ""}
              href={filterHref(activeDomain, status.value)}
              key={status.value}
            >
              {status.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
