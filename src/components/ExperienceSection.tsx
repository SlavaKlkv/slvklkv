import { useState } from "react";
import type { ExperienceItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  ui: UiStrings["experience"];
  locale: Locale;
}

const INITIAL_VISIBLE_HIGHLIGHTS = 2;

export function ExperienceSection({
  experience,
  ui,
  locale,
}: ExperienceSectionProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  function toggleExpand(id: string) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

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

        <div className="timeline">
          {experience.map((item, idx) => {
            const isExpanded = Boolean(expanded[item.id]);
            const visibleBullets = isExpanded
              ? item.highlights
              : item.highlights.slice(0, INITIAL_VISIBLE_HIGHLIGHTS);
            const hiddenCount =
              item.highlights.length - INITIAL_VISIBLE_HIGHLIGHTS;

            return (
              <article key={item.id} className="timeline-item">
                <div className="timeline-rail" aria-hidden="true">
                  <span className="timeline-node">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="timeline-body">
                  <div className="exp-top">
                    <h3 className="exp-title">{item.title}</h3>
                    <span className="exp-period">{item.period}</span>
                  </div>

                  <p className="exp-summary">{item.summary}</p>
                  {item.team ? <p className="exp-team">{item.team}</p> : null}

                  <ol className="exp-grid">
                    {visibleBullets.map((bullet, bIdx) => (
                      <li key={bullet} className="exp-fact">
                        <span className="exp-fact-num" aria-hidden="true">
                          {String(bIdx + 1).padStart(2, "0")}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ol>

                  {hiddenCount > 0 ? (
                    <button
                      type="button"
                      className="exp-toggle"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(item.id)}
                    >
                      {isExpanded
                        ? locale === "en"
                          ? "Show less"
                          : "Свернуть детали"
                        : locale === "en"
                          ? `Show ${hiddenCount} more highlights`
                          : `Показать ещё ${hiddenCount} пункта`}
                    </button>
                  ) : null}

                  <div className="chips chips--inline">
                    {item.stack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
