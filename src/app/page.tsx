import { AcademicLinks } from "@/components/academic-links";
import { PortraitPlaceholder } from "@/components/portrait-placeholder";
import { ProjectPreview } from "@/components/project-preview";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/content/projects";

const interests = [
  "Machine Learning & Multimodal AI",
  "Scientific Machine Learning",
  "Robust & Efficient Learning",
];

export default function HomePage() {
  return (
    <div className="home-shell">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="hero__eyebrow">Academic & research portfolio / 2026</p>
          <h1 id="hero-title" className="hero__title">
            Aymane
            <br />
            <em>Chellak</em>
          </h1>
          <p className="hero__bio">
            Final-year engineering student in Data Science and Computer Science,
            preparing for doctoral research in Artificial Intelligence.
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

      <AcademicLinks />

      <section className="home-section" aria-labelledby="interests-title">
        <SectionHeading
          index="01 / Focus"
          title="Research interests"
          intro="Questions at the intersection of learning systems, scientific knowledge, and dependable computation."
        />
        <div id="interests-title" className="interest-grid">
          {interests.map((interest, index) => (
            <div key={interest} className="interest">
              <span className="interest__number">0{index + 1}</span>
              <h3 className="interest__title">{interest}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="projects-title">
        <SectionHeading
          index="02 / Work"
          title="Selected projects"
          intro="Research companions built from public source materials, with methods, artifacts, and outcomes documented carefully."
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
              />
            ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="experience-title">
        <SectionHeading
          index="03 / Formation"
          title="Academic experience"
          intro="A concise record of the formation behind this research portfolio."
        />
        <div id="experience-title" className="experience-grid">
          <p className="experience__period">Current</p>
          <div>
            <h3 className="experience__title">
              Engineering studies in Data Science & Computer Science
            </h3>
            <p className="experience__text">
              Final-year engineering student. Further institutional details will
              be added only when confirmed and ready to publish.
            </p>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="updates-title">
        <SectionHeading
          index="04 / Notes"
          title="Recent updates"
          intro="Research notes and public milestones will appear here when there is substantive, verifiable content to share."
        />
        <p id="updates-title" className="empty-note">
          No public updates yet.
        </p>
      </section>

      <section className="home-section beyond" aria-labelledby="beyond-title">
        <p className="section-heading__index">05 / Beyond</p>
        <p id="beyond-title" className="beyond__text">
          A small space for the ideas, books, tools, and practices that shape
          the work outside formal research.
        </p>
      </section>
    </div>
  );
}
