type ResearchDiagramProps = {
  title: string;
  steps: string[];
};

export function ResearchDiagram({ title, steps }: ResearchDiagramProps) {
  return (
    <figure className="research-diagram">
      <figcaption>{title}</figcaption>
      <div className="research-diagram__flow" aria-label={title}>
        {steps.map((step, index) => (
          <div className="research-diagram__step" key={step}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{step}</strong>
            {index < steps.length - 1 ? <b aria-hidden="true">→</b> : null}
          </div>
        ))}
      </div>
    </figure>
  );
}
