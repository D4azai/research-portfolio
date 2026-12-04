import Link from "next/link";
import { InstitutionAffiliation } from "@/components/institution-affiliation";
import { ResearchDirection } from "@/components/research-direction";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/content/projects";
import { publications } from "@/content/publications";
import { reports } from "@/content/reports";
import { researchContent } from "@/content/research";

export default function ResearchPage() {
  const {
    introduction,
    directions,
    experience,
    independentProjects,
    doctoralInterests,
  } = researchContent;

  return (
    <div className="research-shell">
      <section className="research-intro" aria-labelledby="research-title">
        <p className="hero__eyebrow">{introduction.eyebrow}</p>
        <h1 id="research-title" className="research-intro__title">
          {introduction.title}
        </h1>
        <div className="research-intro__text">
          {introduction.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="directions-title">
        <SectionHeading
          index="02 / Directions"
          title="Research directions"
          intro="Three connected areas currently guide my reading, technical work, and preparation for research."
        />
        <div id="directions-title" className="research-direction-grid">
          {directions.map((direction) => (
            <ResearchDirection key={direction.number} {...direction} />
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="experience-title">
        <SectionHeading
          index="03 / Experience"
          title="Research experience"
          intro="A forthcoming collaboration in computational chemistry and artificial intelligence."
        />
        <article id="experience-title" className="research-experience">
          <div className="research-experience__meta">
            <p className="research-experience__status">{experience.status}</p>
            <p className="research-experience__period">{experience.period}</p>
          </div>
          <div className="research-experience__body">
            <h2 className="research-experience__title">
              {experience.position}
            </h2>
            <InstitutionAffiliation
              institution={experience.institution}
              affiliation={experience.affiliation}
            />
            <dl className="research-experience__details">
              <div>
                <dt>Research topic</dt>
                <dd>{experience.topic}</dd>
              </div>
              <div>
                <dt>Supervisor</dt>
                <dd>{experience.supervisor}</dd>
              </div>
            </dl>
            <p className="research-experience__note">{experience.note}</p>
          </div>
        </article>
      </section>

      <section className="home-section" aria-labelledby="projects-title">
        <SectionHeading
          index="04 / Work"
          title={independentProjects.title}
          intro={independentProjects.description}
        />
        <div id="projects" className="research-projects-note">
          <p>{independentProjects.status}</p>
          <Link href="/projects">View the project directory ↗</Link>
        </div>
      </section>

      <section
        className="home-section research-archive"
        id="archive"
        aria-labelledby="archive-title"
      >
        <SectionHeading
          index="05 / Archive"
          title="Reports and publications"
          intro="Research reports, notes, and future publications will be gathered under this research archive as verified material becomes ready to share."
        />
        <div id="archive-title" className="research-archive__grid">
          <article>
            <p className="section-heading__index">Reports and notes</p>
            <h2>
              {reports.length
                ? `${reports.length} published item${reports.length === 1 ? "" : "s"}`
                : "No published reports yet"}
            </h2>
            <p>
              Independent reports and research notes will be added when their
              supporting content and references are ready.
            </p>
            <Link href="/reports">Open reports archive →</Link>
          </article>
          <article>
            <p className="section-heading__index">Publications</p>
            <h2>
              {publications.length
                ? `${publications.length} verified record${publications.length === 1 ? "" : "s"}`
                : "Future publications"}
            </h2>
            <p>
              Peer-reviewed publications and preprints will appear here only
              with verified bibliographic information.
            </p>
            <Link href="/publications">Publication status →</Link>
          </article>
          <article>
            <p className="section-heading__index">Published projects</p>
            <h2>{projects.length} research companions</h2>
            <p>
              Each project page records its evidence, limitations, and
              reproducibility status.
            </p>
            <Link href="/projects">Browse projects →</Link>
          </article>
        </div>
      </section>

      <section
        className="home-section research-doctoral"
        aria-labelledby="doctoral-title"
      >
        <SectionHeading
          index="06 / Doctoral direction"
          title="A direction for doctoral research"
        />
        <p id="doctoral-title" className="research-doctoral__text">
          {doctoralInterests}
        </p>
      </section>
    </div>
  );
}
