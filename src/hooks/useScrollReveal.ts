import { useEffect } from "react";

/**
 * Подключает одноразовое scroll-reveal появление ко всем элементам с атрибутом
 * `data-reveal`, включая динамически перерисованные узлы (например, при HMR).
 * Учитывает `prefers-reduced-motion` и безопасно раскрывает элементы, если
 * `IntersectionObserver` недоступен.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const immediate =
      prefersReducedMotion || typeof IntersectionObserver === "undefined";

    const observer = immediate
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer?.unobserve(entry.target);
              }
            }
          },
          {
            threshold: 0.05,
            rootMargin: "0px",
          }
        );

    const register = (el: HTMLElement) => {
      if (el.classList.contains("is-visible")) return;
      if (immediate) {
        el.classList.add("is-visible");
        return;
      }
      const viewportHeight = window.innerHeight || 0;
      const rect = el.getBoundingClientRect();
      // Элементы, которые уже видны на экране или остались выше прокрутки,
      // раскрываем сразу без задержки.
      if (rect.top < viewportHeight * 0.94) {
        el.classList.add("is-visible");
      } else {
        observer?.observe(el);
      }
    };

    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      register(el);
    }

    const mutationObserver =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver((mutations) => {
            for (const mutation of mutations) {
              for (const node of mutation.addedNodes) {
                if (!(node instanceof HTMLElement)) continue;
                if (node.hasAttribute("data-reveal")) register(node);
                for (const child of node.querySelectorAll<HTMLElement>(
                  "[data-reveal]"
                )) {
                  register(child);
                }
              }
            }
          });

    mutationObserver?.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);
}
