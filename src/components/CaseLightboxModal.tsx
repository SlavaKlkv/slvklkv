import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useHorizontalSwipe } from "../hooks/useHorizontalSwipe";
import type { Locale } from "../i18n/locale";
import type { LightboxImage } from "./CasePreviews";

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
  const current = images[index];

  useEffect(() => {
    lightboxCloseRef.current?.focus();
  }, []);

  useHorizontalSwipe(lightboxRef, {
    enabled: images.length > 1,
    // Не перехватываем жесты на кнопках и плеере видео.
    ignoreSelector: "button, video",
    onSwipe: onStep,
  });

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
      onClick={(event) => {
        const target = event.target as Element;
        if (!target.closest("img, video, button, .case-lightbox-counter")) onClose();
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
          key={current.src}
          poster={current.poster}
          preload="auto"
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
