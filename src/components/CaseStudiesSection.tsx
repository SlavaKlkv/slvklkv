import { useEffect, useRef, useState } from "react";
import { siTelegram } from "simple-icons";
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

const CATEGORY_GLYPHS: Record<Exclude<CaseCategory, "telegram">, string> = {
  backend: "⚙", frontend: "▦", ai: "✦", web: "◎", desktop: "▣", automation: "↻",
};

function CategoryIcon({ category }: { category: CaseCategory }) {
  return category === "telegram" ? (
    <svg className="case-category-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={siTelegram.path} />
    </svg>
  ) : <span className="case-category-icon" aria-hidden="true">{CATEGORY_GLYPHS[category]}</span>;
}

function CaseDetails({ item, locale, ui, onClose }: {
  item: CaseStudyItem;
  locale: Locale;
  ui: UiStrings["cases"];
  onClose: () => void;
}) {
  return (
    <article className="case-detail" aria-label={item.name}>
      <div className="case-detail-header">
        <div>
          <h3 className="case-detail-title">{item.name}</h3>
          <p className="case-tagline">{item.tagline}</p>
        </div>
        <div className="project-links">
          {item.liveUrl ? (
            <a className="project-link" href={item.liveUrl} target="_blank" rel="noopener noreferrer">
              {item.liveLabel ?? ui.liveLink}
            </a>
          ) : null}
          <a className="project-link" href={item.repoUrl} target="_blank" rel="noopener noreferrer">{ui.codeLink}</a>
          <button type="button" className="project-link case-detail-close" onClick={onClose} aria-label={ui.hideDetails}>×</button>
        </div>
      </div>
      <div className="case-card-grid">
        <div className="case-card-preview"><CasePreview caseId={item.id} locale={locale} /></div>
        <dl className="case-breakdown">
          <div className="case-row"><dt>{ui.problemLabel}</dt><dd>{item.problem}</dd></div>
          <div className="case-row"><dt>{ui.solutionLabel}</dt><dd>{item.solution}</dd></div>
          <div className="case-row"><dt>{ui.outcomeLabel}</dt><dd>{item.outcome}</dd></div>
        </dl>
      </div>
      <div className="case-card-stack">{item.stack.map((tech) => <TechBadge key={tech} tech={tech} compact />)}</div>
    </article>
  );
}

export function CaseStudiesSection({ cases, githubReposUrl, locale, ui }: CaseStudiesSectionProps) {
  const [category, setCategory] = useState<CaseCategory | "all">("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const visibleCases = cases.filter((item) => category === "all" || item.categories.includes(category));

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && activeId) {
        event.preventDefault();
        setActiveId(null);
        triggerRefs.current.get(activeId)?.focus();
      } else if (event.key === "Enter" && hoveredId && !activeId &&
        (event.target === document.body || event.target === document.documentElement)) {
        event.preventDefault();
        setActiveId(hoveredId);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, hoveredId]);

  function closeDetails(id: string) {
    setActiveId(null);
    triggerRefs.current.get(id)?.focus();
  }

  function selectCategory(next: CaseCategory | "all") {
    setCategory(next);
    setActiveId(null);
    setHoveredId(null);
  }

  return (
    <section id="cases" className="section cases-section" aria-labelledby="cases-heading">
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
            <button key={tag} type="button" className="case-filter" data-category={tag} aria-pressed={category === tag} onClick={() => selectCategory(tag)}>
              {tag === "all" ? null : <CategoryIcon category={tag} />}{ui.categories[tag]}
            </button>
          ))}
        </div>

        <div className="cases-deck">
          {visibleCases.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div key={item.id} className={`case-card-slot${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}>
                <article className="case-card">
                  <h3 className="case-title">{item.name}</h3>
                  <p className="case-tagline">{item.tagline}</p>
                  <div className="case-card-footer">
                    <div className="case-category-list" aria-label={locale === "ru" ? "Категории проекта" : "Project categories"}>
                      {item.categories.map((tag) => (
                        <span className="case-category" data-category={tag} key={tag} role="img" aria-label={ui.categories[tag]} title={ui.categories[tag]}>
                          <CategoryIcon category={tag} />
                        </span>
                      ))}
                    </div>
                    <button type="button" className="case-open" aria-expanded={isActive}
                      ref={(node) => { if (node) triggerRefs.current.set(item.id, node); else triggerRefs.current.delete(item.id); }}
                      onClick={() => setActiveId(item.id)}>{ui.showDetails}<span aria-hidden="true">↗</span></button>
                  </div>
                </article>
                {isActive ? <CaseDetails item={item} locale={locale} ui={ui} onClose={() => closeDetails(item.id)} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
