type SectionHeadingProps = {
  index: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ index, title, intro }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-heading__index">{index}</p>
      <div>
        <h2 className="section-heading__title">{title}</h2>
        {intro ? <p className="section-heading__intro">{intro}</p> : null}
      </div>
    </div>
  );
}
