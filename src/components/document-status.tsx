type DocumentStatusProps = {
  title: string;
  description: string;
  status: string;
};

export function DocumentStatus({
  title,
  description,
  status,
}: DocumentStatusProps) {
  return (
    <div className="document-status">
      <p className="document-status__label">{status}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
