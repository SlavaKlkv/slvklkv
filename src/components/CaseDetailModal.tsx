import {
  Fragment,
  memo,
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import type { CaseStudyItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";
import { CaseLogo } from "./CaseLogo";
import { CasePreview, type LightboxImage } from "./CasePreviews";
import { TechBadge } from "./TechBadge";

const SWIPE_AXIS_LOCK_PX = 10;
const SWIPE_AXIS_RATIO = 1.15;
const SWIPE_MIN_DISTANCE_PX = 48;
const SWIPE_MAX_DISTANCE_PX = 90;
const SWIPE_RATIO = 0.22;
const SWIPE_FLICK_DISTANCE_PX = 28;
const SWIPE_FLICK_VELOCITY = 0.35;
const SWIPE_CLICK_SUPPRESS_MS = 350;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface CaseDetailsProps {
  item: CaseStudyItem;
  locale: Locale;
  ui: UiStrings["cases"];
  onClose: () => void;
  onOpenImage: (images: LightboxImage[], index: number, trigger: HTMLButtonElement) => void;
}

const CaseDetails = memo(function CaseDetails({
  item,
  locale,
  ui,
  onClose,
  onOpenImage,
}: CaseDetailsProps) {
  return (
    <article className="case-detail" aria-label={item.name}>
      <div className="case-detail-header">
        <div>
          <div className="case-name-row">
            <CaseLogo caseId={item.id} />
            <h3 className="case-detail-title">{item.name}</h3>
          </div>
          <p className="case-tagline">{item.tagline}</p>
        </div>
        <div className="project-links">
          {item.liveUrl ? (
            <a className="project-link" href={item.liveUrl} target="_blank" rel="noopener noreferrer">
              {item.liveLabel ?? ui.liveLink}
            </a>
          ) : null}
          {item.repoUrl ? (
            <a className="project-link" href={item.repoUrl} target="_blank" rel="noopener noreferrer">
              {ui.codeLink}
            </a>
          ) : null}
          <button
            type="button"
            className="project-link case-detail-close"
            onClick={onClose}
            aria-label={ui.hideDetails}
          >
            ×
          </button>
        </div>
      </div>
      <div className="case-card-grid">
        <div className="case-card-media">
          <div className="case-card-preview">
            <CasePreview caseId={item.id} locale={locale} onOpen={onOpenImage} />
          </div>
          <div className="case-card-stack">
            {item.stack.map((tech, idx) => (
              <Fragment key={tech}>
                {item.stack.length === 5 && idx === 3 ? (
                  <span className="case-stack-break" aria-hidden="true" />
                ) : null}
                <TechBadge tech={tech} compact />
              </Fragment>
            ))}
          </div>
        </div>
        <dl className="case-breakdown">
          <div className="case-row"><dt>{ui.problemLabel}</dt><dd>{item.problem}</dd></div>
          <div className="case-row"><dt>{ui.solutionLabel}</dt><dd>{item.solution}</dd></div>
          <div className="case-row"><dt>{ui.outcomeLabel}</dt><dd>{item.outcome}</dd></div>
        </dl>
      </div>
    </article>
  );
});

export interface CaseDetailModalProps {
  cases: CaseStudyItem[];
  activeId: string;
  locale: Locale;
  ui: UiStrings["cases"];
  isLightboxOpen: boolean;
  onSelectId: (id: string) => void;
  onClose: (id: string) => void;
  onOpenImage: (images: LightboxImage[], index: number, trigger: HTMLButtonElement) => void;
}

/**
 * Модальное окно детального просмотра кейса с бесшовной циклической каруселью.
 */
export function CaseDetailModal({
  cases,
  activeId,
  locale,
  ui,
  isLightboxOpen,
  onSelectId,
  onClose,
  onOpenImage,
}: CaseDetailModalProps) {
  const activeIndex = cases.findIndex((item) => item.id === activeId);
  const [slideAnimated, setSlideAnimated] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [trackIndex, setTrackIndex] = useState(() =>
    cases.length > 1 && activeIndex >= 0 ? activeIndex + 1 : Math.max(0, activeIndex),
  );
  const detailOverlayRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const lastInternalIdRef = useRef(activeId);
  const suppressClickUntilRef = useRef(0);
  const activeCase = activeIndex >= 0 ? cases[activeIndex] : null;
  const activeCaseId = activeCase?.id ?? null;

  useLayoutEffect(() => {
    // Синхронизируем позицию трека, если активный кейс сменился снаружи (например, кликом по другой карточке).
    if (activeId === lastInternalIdRef.current) return;
    lastInternalIdRef.current = activeId;
    setSlideAnimated(false);
    setDragOffset(0);
    setTrackIndex(cases.length > 1 && activeIndex >= 0 ? activeIndex + 1 : Math.max(0, activeIndex));
  }, [activeId, activeIndex, cases.length]);

  const handleCloseActive = useCallback(() => {
    if (activeCaseId) onClose(activeCaseId);
  }, [activeCaseId, onClose]);

  const stepCase = useCallback(
    (delta: number, allowFromClone = false) => {
      const count = cases.length;
      if (count < 2 || activeIndex < 0) return;
      if (!allowFromClone && (trackIndex === 0 || trackIndex === count + 1)) return;
      const nextIndex = (activeIndex + delta + count) % count;
      if (prefersReducedMotion()) {
        setSlideAnimated(false);
        setTrackIndex(nextIndex + 1);
      } else {
        setSlideAnimated(true);
        setTrackIndex(activeIndex + 1 + delta);
      }
      lastInternalIdRef.current = cases[nextIndex].id;
      onSelectId(cases[nextIndex].id);
    },
    [activeIndex, cases, onSelectId, trackIndex],
  );

  const snapFromClone = useCallback(() => {
    const count = cases.length;
    if (count < 2) return;
    if (trackIndex === 0) {
      setSlideAnimated(false);
      setTrackIndex(count);
    } else if (trackIndex === count + 1) {
      setSlideAnimated(false);
      setTrackIndex(1);
    }
  }, [cases.length, trackIndex]);

  const casesRef = useRef(cases);
  const trackIndexRef = useRef(trackIndex);
  const stepCaseRef = useRef(stepCase);
  const snapFromCloneRef = useRef(snapFromClone);
  casesRef.current = cases;
  trackIndexRef.current = trackIndex;
  stepCaseRef.current = stepCase;
  snapFromCloneRef.current = snapFromClone;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !activeCase || cases.length < 2 || isLightboxOpen) return;

    const swipe = {
      active: false,
      startX: 0,
      startY: 0,
      startTime: 0,
      dx: 0,
      axis: "pending" as "pending" | "horizontal" | "vertical",
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      // Сбрасываем клон до начала нового жеста, чтобы быстрые свайпы на краях не терялись.
      if (
        trackIndexRef.current === 0 ||
        trackIndexRef.current === casesRef.current.length + 1
      ) {
        snapFromCloneRef.current();
      }
      const touch = event.touches[0];
      swipe.active = true;
      swipe.startX = touch.clientX;
      swipe.startY = touch.clientY;
      swipe.startTime = performance.now();
      swipe.dx = 0;
      swipe.axis = "pending";
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!swipe.active) return;
      if (event.touches.length !== 1) {
        const wasHorizontal = swipe.axis === "horizontal";
        swipe.active = false;
        if (wasHorizontal) {
          setSlideAnimated(!prefersReducedMotion());
          setDragOffset(0);
        }
        return;
      }

      const touch = event.touches[0];
      const dx = touch.clientX - swipe.startX;
      const dy = touch.clientY - swipe.startY;

      if (swipe.axis === "pending") {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_AXIS_LOCK_PX) return;
        if (Math.abs(dx) > Math.abs(dy) * SWIPE_AXIS_RATIO) {
          swipe.axis = "horizontal";
          setSlideAnimated(false);
        } else {
          swipe.axis = "vertical";
          return;
        }
      }

      if (swipe.axis === "vertical") return;

      if (event.cancelable) event.preventDefault();
      swipe.dx = dx;
      if (!prefersReducedMotion()) {
        const width = viewport.clientWidth || 360;
        setDragOffset(Math.max(-width, Math.min(width, dx)));
      }
    };

    const finishSwipe = (event: TouchEvent, cancelled: boolean) => {
      if (!swipe.active) return;
      const wasHorizontal = swipe.axis === "horizontal";
      const startTime = swipe.startTime;
      const changedTouch = event.changedTouches[0];
      const dx = changedTouch ? changedTouch.clientX - swipe.startX : swipe.dx;
      swipe.active = false;

      if (!wasHorizontal) return;
      suppressClickUntilRef.current = performance.now() + SWIPE_CLICK_SUPPRESS_MS;

      if (cancelled) {
        setSlideAnimated(!prefersReducedMotion());
        setDragOffset(0);
        return;
      }

      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = Math.abs(dx) / elapsed;
      const width = viewport.clientWidth || 360;
      const distanceThreshold = Math.max(
        SWIPE_MIN_DISTANCE_PX,
        Math.min(width * SWIPE_RATIO, SWIPE_MAX_DISTANCE_PX),
      );

      if (
        Math.abs(dx) >= distanceThreshold ||
        (Math.abs(dx) >= SWIPE_FLICK_DISTANCE_PX && velocity >= SWIPE_FLICK_VELOCITY)
      ) {
        setDragOffset(0);
        stepCaseRef.current(dx < 0 ? 1 : -1, true);
      } else {
        setSlideAnimated(!prefersReducedMotion());
        setDragOffset(0);
      }
    };

    const onTouchEnd = (event: TouchEvent) => finishSwipe(event, false);
    const onTouchCancel = (event: TouchEvent) => finishSwipe(event, true);

    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    viewport.addEventListener("touchmove", onTouchMove, { passive: false });
    viewport.addEventListener("touchend", onTouchEnd, { passive: true });
    viewport.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      viewport.removeEventListener("touchstart", onTouchStart);
      viewport.removeEventListener("touchmove", onTouchMove);
      viewport.removeEventListener("touchend", onTouchEnd);
      viewport.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [activeCase !== null, cases.length, isLightboxOpen]);

  const handleViewportClickCapture = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
    if (performance.now() < suppressClickUntilRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, []);

  useEffect(() => {
    const count = cases.length;
    if (count < 2 || (trackIndex !== 0 && trackIndex !== count + 1)) return;
    const timer = window.setTimeout(() => {
      setSlideAnimated(false);
      setTrackIndex(trackIndex === 0 ? count : 1);
    }, 360);
    return () => window.clearTimeout(timer);
  }, [trackIndex, cases.length]);

  useEffect(() => {
    if (!activeCase || isLightboxOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose(activeCase!.id);
      } else if (event.key === "ArrowLeft" && cases.length > 1) {
        event.preventDefault();
        stepCase(-1);
      } else if (event.key === "ArrowRight" && cases.length > 1) {
        event.preventDefault();
        stepCase(1);
      } else if (event.key === "Tab") {
        const focusables = Array.from(
          detailOverlayRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ) ?? [],
        ).filter((el) => !el.closest('[aria-hidden="true"]'));
        if (focusables.length === 0) return;
        event.preventDefault();
        const currentIdx = focusables.indexOf(document.activeElement as HTMLElement);
        const dir = event.shiftKey ? -1 : 1;
        const nextIdx =
          currentIdx === -1
            ? dir > 0
              ? 0
              : focusables.length - 1
            : (currentIdx + dir + focusables.length) % focusables.length;
        focusables[nextIdx]?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCase, cases.length, isLightboxOpen, onClose, stepCase]);

  if (!activeCase) return null;

  const slides =
    cases.length > 1
      ? [
          { key: `clone-prev-${cases[cases.length - 1].id}`, item: cases[cases.length - 1] },
          ...cases.map((item) => ({ key: item.id, item })),
          { key: `clone-next-${cases[0].id}`, item: cases[0] },
        ]
      : cases.map((item) => ({ key: item.id, item }));

  return createPortal(
    <div
      ref={detailOverlayRef}
      className="case-detail-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={activeCase.name}
      aria-hidden={isLightboxOpen || undefined}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose(activeCase.id);
      }}
    >
      <div
        className="case-detail-stage"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose(activeCase.id);
        }}
      >
        <div
          ref={viewportRef}
          className="case-detail-viewport"
          onClickCapture={handleViewportClickCapture}
        >
          <div
            className={`case-detail-track${slideAnimated && dragOffset === 0 ? " is-animated" : ""}`}
            style={{
              transform:
                dragOffset === 0
                  ? `translate3d(-${trackIndex * 100}%, 0, 0)`
                  : `translate3d(calc(-${trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
            }}
            onTransitionEnd={(event) => {
              if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
              snapFromClone();
            }}
          >
            {slides.map(({ key, item }, idx) => {
              const isCurrent = idx === trackIndex;
              return (
                <div
                  key={key}
                  className="case-detail-slide"
                  aria-hidden={!isCurrent || undefined}
                >
                  <CaseDetails
                    item={item}
                    locale={locale}
                    ui={ui}
                    onClose={handleCloseActive}
                    onOpenImage={onOpenImage}
                  />
                </div>
              );
            })}
          </div>
        </div>
        {cases.length > 1 ? (
          <div className="case-detail-controls">
            <button
              type="button"
              className="case-detail-nav case-detail-nav--prev"
              onClick={() => stepCase(-1)}
              aria-label={ui.prevCase}
            >
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M11.25 3.75 6 9l5.25 5.25"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span className="case-detail-counter" aria-live="polite">
              {activeIndex + 1} / {cases.length}
            </span>
            <button
              type="button"
              className="case-detail-nav case-detail-nav--next"
              onClick={() => stepCase(1)}
              aria-label={ui.nextCase}
            >
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M6.75 3.75 12 9l-5.25 5.25"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
