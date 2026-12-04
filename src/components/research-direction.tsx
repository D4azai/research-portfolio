type ResearchDirectionProps = {
  number: string;
  title: string;
  description: string;
  keywords: readonly string[];
};

export function ResearchDirection({
  number,
  title,
  description,
  keywords,
}: ResearchDirectionProps) {
  return (
    <article className="research-direction">
      <p className="research-direction__number">{number}</p>
      <h2 className="research-direction__title">{title}</h2>
      <p className="research-direction__description">{description}</p>
      <ul
        className="research-direction__keywords"
        aria-label={`${title} topics`}
      >
        {keywords.map((keyword) => (
          <li key={keyword}>{keyword}</li>
        ))}
      </ul>
    </article>
  );
}
