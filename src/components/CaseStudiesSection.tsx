import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { siTelegram } from "simple-icons";
import type { CaseCategory, CaseStudyItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";
import { CasePreview, type LightboxImage } from "./CasePreviews";
import { CaseLogo } from "./CaseLogo";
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

function CaseDetails({ item, locale, ui, onClose, onOpenImage, onMount }: {
  item: CaseStudyItem;
  locale: Locale;
  ui: UiStrings["cases"];
  onClose: () => void;
  onOpenImage: (images: LightboxImage[], index: number, trigger: HTMLButtonElement) => void;
  onMount: (node: HTMLElement | null) => void;
}) {
  return (
    <article ref={onMount} className="case-detail" aria-label={item.name}>
      <div className="case-detail-header">
        <div>
          <div className="case-name-row"><CaseLogo caseId={item.id} /><h3 className="case-detail-title">{item.name}</h3></div>
          <p className="case-tagline">{item.tagline}</p>
        </div>
        <div className="project-links">
          {item.liveUrl ? (
            <a className="project-link" href={item.liveUrl} target="_blank" rel="noopener noreferrer">
              {item.liveLabel ?? ui.liveLink}
            </a>
          ) : null}
          {item.repoUrl ? (
            <a className="project-link" href={item.repoUrl} target="_blank" rel="noopener noreferrer">{ui.codeLink}</a>
          ) : null}
          <button type="button" className="project-link case-detail-close" onClick={onClose} aria-label={ui.hideDetails}>×</button>
        </div>
      </div>
      <div className="case-card-grid">
        <div className="case-card-media">
          <div className="case-card-preview"><CasePreview caseId={item.id} locale={locale} onOpen={onOpenImage} /></div>
          <div className="case-card-stack">{item.stack.map((tech) => <TechBadge key={tech} tech={tech} compact />)}</div>
        </div>
        <dl className="case-breakdown">
          <div className="case-row"><dt>{ui.problemLabel}</dt><dd>{item.problem}</dd></div>
          <div className="case-row"><dt>{ui.solutionLabel}</dt><dd>{item.solution}</dd></div>
          <div className="case-row"><dt>{ui.outcomeLabel}</dt><dd>{item.outcome}</dd></div>
        </dl>
      </div>
    </article>
  );
}

export function CaseStudiesSection({ cases, githubReposUrl, locale, ui }: CaseStudiesSectionProps) {
  const [category, setCategory] = useState<CaseCategory | "all">("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const imageTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const activeDetailRef = useRef<HTMLElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const wasActiveRef = useRef(false);
  const hoveredIdRef = useRef<string | null>(null);
  const focusedIdRef = useRef<string | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const floatAmpRef = useRef(new Map<string, number>());
  const visibleCases = cases.filter((item) => category === "all" || item.categories.includes(category));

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

  useEffect(() => {
    const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (!activeId) {
      if (!wasActiveRef.current) return;
      wasActiveRef.current = false;
      const frame = requestAnimationFrame(() => {
        sectionRef.current?.scrollIntoView({ behavior, block: "start" });
      });
      return () => cancelAnimationFrame(frame);
    }
    wasActiveRef.current = true;
    const frame = requestAnimationFrame(() => {
      const detail = activeDetailRef.current;
      if (!detail) return;
      const rect = detail.getBoundingClientRect();
      const headerBottom = Math.max(
        document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0,
        document.querySelector(".mobile-nav")?.getBoundingClientRect().bottom ?? 0,
      );
      const top = rect.height < window.innerHeight - headerBottom - 32
        ? Math.max(headerBottom + 24, (window.innerHeight - rect.height) / 2)
        : headerBottom + 32;
      window.scrollBy({ top: rect.top - top, behavior });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeId]);

  const isLightboxOpen = lightbox !== null;

  useEffect(() => {
    if (!isLightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isLightboxOpen]);

  function closeImage() {
    setLightbox(null);
    imageTriggerRef.current?.blur();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  function stepImage(delta: number) {
    setLightbox((prev) => {
      if (!prev || prev.images.length < 2) return prev;
      const nextIndex = (prev.index + delta + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIndex };
    });
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && lightbox) {
        event.preventDefault();
        closeImage();
      } else if (event.key === "ArrowLeft" && lightbox && lightbox.images.length > 1) {
        event.preventDefault();
        stepImage(-1);
      } else if (event.key === "ArrowRight" && lightbox && lightbox.images.length > 1) {
        event.preventDefault();
        stepImage(1);
      } else if (event.key === "Tab" && lightbox) {
        event.preventDefault();
        const buttons = Array.from(
          lightboxRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [],
        );
        if (buttons.length === 0) {
          lightboxCloseRef.current?.focus();
          return;
        }
        const currentIdx = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const dir = event.shiftKey ? -1 : 1;
        const nextIdx = currentIdx === -1 ? 0 : (currentIdx + dir + buttons.length) % buttons.length;
        buttons[nextIdx]?.focus();
      } else if (event.key === "Escape" && activeId) {
        event.preventDefault();
        closeDetails(activeId);
      } else if (event.key === "Enter" && hoveredId && !activeId &&
        (event.target === document.body || event.target === document.documentElement)) {
        event.preventDefault();
        setActiveId(hoveredId);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, hoveredId, lightbox]);

  function closeDetails(id: string) {
    setActiveId(null);
    triggerRefs.current.get(id)?.blur();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  function selectCategory(next: CaseCategory | "all") {
    setCategory(next);
    setActiveId(null);
    setHoveredId(null);
  }

  return (
    <><section id="cases" ref={sectionRef} className="section cases-section" aria-labelledby="cases-heading">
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
                onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}>
                <button type="button" className="case-card" aria-label={`${ui.showDetails}: ${item.name}`}
                  aria-expanded={isActive}
                  ref={(node) => { if (node) triggerRefs.current.set(item.id, node); else triggerRefs.current.delete(item.id); }}
                  onFocus={() => { focusedIdRef.current = item.id; }}
                  onBlur={() => { if (focusedIdRef.current === item.id) focusedIdRef.current = null; }}
                  onClick={() => setActiveId(item.id)}>
                  <span className="case-name-row"><CaseLogo caseId={item.id} /><span className="case-title" role="heading" aria-level={3}>{item.name}</span></span>
                  <span className="case-tagline">{item.tagline}</span>
                  <span className="case-card-footer">
                    <span className="case-category-list" aria-label={locale === "ru" ? "Категории проекта" : "Project categories"}>
                      {item.categories.map((tag) => (
                        <span className="case-category" data-category={tag} key={tag} role="img" aria-label={ui.categories[tag]} title={ui.categories[tag]}>
                          <CategoryIcon category={tag} />
                        </span>
                      ))}
                    </span>
                    <span className="case-open-hint" aria-hidden="true">↗</span>
                  </span>
                </button>
                {isActive ? <CaseDetails item={item} locale={locale} ui={ui} onClose={() => closeDetails(item.id)}
                  onOpenImage={(images, index, trigger) => { imageTriggerRef.current = trigger; setLightbox({ images, index }); }}
                  onMount={(node) => { activeDetailRef.current = node; }} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
    {lightbox ? createPortal(
      <div ref={lightboxRef} className="case-lightbox" role="dialog" aria-modal="true"
        aria-label={lightbox.images[lightbox.index].alt}
        onMouseDown={(event) => { if (event.target === event.currentTarget) closeImage(); }}>
        <button ref={lightboxCloseRef} type="button" className="case-lightbox-close" onClick={() => closeImage()}
          aria-label={locale === "ru" ? "Закрыть изображение" : "Close image"}>
          <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>
        {lightbox.images.length > 1 ? (
          <>
            <button type="button" className="case-lightbox-nav case-lightbox-nav--prev"
              onClick={() => stepImage(-1)}
              aria-label={locale === "ru" ? "Предыдущее изображение" : "Previous image"}>
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M11.25 3.75 6 9l5.25 5.25" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" className="case-lightbox-nav case-lightbox-nav--next"
              onClick={() => stepImage(1)}
              aria-label={locale === "ru" ? "Следующее изображение" : "Next image"}>
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M6.75 3.75 12 9l-5.25 5.25" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        ) : null}
        {lightbox.images[lightbox.index].kind === "video" ? (
          <video
            src={lightbox.images[lightbox.index].src}
            poster={lightbox.images[lightbox.index].poster}
            controls
            autoPlay
            loop
            muted
            playsInline
            aria-label={lightbox.images[lightbox.index].alt}
          />
        ) : (
          <img src={lightbox.images[lightbox.index].src} alt={lightbox.images[lightbox.index].alt} />
        )}
        {lightbox.images.length > 1 ? (
          <span className="case-lightbox-counter" aria-live="polite">
            {lightbox.index + 1} / {lightbox.images.length}
          </span>
        ) : null}
      </div>, document.body,
    ) : null}</>
  );
}
