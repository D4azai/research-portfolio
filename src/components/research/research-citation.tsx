type ResearchCitationProps = {
  label: string;
  href: string;
};

export function ResearchCitation({ label, href }: ResearchCitationProps) {
  return (
    <a
      className="research-citation"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {label}
    </a>
  );
}
