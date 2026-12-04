import { SectionHeading } from "@/components/section-heading";
import { TeachingActivity } from "@/components/teaching-activity";
import { aboutContent } from "@/content/about";
import { teachingContent } from "@/content/teaching";

export default function BeyondAcademiaPage() {
  return (
    <div className="beyond-shell">
      <header className="beyond-intro">
        <p className="hero__eyebrow">Beyond academia / 01</p>
        <h1>A wider view of the work</h1>
        <div className="beyond-intro__text">
          {aboutContent.introduction.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </header>

      <section className="home-section" aria-labelledby="activities-title">
        <SectionHeading
          index="02 / Teaching"
          title="Teaching mathematics and music"
          intro={teachingContent.introduction.paragraphs[0]}
        />
        <div id="activities-title" className="teaching-activity-list">
          {teachingContent.activities.map((activity) => (
            <TeachingActivity key={activity.title} activity={activity} />
          ))}
        </div>
      </section>

      <section
        className="home-section"
        aria-labelledby="independent-work-title"
      >
        <SectionHeading
          index="03 / Independent work"
          title="Software and AI engineering"
          intro="I also work independently on software and AI systems, alongside my academic studies."
        />
        <div id="independent-work-title" className="beyond-work-grid">
          {aboutContent.beyondAcademia.slice(1).map((entry) => (
            <article key={entry.label} className="beyond-work-item">
              <p className="section-heading__index">{entry.label}</p>
              <h2>{entry.title}</h2>
              <p>{entry.text}</p>
              {entry.link ? (
                <a href={entry.link.href} target="_blank" rel="noreferrer">
                  {entry.link.label} →
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="languages-title">
        <SectionHeading index="04 / Languages" title="Languages" />
        <div id="languages-title" className="language-list">
          {aboutContent.languages.map((entry) => (
            <div key={entry.language} className="language-list__item">
              <span>{entry.language}</span>
              <span>{entry.level}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
