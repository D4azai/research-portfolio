import { ExperienceLogo } from "@/components/experience-logo";

type AcademicRecordProps = {
  period: string;
  title: string;
  institution: string;
  detail: string;
  logo?: string;
};

export function AcademicRecord({
  period,
  title,
  institution,
  detail,
  logo,
}: AcademicRecordProps) {
  return (
    <article className="academic-record">
      <p className="academic-record__period">{period}</p>
      <div>
        <div className="experience-record__heading">
          <ExperienceLogo src={logo} />
          <div>
            <h3>{title}</h3>
            <p className="academic-record__institution">{institution}</p>
          </div>
        </div>
        <p className="academic-record__detail">{detail}</p>
      </div>
    </article>
  );
}
