import { useEffect } from "react";

const INTERACTIVE_SELECTOR = "button, a[href]";
const FOCUSABLE_SELECTOR =
  'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
const EDITABLE_SELECTOR =
  'input, textarea, select, [contenteditable="true"]';

/** Снимает фокус с DOM-элемента, не затрагивая body и корневой html. */
function blurElement(el: Element | null): void {
  if (
    el instanceof HTMLElement &&
    el !== document.body &&
    el !== document.documentElement
  ) {
    el.blur();
  }
}

/**
 * Централизованно снимает фокус с интерактивных элементов после
 * взаимодействия указателем (клик/тап, увод курсора, клик вне элемента)
 * и по нажатию Escape, сохраняя клавиатурную навигацию (Tab/Enter/Space).
 */
export function useBlurOnInteraction(): void {
  useEffect(() => {
    const hasPointerEvents =
      typeof window !== "undefined" && "PointerEvent" in window;
    const downEvent = hasPointerEvents ? "pointerdown" : "mousedown";
    const upEvent = hasPointerEvents ? "pointerup" : "mouseup";

    let pointerPressedEl: HTMLElement | null = null;

    const onPointerDown = (event: Event) => {
      const mouseEvent = event as MouseEvent;
      if (mouseEvent.button !== 0) return;

      const target =
        event.target instanceof Element ? event.target : null;
      const interactive =
        target?.closest<HTMLElement>(INTERACTIVE_SELECTOR) ?? null;

      if (interactive && !interactive.hasAttribute("disabled")) {
        pointerPressedEl = interactive;
        return;
      }

      pointerPressedEl = null;

      const active = document.activeElement;
      if (
        active instanceof HTMLElement &&
        active !== document.body &&
        active !== document.documentElement &&
        (!target ||
          (!active.contains(target) &&
            !target.closest(FOCUSABLE_SELECTOR)))
      ) {
        blurElement(active);
      }
    };

    const onPointerUp = (event: Event) => {
      if (!pointerPressedEl) return;

      const target =
        event.target instanceof Node ? event.target : null;
      if (!target || !pointerPressedEl.contains(target)) {
        blurElement(pointerPressedEl);
        const active = document.activeElement;
        if (
          active instanceof HTMLElement &&
          !active.matches(EDITABLE_SELECTOR)
        ) {
          blurElement(active);
        }
        pointerPressedEl = null;
      }
    };

    const onPointerCancel = () => {
      if (!pointerPressedEl) return;
      blurElement(pointerPressedEl);
      pointerPressedEl = null;
    };

    const onClick = (event: MouseEvent) => {
      const target =
        event.target instanceof Element ? event.target : null;
      const interactive =
        target?.closest<HTMLElement>(INTERACTIVE_SELECTOR) ?? null;
      const pointerType =
        "pointerType" in event
          ? String((event as PointerEvent).pointerType)
          : "";
      const isPointerClick =
        pointerType !== "" ||
        event.detail > 0 ||
        pointerPressedEl !== null;

      const pressed = pointerPressedEl;
      pointerPressedEl = null;

      if (!isPointerClick || !interactive) return;

      blurElement(interactive);
      if (pressed && pressed !== interactive) {
        blurElement(pressed);
      }
      const active = document.activeElement;
      if (active && interactive.contains(active)) {
        blurElement(active);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      pointerPressedEl = null;
      if (event.key === "Escape") {
        blurElement(document.activeElement);
      }
    };

    document.addEventListener(downEvent, onPointerDown, true);
    document.addEventListener(upEvent, onPointerUp, true);
    if (hasPointerEvents) {
      document.addEventListener("pointercancel", onPointerCancel, true);
    }
    document.addEventListener("click", onClick, false);
    document.addEventListener("keydown", onKeyDown, false);

    return () => {
      document.removeEventListener(downEvent, onPointerDown, true);
      document.removeEventListener(upEvent, onPointerUp, true);
      if (hasPointerEvents) {
        document.removeEventListener("pointercancel", onPointerCancel, true);
      }
      document.removeEventListener("click", onClick, false);
      document.removeEventListener("keydown", onKeyDown, false);
    };
  }, []);
}
