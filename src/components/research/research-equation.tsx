import katex from "katex";

type ResearchEquationProps = {
  expression: string;
  label?: string;
};

export function ResearchEquation({ expression, label }: ResearchEquationProps) {
  const html = katex.renderToString(expression, {
    displayMode: true,
    throwOnError: false,
    output: "html",
  });

  return (
    <figure className="research-equation">
      <div
        dangerouslySetInnerHTML={{ __html: html }}
        aria-label={label ?? "Mathematical equation"}
      />
      {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}
