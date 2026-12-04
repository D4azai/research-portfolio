import { Children } from "react";

type ResearchCodeProps = {
  language: string;
  children: React.ReactNode;
};

export function ResearchCode({ language, children }: ResearchCodeProps) {
  const code = Children.toArray(children)
    .map((child) => (typeof child === "string" ? child : ""))
    .join("");

  return (
    <figure className="research-code">
      <figcaption>{language}</figcaption>
      <pre>
        <code>{code.trim()}</code>
      </pre>
    </figure>
  );
}
