type ResearchSectionProps = {
  index: string;
  title: string;
  children: React.ReactNode;
};

export function ResearchSection({
  index,
  title,
  children,
}: ResearchSectionProps) {
  return (
    <section className="research-article__section">
      <div className="research-article__section-label">{index}</div>
      <div>
        <h2>{title}</h2>
        <div className="research-article__prose">{children}</div>
      </div>
    </section>
  );
}
