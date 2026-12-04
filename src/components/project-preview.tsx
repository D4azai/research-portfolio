import Link from "next/link";

type ProjectPreviewProps = {
  number: string;
  title: string;
  description: string;
  status: string;
  href: string;
  topics: readonly string[];
  repository: string;
};

export function ProjectPreview({
  number,
  title,
  description,
  status,
  href,
  topics,
  repository,
}: ProjectPreviewProps) {
  return (
    <article className="project-preview">
      <p className="project-preview__number">{number}</p>
      <div className="project-preview__body">
        <p className="project-preview__status">{status}</p>
        <h3 className="project-preview__title">
          <Link href={href}>{title}</Link>
        </h3>
        <p className="project-preview__description">{description}</p>
        <div className="project-preview__meta">
          <ul aria-label={`${title} topics`}>
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <a href={repository} target="_blank" rel="noreferrer">
            Source code <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <span className="project-preview__arrow" aria-hidden="true">
        ↗
      </span>
    </article>
  );
}
