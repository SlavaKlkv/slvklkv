import { useState } from "react";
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

function CaseDetails({
  item,
  locale,
  ui,
  pinned,
  onTogglePin,
  onClose,
}: {
  item: CaseStudyItem;
  locale: Locale;
  ui: UiStrings["cases"];
  pinned: boolean;
  onTogglePin: () => void;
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
          <button type="button" className="project-link case-detail-pin" aria-pressed={pinned} onClick={onTogglePin}>
            {pinned ? ui.unpinDetails : ui.pinDetails}
          </button>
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
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [dismissedId, setDismissedId] = useState<string | null>(null);
  const visibleCases = cases.filter((item) => category === "all" || item.categories.includes(category));
  const activeId = pinnedId ?? (hoveredId === dismissedId ? null : hoveredId);

  function closeDetails(id: string) {
    setPinnedId(null);
    setHoveredId(null);
    setDismissedId(id);
  }

  function selectCategory(next: CaseCategory | "all") {
    setCategory(next);
    setPinnedId(null);
    setHoveredId(null);
    setDismissedId(null);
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
              {ui.categories[tag]}
            </button>
          ))}
        </div>

        <div className="cases-deck">
          {visibleCases.map((item) => {
            const isActive = activeId === item.id;
            const isPinned = pinnedId === item.id;
            return (
              <div
                key={item.id}
                className={`case-card-slot${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => { setHoveredId(null); setDismissedId(null); }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setHoveredId(null);
                }}
              >
                <button
                  type="button"
                  className="case-card"
                  aria-expanded={isActive}
                  onFocus={() => setHoveredId(item.id)}
                  onClick={() => { setDismissedId(null); setPinnedId((previous) => previous === item.id ? null : item.id); }}
                >
                  <h3 className="case-title">{item.name}</h3>
                  <p className="case-tagline">{item.tagline}</p>
                  <div className="case-category-list">
                    {item.categories.map((tag) => <span className="case-category" data-category={tag} key={tag}>{ui.categories[tag]}</span>)}
                  </div>
                </button>
                {isActive ? (
                  <CaseDetails
                    item={item}
                    locale={locale}
                    ui={ui}
                    pinned={isPinned}
                    onTogglePin={() => setPinnedId((previous) => previous === item.id ? null : item.id)}
                    onClose={() => closeDetails(item.id)}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
