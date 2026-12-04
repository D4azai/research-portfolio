type InstitutionAffiliationProps = {
  institution: string;
  affiliation: string;
};

export function InstitutionAffiliation({
  institution,
  affiliation,
}: InstitutionAffiliationProps) {
  return (
    <div className="institution-affiliation">
      <p className="institution-affiliation__name">{institution}</p>
      <p className="institution-affiliation__detail">{affiliation}</p>
    </div>
  );
}
