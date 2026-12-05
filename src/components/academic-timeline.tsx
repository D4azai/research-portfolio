import { ExperienceLogo } from "@/components/experience-logo";

type AcademicTimelineEntry = {
  period: string;
  title: string;
  institution: string;
  description: string;
  logo?: string;
};

type AcademicTimelineProps = {
  entries: readonly AcademicTimelineEntry[];
};

export function AcademicTimeline({ entries }: AcademicTimelineProps) {
  return (
    <div className="academic-timeline">
      {entries.map((entry) => (
        <article
          key={`${entry.period}-${entry.title}`}
          className="academic-timeline__item"
        >
          <p className="academic-timeline__period">{entry.period}</p>
          <div>
            <div className="experience-record__heading">
              <ExperienceLogo src={entry.logo} />
              <div>
                <h3 className="academic-timeline__title">{entry.title}</h3>
                <p className="academic-timeline__institution">
                  {entry.institution}
                </p>
              </div>
            </div>
            <p className="academic-timeline__description">
              {entry.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
