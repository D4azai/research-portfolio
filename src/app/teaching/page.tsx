import { SectionHeading } from "@/components/section-heading";
import { TeachingActivity } from "@/components/teaching-activity";
import { teachingContent } from "@/content/teaching";

export default function TeachingPage() {
  return (
    <div className="teaching-shell">
      <header className="teaching-intro">
        <p className="teaching-intro__eyebrow">
          {teachingContent.introduction.eyebrow}
        </p>
        <h1>{teachingContent.introduction.title}</h1>
        <div className="teaching-intro__text">
          {teachingContent.introduction.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </header>

      <section className="teaching-section" aria-labelledby="activities-title">
        <SectionHeading
          index="02 / Activities"
          title="Two ways of teaching"
          intro="Mathematics and music give me different ways to practise clarity, sequence, listening, and patience."
        />
        <div id="activities-title" className="teaching-activity-list">
          {teachingContent.activities.map((activity) => (
            <TeachingActivity key={activity.title} activity={activity} />
          ))}
        </div>
      </section>

      <section
        className="teaching-section teaching-approach"
        aria-labelledby="approach-title"
      >
        <SectionHeading
          index="03 / Approach"
          title={teachingContent.approach.title}
        />
        <p id="approach-title">{teachingContent.approach.text}</p>
      </section>

      <section
        className="teaching-section teaching-materials"
        aria-labelledby="materials-title"
      >
        <SectionHeading
          index="04 / Materials"
          title={teachingContent.materials.title}
          intro="A future home for educational material that can be shared openly and maintained carefully."
        />
        <div id="materials-title" className="teaching-materials__note">
          <p>{teachingContent.materials.status}</p>
          <span>{teachingContent.materials.text}</span>
        </div>
      </section>
    </div>
  );
}
