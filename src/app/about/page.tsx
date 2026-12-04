import { AboutPhoto } from "@/components/about-photo";
import { SectionHeading } from "@/components/section-heading";
import { aboutContent } from "@/content/about";

export default function AboutPage() {
  const {
    introduction,
    photograph,
    academicJourney,
    researchInterests,
    beyondAcademia,
    languages,
  } = aboutContent;

  return (
    <div className="about-shell">
      <section className="about-intro" aria-labelledby="about-title">
        <div className="about-intro__copy">
          <p className="hero__eyebrow">{introduction.eyebrow}</p>
          <h1 id="about-title" className="about-intro__title">
            {introduction.title}
          </h1>
          <div className="about-intro__text">
            {introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <AboutPhoto {...photograph} />
      </section>

      <section className="home-section" aria-labelledby="journey-title">
        <SectionHeading
          index="02 / Education"
          title="Academic journey"
          intro="The formal and practical education behind my current direction."
        />
        <div id="journey-title" className="about-timeline">
          {academicJourney.map((entry) => (
            <article key={entry.title} className="about-timeline__item">
              <p className="about-timeline__period">{entry.period}</p>
              <div>
                <h2 className="about-timeline__title">{entry.title}</h2>
                <p className="about-timeline__institution">
                  {entry.institution}
                </p>
                <p className="about-timeline__description">
                  {entry.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="about-interests-title">
        <SectionHeading
          index="03 / Questions"
          title="Research interests"
          intro="I am drawn to problems where learning systems meet structure, variation, and the demands of real scientific work."
        />
        <ul id="about-interests-title" className="about-interest-list">
          {researchInterests.map((interest, index) => (
            <li key={interest}>
              <span>0{index + 1}</span>
              {interest}
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="beyond-academia-title">
        <SectionHeading
          index="04 / Beyond"
          title="Outside academia"
          intro="The work is only one part of a life. Teaching, music, and independent engineering give me different ways to think and communicate."
        />
        <div id="beyond-academia-title" className="about-beyond-grid">
          {beyondAcademia.map((entry) => (
            <article key={entry.label} className="about-beyond-card">
              <p className="about-beyond-card__label">{entry.label}</p>
              <h2 className="about-beyond-card__title">{entry.title}</h2>
              <p className="about-beyond-card__text">{entry.text}</p>
              {entry.link ? (
                <a
                  href={entry.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="about-beyond-card__link"
                >
                  {entry.link.label} ↗
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section
        className="home-section about-languages"
        aria-labelledby="languages-title"
      >
        <SectionHeading index="05 / Languages" title="Languages" />
        <div id="languages-title" className="language-list">
          {languages.map((entry) => (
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
