import Link from "next/link";
import { ProjectFilters } from "@/components/research/project-filters";
import { projects } from "@/content/projects";
import type { ResearchDomain, ResearchStatus } from "@/lib/types";

type ProjectsPageProps = {
  searchParams: Promise<{ domain?: string; status?: string }>;
};

const validDomains: ResearchDomain[] = [
  "artificial-intelligence",
  "communications",
  "computational-science",
  "machine-learning",
  "scientific-computing",
];
const validStatuses: ResearchStatus[] = [
  "completed",
  "experimental",
  "ongoing",
];

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const params = await searchParams;
  const activeDomain = validDomains.includes(params.domain as ResearchDomain)
    ? (params.domain as ResearchDomain)
    : undefined;
  const activeStatus = validStatuses.includes(params.status as ResearchStatus)
    ? (params.status as ResearchStatus)
    : undefined;
  const visibleProjects = projects.filter(
    (project) =>
      (!activeDomain || project.domains.includes(activeDomain)) &&
      (!activeStatus || project.status === activeStatus),
  );

  return (
    <div className="projects-shell">
      <header className="projects-intro">
        <p className="projects-intro__eyebrow">
          Research archive / verified work
        </p>
        <h1>Research projects</h1>
        <p>
          Project companions built from public source materials, with the
          boundary between completed evidence, experimental prototypes, and
          planned work kept visible.
        </p>
      </header>
      <ProjectFilters activeDomain={activeDomain} activeStatus={activeStatus} />
      <section
        className="projects-directory"
        aria-labelledby="projects-directory-title"
      >
        <div className="projects-directory__heading">
          <p id="projects-directory-title">
            {visibleProjects.length} published{" "}
            {visibleProjects.length === 1 ? "project" : "projects"}
          </p>
          <span>Incomplete work remains in the internal draft registry.</span>
        </div>
        {visibleProjects.length ? (
          visibleProjects.map((project, index) => (
            <article className="project-directory-item" key={project.slug}>
              <span className="project-directory-item__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="project-directory-item__status">
                  {project.statusLabel} · {project.year}
                </p>
                <h2>
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h2>
                <p>{project.summary}</p>
                <div className="project-directory-item__topics">
                  {project.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </div>
              <span
                className="project-directory-item__arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </article>
          ))
        ) : (
          <p className="projects-empty">
            No published project matches these filters.
          </p>
        )}
      </section>
    </div>
  );
}
