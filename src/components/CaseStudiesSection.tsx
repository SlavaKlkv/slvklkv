import { type CSSProperties, useState } from "react";
import type { CaseStudyItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";
import { CasePreview } from "./CasePreviews";
import { TechBadge } from "./TechBadge";

interface CaseStudiesSectionProps {
  cases: CaseStudyItem[];
  githubReposUrl: string;
  locale: Locale;
  ui: UiStrings["cases"];
}

/**
 * Хаотичные параметры раскладки для 5 уменьшенных карточек в покое:
 * лёгкий наклон и вертикальное смещение, которые плавно выравниваются
 * при наведении или фиксации по клику.
 */
const DECK_TRANSFORMS: ReadonlyArray<{ tilt: string; offsetY: string }> = [
  { tilt: "-2.2deg", offsetY: "0.4rem" },
  { tilt: "1.8deg", offsetY: "-0.35rem" },
  { tilt: "-1.4deg", offsetY: "0.65rem" },
  { tilt: "2.1deg", offsetY: "-0.2rem" },
  { tilt: "-1.8deg", offsetY: "0.45rem" },
];

/**
 * Секция кейсов: все 5 карточек расположены сразу в уменьшенных версиях
 * с лёгкой хаотичной раскладкой. При наведении карточка плавно разворачивается,
 * при клике фиксируется в раскрытом состоянии для живого взаимодействия с интерфейсом.
 */
export function CaseStudiesSection({
  cases,
  githubReposUrl,
  locale,
  ui,
}: CaseStudiesSectionProps) {
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  function handleCardClick(id: string) {
    setPinnedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="cases"
      className="section cases-section"
      aria-labelledby="cases-heading"
    >
      <div className="container">
        <div className="section-header cases-header" data-reveal="up">
          <div>
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="cases-heading" className="section-title">
              {ui.title}
            </h2>
          </div>

          <a
            className="cases-more-link"
            href={githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.moreReposCta}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="cases-deck">
          {cases.map((item, idx) => {
            const isPinned = pinnedId === item.id;
            const isExpanded = isPinned || hoveredId === item.id;
            const transform = DECK_TRANSFORMS[idx % DECK_TRANSFORMS.length];
            const actionLabel = item.liveLabel ?? ui.liveLink;

            return (
              <div
                key={item.id}
                className="case-card-slot"
                data-reveal="scale"
                style={{ "--reveal-delay": `${idx * 80}ms` } as CSSProperties}
              >
                <article
                  className={`case-card case-card--${item.id} ${
                    isExpanded ? "is-expanded" : ""
                  } ${isPinned ? "is-pinned" : ""}`}
                  style={
                    {
                      "--card-tilt": transform.tilt,
                      "--card-offset-y": transform.offsetY,
                    } as CSSProperties
                  }
                  aria-expanded={isExpanded}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() =>
                    setHoveredId((prev) => (prev === item.id ? null : prev))
                  }
                  onClick={() => handleCardClick(item.id)}
                >
                <div className="case-card-top">
                  <div className="case-card-heading">
                    <span className="case-counter" aria-hidden="true">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="case-title">{item.name}</h3>
                      <p className="case-tagline">{item.tagline}</p>
                    </div>
                  </div>

                  <div
                    className="project-links"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {item.liveUrl ? (
                      <a
                        className="project-link"
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${actionLabel} ${item.name}`}
                      >
                        {actionLabel}
                      </a>
                    ) : null}
                    <a
                      className="project-link"
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${ui.codeAriaPrefix} ${item.name} ${ui.codeAriaSuffix}`}
                    >
                      {ui.codeLink}
                    </a>
                  </div>
                </div>

                <div className="case-card-grid">
                  <div className="case-card-preview">
                    <CasePreview caseId={item.id} locale={locale} />
                  </div>

                  <div className="case-card-details">
                    <dl className="case-breakdown">
                      <div className="case-row">
                        <dt>{ui.problemLabel}</dt>
                        <dd>{item.problem}</dd>
                      </div>
                      <div className="case-row">
                        <dt>{ui.solutionLabel}</dt>
                        <dd>{item.solution}</dd>
                      </div>
                      <div className="case-row">
                        <dt>{ui.outcomeLabel}</dt>
                        <dd>{item.outcome}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="case-card-stack">
                  {item.stack.map((tech) => (
                    <TechBadge key={tech} tech={tech} compact />
                  ))}
                </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
