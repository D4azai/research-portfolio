type AcademicRecordProps = {
  period: string;
  title: string;
  institution: string;
  detail: string;
};

export function AcademicRecord({
  period,
  title,
  institution,
  detail,
}: AcademicRecordProps) {
  return (
    <article className="academic-record">
      <p className="academic-record__period">{period}</p>
      <div>
        <h3>{title}</h3>
        <p className="academic-record__institution">{institution}</p>
        <p className="academic-record__detail">{detail}</p>
      </div>
    </article>
  );
}
