import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "../i18n/locale";
import type { LightboxImage } from "./CasePreviews";

const SWIPE_AXIS_LOCK_PX = 10;
const SWIPE_AXIS_RATIO = 1.15;
const SWIPE_MIN_DISTANCE_PX = 48;
const SWIPE_MAX_DISTANCE_PX = 90;
const SWIPE_RATIO = 0.22;
const SWIPE_FLICK_DISTANCE_PX = 28;
const SWIPE_FLICK_VELOCITY = 0.35;

export interface CaseLightboxModalProps {
  images: LightboxImage[];
  index: number;
  locale: Locale;
  onClose: () => void;
  onStep: (delta: number) => void;
}

/**
 * Полноэкранный просмотр скриншотов и демо-видео кейса с навигацией и удержанием фокуса.
 */
export function CaseLightboxModal({
  images,
  index,
  locale,
  onClose,
  onStep,
}: CaseLightboxModalProps) {
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const onStepRef = useRef(onStep);
  onStepRef.current = onStep;
  const current = images[index];

  useEffect(() => {
    lightboxCloseRef.current?.focus();
  }, []);

  useEffect(() => {
    const container = lightboxRef.current;
    if (!container || images.length < 2) return;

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
      const target = event.target instanceof Element ? event.target : null;
      // Не перехватываем жесты на кнопках и плеере видео.
      if (target?.closest("button, video")) return;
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
        swipe.active = false;
        return;
      }
      const touch = event.touches[0];
      const dx = touch.clientX - swipe.startX;
      const dy = touch.clientY - swipe.startY;
      if (swipe.axis === "pending") {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_AXIS_LOCK_PX) return;
        if (Math.abs(dx) > Math.abs(dy) * SWIPE_AXIS_RATIO) {
          swipe.axis = "horizontal";
        } else {
          swipe.axis = "vertical";
          return;
        }
      }
      if (swipe.axis === "vertical") return;
      if (event.cancelable) event.preventDefault();
      swipe.dx = dx;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!swipe.active) return;
      const wasHorizontal = swipe.axis === "horizontal";
      const startTime = swipe.startTime;
      const changedTouch = event.changedTouches[0];
      const dx = changedTouch ? changedTouch.clientX - swipe.startX : swipe.dx;
      swipe.active = false;
      if (!wasHorizontal) return;
      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = Math.abs(dx) / elapsed;
      const width = container.clientWidth || 360;
      const distanceThreshold = Math.max(
        SWIPE_MIN_DISTANCE_PX,
        Math.min(width * SWIPE_RATIO, SWIPE_MAX_DISTANCE_PX),
      );
      if (
        Math.abs(dx) >= distanceThreshold ||
        (Math.abs(dx) >= SWIPE_FLICK_DISTANCE_PX && velocity >= SWIPE_FLICK_VELOCITY)
      ) {
        onStepRef.current(dx < 0 ? 1 : -1);
      }
    };

    const onTouchCancel = () => {
      swipe.active = false;
    };

    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("touchend", onTouchEnd, { passive: true });
    container.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [images.length]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        event.preventDefault();
        onStep(-1);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        event.preventDefault();
        onStep(1);
      } else if (event.key === "Tab") {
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
        const nextIdx =
          currentIdx === -1 ? 0 : (currentIdx + dir + buttons.length) % buttons.length;
        buttons[nextIdx]?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [images.length, onClose, onStep]);

  return createPortal(
    <div
      ref={lightboxRef}
      className="case-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={lightboxCloseRef}
        type="button"
        className="case-lightbox-close"
        onClick={onClose}
        aria-label={locale === "ru" ? "Закрыть изображение" : "Close image"}
      >
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M4 4l10 10M14 4L4 14"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </button>
      {images.length > 1 ? (
        <>
          <button
            type="button"
            className="case-lightbox-nav case-lightbox-nav--prev"
            onClick={() => onStep(-1)}
            aria-label={locale === "ru" ? "Предыдущее изображение" : "Previous image"}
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
          <button
            type="button"
            className="case-lightbox-nav case-lightbox-nav--next"
            onClick={() => onStep(1)}
            aria-label={locale === "ru" ? "Следующее изображение" : "Next image"}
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
        </>
      ) : null}
      {current.kind === "video" ? (
        <video
          src={current.src}
          poster={current.poster}
          controls
          autoPlay
          loop
          muted
          playsInline
          aria-label={current.alt}
        />
      ) : (
        <img src={current.src} alt={current.alt} />
      )}
      {images.length > 1 ? (
        <span className="case-lightbox-counter" aria-live="polite">
          {index + 1} / {images.length}
        </span>
      ) : null}
    </div>,
    document.body,
  );
}
