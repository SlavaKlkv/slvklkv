import { useCallback, useEffect, useRef, useState } from "react";
import { siTelegram } from "simple-icons";
import type { CaseCategory, CaseStudyItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";
import { CaseDetailModal } from "./CaseDetailModal";
import { CaseLightboxModal } from "./CaseLightboxModal";
import { CaseLogo } from "./CaseLogo";
import type { LightboxImage } from "./CasePreviews";

interface CaseStudiesSectionProps {
  cases: CaseStudyItem[];
  githubReposUrl: string;
  locale: Locale;
  ui: UiStrings["cases"];
}

const CATEGORIES: readonly (CaseCategory | "all")[] = [
  "all", "backend", "frontend", "ai", "web", "desktop", "telegram", "automation",
];

// Параметры плавного покачивания для каждой карточки (смещение px, угол deg, период s, фаза rad).
const FLOAT_PROFILES = [
  { x: 1.8, y: 3.4, rot: 0.85, period: 6.4, phase: 0.4 },
  { x: 1.6, y: 3.2, rot: 0.75, period: 7.2, phase: 2.1 },
  { x: 1.9, y: 3.6, rot: 0.8, period: 6.8, phase: 3.9 },
  { x: 1.7, y: 3.3, rot: 0.85, period: 7.6, phase: 1.3 },
  { x: 1.8, y: 3.5, rot: 0.75, period: 6.2, phase: 5.0 },
] as const;

function CategoryIcon({ category }: { category: CaseCategory }) {
  switch (category) {
    case "backend":
      return (
        <svg className="case-category-icon" viewBox="2 2 20 20" fill="currentColor" aria-hidden="true">
          <path d="M19.14 12.94a7.84 7.84 0 0 0 .05-1.88l2.03-1.58-2-3.46-2.39.96a7.95 7.95 0 0 0-1.63-.94L14.84 3h-4l-.36 3.04c-.58.22-1.12.53-1.63.94l-2.39-.96-2 3.46 2.03 1.58a7.84 7.84 0 0 0 0 1.88l-2.03 1.58 2 3.46 2.39-.96c.51.4 1.05.72 1.63.94l.36 3.04h4l.36-3.04c.58-.22 1.12-.53 1.63-.94l2.39.96 2-3.46-2.08-1.58ZM12.84 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" transform="translate(-.84)" />
        </svg>
      );
    case "frontend":
      return (
        <svg className="case-category-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2.5" width="12" height="11" rx="2" />
          <path d="M2 6h12M6.5 6v7.5" />
        </svg>
      );
    case "ai":
      return (
        <svg className="case-category-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1.2 9.85 6.15 14.8 8 9.85 9.85 8 14.8 6.15 9.85 1.2 8 6.15 6.15 8 1.2Z" />
        </svg>
      );
    case "web":
      return (
        <svg className="case-category-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8" cy="8" r="6" />
          <ellipse cx="8" cy="8" rx="2.7" ry="6" />
          <path d="M2.2 8h11.6" />
        </svg>
      );
    case "desktop":
      return (
        <svg className="case-category-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="1.8" y="2.5" width="12.4" height="8.5" rx="1.6" />
          <path d="M5.5 13.5h5M8 11v2.5" />
        </svg>
      );
    case "telegram":
      return (
        <svg className="case-category-icon" viewBox="-2.5 -2.5 29 29" fill="currentColor" aria-hidden="true">
          <path d={siTelegram.path} />
        </svg>
      );
    case "automation":
      return (
        <svg className="case-category-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13.2 8a5.2 5.2 0 1 1-1.35-3.5" />
          <path d="M12.8 2.2v2.9H9.9" />
        </svg>
      );
  }
}

export function CaseStudiesSection({ cases, githubReposUrl, locale, ui }: CaseStudiesSectionProps) {
  const [category, setCategory] = useState<CaseCategory | "all">("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const imageTriggerRef = useRef<HTMLButtonElement | null>(null);
  const hoveredIdRef = useRef<string | null>(null);
  const focusedIdRef = useRef<string | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const floatAmpRef = useRef(new Map<string, number>());
  const visibleCases = cases.filter((item) => category === "all" || item.categories.includes(category));
  const activeCase = activeId ? visibleCases.find((item) => item.id === activeId) ?? null : null;

  hoveredIdRef.current = hoveredId;
  activeIdRef.current = activeId;

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;
      const smooth = 1 - Math.exp(-dt * 10);

      let index = 0;
      triggerRefs.current.forEach((node, id) => {
        const profile = FLOAT_PROFILES[index % FLOAT_PROFILES.length];
        index += 1;
        const settled =
          hoveredIdRef.current === id ||
          focusedIdRef.current === id ||
          activeIdRef.current === id;
        const targetAmp = settled ? 0 : 1;
        const prevAmp = floatAmpRef.current.get(id) ?? targetAmp;
        let nextAmp = prevAmp + (targetAmp - prevAmp) * smooth;
        if (Math.abs(nextAmp - targetAmp) < 0.005) nextAmp = targetAmp;
        floatAmpRef.current.set(id, nextAmp);

        if (nextAmp === 0) {
          node.style.transform = "translate3d(0px, 0px, 0px) rotate(0deg)";
        } else {
          const angle = (t * Math.PI * 2) / profile.period + profile.phase;
          const dx = Math.cos(angle * 0.85) * profile.x * nextAmp;
          const dy = Math.sin(angle) * profile.y * nextAmp;
          const rot = Math.sin(angle * 0.7 + 0.6) * profile.rot * nextAmp;
          node.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) rotate(${rot.toFixed(3)}deg)`;
        }
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const isLightboxOpen = lightbox !== null;
  const isModalOpen = activeCase !== null || isLightboxOpen;

  useEffect(() => {
    if (!isModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isModalOpen]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key === "Enter" &&
        hoveredId &&
        !activeCase &&
        !isLightboxOpen &&
        (event.target === document.body || event.target === document.documentElement)
      ) {
        event.preventDefault();
        setActiveId(hoveredId);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCase, hoveredId, isLightboxOpen]);

  const handleCloseDetails = useCallback((id: string) => {
    setActiveId(null);
    triggerRefs.current.get(id)?.blur();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, []);

  const handleOpenImage = useCallback(
    (images: LightboxImage[], index: number, trigger: HTMLButtonElement) => {
      imageTriggerRef.current = trigger;
      setLightbox({ images, index });
    },
    [],
  );

  const handleCloseImage = useCallback(() => {
    setLightbox(null);
    imageTriggerRef.current?.blur();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, []);

  const handleStepImage = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev || prev.images.length < 2) return prev;
      const nextIndex = (prev.index + delta + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  function selectCategory(next: CaseCategory | "all") {
    setCategory(next);
    setActiveId(null);
    setHoveredId(null);
  }

  return (
    <>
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
              <button
                key={tag}
                type="button"
                className="case-filter"
                data-category={tag}
                aria-pressed={category === tag}
                onClick={() => selectCategory(tag)}
              >
                {tag === "all" ? null : <CategoryIcon category={tag} />}{ui.categories[tag]}
              </button>
            ))}
          </div>

          <div className="cases-deck">
            {visibleCases.map((item) => {
              const isActive = activeId === item.id;
              return (
                <div
                  key={item.id}
                  className={`case-card-slot${isActive ? " is-active" : ""}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                >
                  <button
                    type="button"
                    className="case-card"
                    aria-label={`${ui.showDetails}: ${item.name}`}
                    aria-expanded={isActive}
                    ref={(node) => {
                      if (node) triggerRefs.current.set(item.id, node);
                      else triggerRefs.current.delete(item.id);
                    }}
                    onFocus={() => { focusedIdRef.current = item.id; }}
                    onBlur={() => { if (focusedIdRef.current === item.id) focusedIdRef.current = null; }}
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className="case-name-row">
                      <CaseLogo caseId={item.id} />
                      <span className="case-title" role="heading" aria-level={3}>{item.name}</span>
                    </span>
                    <span className="case-tagline">{item.tagline}</span>
                    <span className="case-card-footer">
                      <span className="case-category-list" aria-label={locale === "ru" ? "Категории проекта" : "Project categories"}>
                        {item.categories.map((tag) => (
                          <span
                            className="case-category"
                            data-category={tag}
                            key={tag}
                            role="img"
                            aria-label={ui.categories[tag]}
                            title={ui.categories[tag]}
                          >
                            <CategoryIcon category={tag} />
                          </span>
                        ))}
                      </span>
                      <span className="case-open-hint" aria-hidden="true">↗</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {activeCase ? (
        <CaseDetailModal
          cases={visibleCases}
          activeId={activeCase.id}
          locale={locale}
          ui={ui}
          isLightboxOpen={isLightboxOpen}
          onSelectId={setActiveId}
          onClose={handleCloseDetails}
          onOpenImage={handleOpenImage}
        />
      ) : null}
      {lightbox ? (
        <CaseLightboxModal
          images={lightbox.images}
          index={lightbox.index}
          locale={locale}
          onClose={handleCloseImage}
          onStep={handleStepImage}
        />
      ) : null}
    </>
  );
}
