import { useEffect } from "react";

/**
 * Подключает одноразовое scroll-reveal появление ко всем элементам с атрибутом
 * `data-reveal`. Учитывает `prefers-reduced-motion` и безопасно раскрывает
 * элементы, если `IntersectionObserver` недоступен.
 */
export function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (elements.length === 0) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      for (const el of elements) {
        el.classList.add("is-visible");
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px",
      }
    );

    const viewportHeight = window.innerHeight || 0;
    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      // Элементы, которые уже видны на экране или остались выше прокрутки,
      // раскрываем сразу без задержки.
      if (rect.top < viewportHeight * 0.94 && rect.bottom > 0) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);
}
