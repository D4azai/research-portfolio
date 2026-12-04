import Link from "next/link";
import type { ComponentType } from "react";
import type { ResearchProject } from "@/lib/types";

type ResearchProjectArticleProps = {
  project: ResearchProject;
  Content: ComponentType<Record<string, unknown>>;
};

export function ResearchProjectArticle({
  project,
  Content,
}: ResearchProjectArticleProps) {
  return (
    <article className="research-article">
      <header className="research-article__header">
        <Link className="research-article__back" href="/projects">
          ← Research projects
        </Link>
        <div className="research-article__meta">
          <span>{project.statusLabel}</span>
          <span>{project.year}</span>
          <span>{project.classification}</span>
        </div>
        <h1>{project.title}</h1>
        <p className="research-article__abstract">{project.abstract}</p>
        <div className="research-article__topics">
          {project.topics.map((topic) => (
            <span key={topic}>{topic}</span>
          ))}
        </div>
        <a
          className="research-article__repository"
          href={project.repository}
          target="_blank"
          rel="noreferrer"
        >
          View source repository ↗
        </a>
      </header>
      <div className="research-article__body">
        <Content />
      </div>
    </article>
  );
}
