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
    let lastPointerType = "";

    const handlePressStart = (target: Element | null, pointerType: string) => {
      const interactive =
        target?.closest<HTMLElement>(INTERACTIVE_SELECTOR) ?? null;

      if (interactive && !interactive.hasAttribute("disabled")) {
        pointerPressedEl = interactive;
        lastPointerType = pointerType;
        return;
      }

      pointerPressedEl = null;
      lastPointerType = "";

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

    const handlePressRelease = (target: Node | null) => {
      if (!pointerPressedEl) return;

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
        lastPointerType = "";
        return;
      }

      // На тач/перо устройствах снимаем фокус сразу при отпускании,
      // оставляя ссылку для последующего события click.
      if (lastPointerType === "touch" || lastPointerType === "pen") {
        blurElement(pointerPressedEl);
      }
    };

    const onPointerDown = (event: Event) => {
      const mouseEvent = event as MouseEvent;
      if (mouseEvent.button !== 0) return;

      const target =
        event.target instanceof Element ? event.target : null;
      const pointerType =
        "pointerType" in event
          ? String((event as PointerEvent).pointerType)
          : "mouse";
      handlePressStart(target, pointerType);
    };

    const onTouchStart = (event: TouchEvent) => {
      const target =
        event.target instanceof Element ? event.target : null;
      handlePressStart(target, "touch");
    };

    const onPointerUp = (event: Event) => {
      const target =
        event.target instanceof Node ? event.target : null;
      handlePressRelease(target);
    };

    const onTouchEnd = (event: TouchEvent) => {
      const target =
        event.target instanceof Node ? event.target : null;
      handlePressRelease(target);
    };

    const onPointerCancel = () => {
      if (!pointerPressedEl) return;
      blurElement(pointerPressedEl);
      pointerPressedEl = null;
      lastPointerType = "";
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
        pointerPressedEl !== null ||
        lastPointerType !== "";

      const pressed = pointerPressedEl;
      pointerPressedEl = null;
      lastPointerType = "";

      if (!isPointerClick || !interactive) return;

      blurElement(interactive);
      if (pressed && pressed !== interactive) {
        blurElement(pressed);
      }
      const active = document.activeElement;
      if (active && interactive.contains(active)) {
        blurElement(active);
      }

      // Повторный расфокус в микротаске для мобильных браузеров, возвращающих фокус после click.
      queueMicrotask(() => {
        if (
          document.activeElement &&
          interactive.contains(document.activeElement)
        ) {
          blurElement(document.activeElement);
        }
      });
    };

    const onKeyDownCapture = () => {
      pointerPressedEl = null;
      lastPointerType = "";
    };

    const onKeyDown = (event: KeyboardEvent) => {
      pointerPressedEl = null;
      lastPointerType = "";
      if (event.key === "Escape") {
        blurElement(document.activeElement);
      }
    };

    document.addEventListener(downEvent, onPointerDown, true);
    document.addEventListener(upEvent, onPointerUp, true);
    if (hasPointerEvents) {
      document.addEventListener("pointercancel", onPointerCancel, true);
    }
    document.addEventListener("touchstart", onTouchStart, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchend", onTouchEnd, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchcancel", onPointerCancel, {
      capture: true,
      passive: true,
    });
    document.addEventListener("click", onClick, false);
    document.addEventListener("keydown", onKeyDownCapture, true);
    document.addEventListener("keydown", onKeyDown, false);

    return () => {
      document.removeEventListener(downEvent, onPointerDown, true);
      document.removeEventListener(upEvent, onPointerUp, true);
      if (hasPointerEvents) {
        document.removeEventListener("pointercancel", onPointerCancel, true);
      }
      document.removeEventListener("touchstart", onTouchStart, true);
      document.removeEventListener("touchend", onTouchEnd, true);
      document.removeEventListener("touchcancel", onPointerCancel, true);
      document.removeEventListener("click", onClick, false);
      document.removeEventListener("keydown", onKeyDownCapture, true);
      document.removeEventListener("keydown", onKeyDown, false);
    };
  }, []);
}
