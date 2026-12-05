import { AcademicLinks } from "@/components/academic-links";
import { AcademicTimeline } from "@/components/academic-timeline";
import { ExperienceLogo } from "@/components/experience-logo";
import { PortraitPlaceholder } from "@/components/portrait-placeholder";
import { ProjectPreview } from "@/components/project-preview";
import { SectionHeading } from "@/components/section-heading";
import { aboutContent } from "@/content/about";
import { cvContent } from "@/content/cv";
import { projects } from "@/content/projects";
import { researchContent } from "@/content/research";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div className="home-shell">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <div className="hero__meta">
            <p className="hero__eyebrow">Personal portfolio</p>
            <AcademicLinks />
          </div>
          <h1 id="hero-title" className="hero__title">
            Aymane
            <br />
            <em>Chellak</em>
          </h1>
          <p className="hero__bio">{aboutContent.introduction.paragraphs[0]}</p>
          <p className="hero__currently">
            <span>Currently</span> {aboutContent.introduction.currently}
          </p>
        </div>
        <div className="hero__side">
          <PortraitPlaceholder />
          <p className="hero__position">
            Researcher in training
            <br />
            Data Science · Computer Science
          </p>
        </div>
      </section>

      <section className="home-section" aria-labelledby="interests-title">
        <SectionHeading
          index="01 / Focus"
          title="Research interests"
          intro={researchContent.introduction.paragraphs[0]}
        />
        <div
          id="interests-title"
          className="research-direction-grid home-research-grid"
        >
          {researchContent.directions.map((direction) => (
            <article className="research-direction" key={direction.number}>
              <p className="research-direction__number">{direction.number}</p>
              <h3 className="research-direction__title">{direction.title}</h3>
              <p className="research-direction__description">
                {direction.description}
              </p>
              <ul
                className="research-direction__keywords"
                aria-label={`${direction.title} topics`}
              >
                {direction.keywords.map((keyword) => (
                  <li key={keyword}>{keyword}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="projects-title">
        <SectionHeading
          index="02 / Work"
          title="Selected research projects"
          intro="I publish project companions only when the questions, methods, and evidence can be described clearly."
        />
        <div id="projects-title" className="project-list">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <ProjectPreview
                key={project.slug}
                number={String(index + 1).padStart(2, "0")}
                title={project.title}
                status={project.statusLabel}
                description={project.summary}
                href={`/projects/${project.slug}`}
                topics={project.topics}
                repository={project.repository}
              />
            ))}
        </div>
        <p className="home-section__link">
          <a href="/research#projects">See the research archive →</a>
        </p>
      </section>

      <section className="home-section" aria-labelledby="experience-title">
        <SectionHeading
          index="03 / Journey"
          title="Academic and professional journey"
          intro="The education, internships, and independent engineering work that have shaped my current direction."
        />
        <div id="experience-title" className="home-journey">
          <AcademicTimeline entries={aboutContent.academicJourney} />
          <div className="home-professional-record">
            <p className="section-heading__index">Professional experience</p>
            <div className="academic-record-list">
              {cvContent.technicalExperience.map((record) => (
                <article
                  className="academic-record"
                  key={`${record.period}-${record.title}`}
                >
                  <p className="academic-record__period">{record.period}</p>
                  <div>
                    <div className="experience-record__heading">
                      <ExperienceLogo src={record.logo} />
                      <div>
                        <h3>{record.title}</h3>
                        <p className="academic-record__institution">
                          {record.institution}
                        </p>
                      </div>
                    </div>
                    <p className="academic-record__detail">{record.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-section beyond" aria-labelledby="beyond-title">
        <SectionHeading
          index="04 / Beyond"
          title="Beyond academia"
          intro="Teaching, music, and independent engineering are part of how I learn, communicate, and work."
        />
        <div id="beyond-title" className="home-beyond-links">
          {aboutContent.beyondAcademia.map((entry) => (
            <p key={entry.label}>
              <strong>{entry.title}</strong>
              <span>{entry.text}</span>
            </p>
          ))}
        </div>
        <p className="home-section__link">
          <a href="/beyond-academia">Read beyond academia →</a>
        </p>
      </section>

      <section
        className="home-section home-contact"
        aria-labelledby="contact-title"
      >
        <SectionHeading
          index="05 / Contact"
          title="Contact"
          intro="For research conversations, collaboration, or future doctoral opportunities, email is the most direct way to reach me."
        />
        <div id="contact-title">
          <p className="home-contact__invitation">
            {siteConfig.contact.invitation}
          </p>
          <a
            className="home-contact__email"
            href={`mailto:${siteConfig.contact.email}`}
          >
            {siteConfig.contact.email}
          </a>
        </div>
      </section>
    </div>
  );
}
