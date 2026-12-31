import { useEffect, useRef, useState } from "react";
import type { CaseCategory, CaseStudyItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";
import { CasePreview } from "./CasePreviews";
import { TechBadge } from "./TechBadge";

interface CaseStudiesSectionProps {
  cases: CaseStudyItem[];
  githubReposUrl: string;
  locale: Locale;
  ui: UiStrings["cases"];
}

const CATEGORIES: readonly (CaseCategory | "all")[] = [
  "all", "backend", "frontend", "ai", "web", "desktop", "telegram", "automation",
];

export function CaseStudiesSection({ cases, githubReposUrl, locale, ui }: CaseStudiesSectionProps) {
  const [category, setCategory] = useState<CaseCategory | "all">("all");
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const detailRef = useRef<HTMLElement>(null);
  const visibleCases = cases.filter((item) => category === "all" || item.categories.includes(category));
  const activeCase = visibleCases.find((item) => item.id === (pinnedId ?? hoveredId));

  useEffect(() => {
    if (!pinnedId) return;
    const frame = requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pinnedId]);

  function selectCategory(next: CaseCategory | "all") {
    setCategory(next);
    setPinnedId(null);
    setHoveredId(null);
  }

  return (
    <section id="cases" className="section cases-section" aria-labelledby="cases-heading" onMouseLeave={() => setHoveredId(null)}>
      <div className="container">
        <div className="section-header cases-header" data-reveal="up">
          <div>
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="cases-heading" className="section-title">{ui.title}</h2>
          </div>
          <a className="cases-more-link" href={githubReposUrl} target="_blank" rel="noopener noreferrer">
            {ui.moreReposCta}<span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="case-filters" role="group" aria-label={ui.filterAria}>
          {CATEGORIES.map((tag) => (
            <button key={tag} type="button" className="case-filter" aria-pressed={category === tag} onClick={() => selectCategory(tag)}>
              {ui.categories[tag]}
            </button>
          ))}
        </div>

        <div className="cases-deck">
          {visibleCases.map((item) => {
            const isActive = activeCase?.id === item.id;
            const isPinned = pinnedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`case-card${isActive ? " is-active" : ""}`}
                aria-expanded={isActive}
                aria-controls="case-detail"
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onClick={() => setPinnedId((previous) => previous === item.id ? null : item.id)}
              >
                <div className="case-card-heading">
                  <h3 className="case-title">{item.name}</h3>
                </div>
                <p className="case-tagline">{item.tagline}</p>
                <div className="case-category-list">
                  {item.categories.map((tag) => <span className="case-category" key={tag}>{ui.categories[tag]}</span>)}
                </div>
                <span className="case-card-action">{isPinned ? ui.hideDetails : ui.showDetails}<span aria-hidden="true">↗</span></span>
              </button>
            );
          })}
        </div>

        {activeCase ? (
          <article id="case-detail" ref={detailRef} className="case-detail" aria-live="polite">
            <div className="case-detail-header">
              <div>
                <h3 className="case-detail-title">{activeCase.name}</h3>
                <p className="case-tagline">{activeCase.tagline}</p>
              </div>
              <div className="project-links">
                {activeCase.liveUrl ? <a className="project-link" href={activeCase.liveUrl} target="_blank" rel="noopener noreferrer">{activeCase.liveLabel ?? ui.liveLink}</a> : null}
                <a className="project-link" href={activeCase.repoUrl} target="_blank" rel="noopener noreferrer">{ui.codeLink}</a>
                <button type="button" className="project-link case-detail-close" onClick={() => { setPinnedId(null); setHoveredId(null); }}>{ui.hideDetails}</button>
              </div>
            </div>
            <div className="case-card-grid">
              <div className="case-card-preview"><CasePreview caseId={activeCase.id} locale={locale} /></div>
              <dl className="case-breakdown">
                <div className="case-row"><dt>{ui.problemLabel}</dt><dd>{activeCase.problem}</dd></div>
                <div className="case-row"><dt>{ui.solutionLabel}</dt><dd>{activeCase.solution}</dd></div>
                <div className="case-row"><dt>{ui.outcomeLabel}</dt><dd>{activeCase.outcome}</dd></div>
              </dl>
            </div>
            <div className="case-card-stack">{activeCase.stack.map((tech) => <TechBadge key={tech} tech={tech} compact />)}</div>
          </article>
        ) : null}
      </div>
    </section>
  );
}
