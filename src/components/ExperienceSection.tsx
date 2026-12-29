import type { ExperienceItem, UiStrings } from "../data/portfolio";

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  ui: UiStrings["experience"];
}

export function ExperienceSection({ experience, ui }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="experience-heading" className="section-title">
              {ui.title}
            </h2>
          </div>
        </div>

        <div className="exp-list">
          {experience.map((item) => (
            <article key={item.id} className="card">
              <div className="exp-top">
                <h3 className="exp-title">{item.title}</h3>
                <span className="exp-period">{item.period}</span>
              </div>
              <p className="exp-summary">{item.summary}</p>
              {item.team ? <p className="exp-team">{item.team}</p> : null}

              <ul className="exp-highlights">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="chips">
                {item.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
