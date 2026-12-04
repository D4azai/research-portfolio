import { AcademicRecord } from "@/components/academic-record";
import { DocumentStatus } from "@/components/document-status";
import { SectionHeading } from "@/components/section-heading";
import { cvContent } from "@/content/cv";
import { siteConfig } from "@/config/site";

export default function CvPage() {
  return (
    <div className="cv-shell">
      <header className="cv-intro">
        <p className="cv-intro__eyebrow">{cvContent.introduction.eyebrow}</p>
        <h1>{cvContent.introduction.title}</h1>
        <p>{cvContent.introduction.text}</p>
        {siteConfig.documents.cvPdf ? (
          <a className="cv-download" href={siteConfig.documents.cvPdf} download>
            Download PDF ↗
          </a>
        ) : (
          <span className="cv-download cv-download--pending">
            PDF will be added after review
          </span>
        )}
      </header>

      <section className="cv-section" aria-labelledby="education-title">
        <SectionHeading index="01 / Education" title="Education" />
        <div id="education-title" className="academic-record-list">
          {cvContent.education.map((record) => (
            <AcademicRecord
              key={`${record.period}-${record.title}`}
              {...record}
            />
          ))}
        </div>
      </section>

      <section
        className="cv-section"
        aria-labelledby="research-experience-title"
      >
        <SectionHeading index="02 / Research" title="Research experience" />
        <div id="research-experience-title" className="academic-record-list">
          {cvContent.researchExperience.map((record) => (
            <AcademicRecord
              key={`${record.period}-${record.title}`}
              {...record}
            />
          ))}
        </div>
      </section>

      <section
        className="cv-section"
        aria-labelledby="technical-experience-title"
      >
        <SectionHeading index="03 / Practice" title="Technical experience" />
        <div id="technical-experience-title" className="academic-record-list">
          {cvContent.technicalExperience.map((record) => (
            <AcademicRecord
              key={`${record.period}-${record.title}`}
              {...record}
            />
          ))}
        </div>
      </section>

      <section className="cv-section" aria-labelledby="selected-projects-title">
        <SectionHeading
          index="04 / Projects"
          title="Selected research projects"
        />
        <div id="selected-projects-title" className="cv-project-list">
          {cvContent.selectedProjects.map((project) => (
            <div className="cv-project" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section" aria-labelledby="skills-title">
        <SectionHeading index="05 / Skills" title="Technical skills" />
        <dl id="skills-title" className="cv-skills">
          {cvContent.skills.map((skill) => (
            <div key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.values}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        className="cv-section cv-two-column"
        aria-labelledby="teaching-title"
      >
        <SectionHeading index="06 / Teaching" title="Teaching" />
        <p id="teaching-title">{cvContent.teaching}</p>
      </section>

      <section className="cv-section" aria-labelledby="languages-title">
        <SectionHeading index="07 / Languages" title="Languages" />
        <dl id="languages-title" className="cv-languages">
          {cvContent.languages.map((language) => (
            <div key={language.language}>
              <dt>{language.language}</dt>
              <dd>{language.level}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv-section" aria-labelledby="documents-title">
        <SectionHeading index="08 / Documents" title="Document status" />
        <div id="documents-title">
          <DocumentStatus
            title="Academic CV PDF"
            description="The site does not contain a downloadable PDF yet. Add a reviewed document under public/documents and set its path in src/config/site.ts when ready."
            status="Not published"
          />
        </div>
      </section>
    </div>
  );
}
