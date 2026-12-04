type AcademicTimelineEntry = {
  period: string;
  title: string;
  institution: string;
  description: string;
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
            <h3 className="academic-timeline__title">{entry.title}</h3>
            <p className="academic-timeline__institution">
              {entry.institution}
            </p>
            <p className="academic-timeline__description">
              {entry.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
