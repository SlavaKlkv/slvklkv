import { useEffect, useRef, useState } from "react";
import type { CaseStudyItem, UiStrings } from "../data/portfolio";

interface CaseStudiesSectionProps {
  cases: CaseStudyItem[];
  githubUrl: string;
  ui: UiStrings["cases"];
}

/**
 * Секция мини-кейсов с эффектом sticky-скроллинга:
 * при прокрутке контейнер фиксируется на экране, а активный кейс и визуальная
 * сцена плавно сменяют друг друга (01 → 02 → 03).
 */
export function CaseStudiesSection({
  cases,
  githubUrl,
  ui,
}: CaseStudiesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollFraction, setScrollFraction] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const el = sectionRef.current;
      if (!el || cases.length <= 1) return;

      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      const progress = scrolled / scrollable;
      setScrollFraction(progress);

      const nextIndex = Math.min(
        cases.length - 1,
        Math.floor(progress * cases.length)
      );
      setActiveIndex(nextIndex);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [cases.length]);

  function handleSelectCase(index: number) {
    setActiveIndex(index);
    const el = sectionRef.current;
    if (!el || cases.length <= 1) return;

    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (index + 0.15) / cases.length;
    const targetY = sectionTop + Math.min(targetProgress, 0.99) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  const activeCase = cases[activeIndex] ?? cases[0];

  return (
    <section
      id="cases"
      ref={sectionRef}
      className="section cases-scroll-track"
      aria-labelledby="cases-heading"
    >
      <div className="cases-sticky-stage">
        <div className="container">
          <div className="section-header cases-header" data-reveal="up">
            <div>
              <p className="section-kicker">{ui.kicker}</p>
              <h2 id="cases-heading" className="section-title">
                {ui.title}
              </h2>
            </div>

            <div className="cases-stepper" role="tablist" aria-label={ui.title}>
              {cases.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`cases-step-btn ${idx === activeIndex ? "is-active" : ""}`}
                  onClick={() => handleSelectCase(idx)}
                >
                  <span className="cases-step-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="cases-step-name">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="cases-progress-rail"
            data-reveal="line"
            aria-hidden="true"
          >
            <div
              className="cases-progress-fill"
              style={{
                transform: `scaleX(${Math.max(
                  (activeIndex + 1) / cases.length,
                  scrollFraction
                )})`,
              }}
            />
          </div>

          <div data-reveal="scale">
            {activeCase ? (
            <article
              key={activeCase.id}
              className="case-showcase"
              role="tabpanel"
              aria-label={activeCase.name}
            >
              <div className="case-visual">
                <div
                  className={`project-scene case-scene project-scene--${activeCase.id}`}
                  aria-hidden="true"
                >
                  <div className="scene-window">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="scene-lines">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="scene-orb" />
                </div>

                <div className="case-visual-meta">
                  <span className="case-counter">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(cases.length).padStart(2, "0")}
                  </span>
                  <div className="project-links">
                    <a
                      className="project-link"
                      href={activeCase.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${ui.liveAriaPrefix} ${activeCase.name}`}
                    >
                      {ui.liveLink}
                    </a>
                    <a
                      className="project-link"
                      href={activeCase.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${ui.codeAriaPrefix} ${activeCase.name} ${ui.codeAriaSuffix}`}
                    >
                      {ui.codeLink}
                    </a>
                  </div>
                </div>
              </div>

              <div className="case-body">
                <div className="case-head">
                  <h3 className="case-title">{activeCase.name}</h3>
                  <p className="case-tagline">{activeCase.tagline}</p>
                </div>

                <dl className="case-breakdown">
                  <div className="case-row">
                    <dt>{ui.problemLabel}</dt>
                    <dd>{activeCase.problem}</dd>
                  </div>
                  <div className="case-row">
                    <dt>{ui.solutionLabel}</dt>
                    <dd>{activeCase.solution}</dd>
                  </div>
                  <div className="case-row">
                    <dt>{ui.outcomeLabel}</dt>
                    <dd>{activeCase.outcome}</dd>
                  </div>
                </dl>

                <div className="chips">
                  {activeCase.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
            ) : null}
          </div>

          <div className="cases-footer" data-reveal="fade">
            <a
              className="cases-more-link"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {ui.moreReposCta}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
