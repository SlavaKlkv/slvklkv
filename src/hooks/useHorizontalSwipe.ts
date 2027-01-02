import { type MouseEvent as ReactMouseEvent, type RefObject, useCallback, useEffect, useRef } from "react";

const SWIPE_AXIS_LOCK_PX = 10;
const SWIPE_AXIS_RATIO = 1.15;
const SWIPE_MIN_DISTANCE_PX = 48;
const SWIPE_MAX_DISTANCE_PX = 90;
const SWIPE_RATIO = 0.22;
const SWIPE_FLICK_DISTANCE_PX = 28;
const SWIPE_FLICK_VELOCITY = 0.35;
const SWIPE_CLICK_SUPPRESS_MS = 350;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export interface HorizontalSwipeOptions {
  enabled: boolean;
  ignoreSelector?: string;
  onSwipeStart?: () => void;
  onDragStart?: () => void;
  onDragMove?: (clampedDx: number) => void;
  onDragCancel?: () => void;
  onSwipe: (delta: -1 | 1) => void;
}

/**
 * Подключает горизонтальный тач-свайп с блокировкой оси, порогом расстояния/скорости
 * и подавлением случайного click сразу после перетаскивания.
 */
export function useHorizontalSwipe<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    enabled,
    ignoreSelector,
    onSwipeStart,
    onDragStart,
    onDragMove,
    onDragCancel,
    onSwipe,
  }: HorizontalSwipeOptions,
) {
  const suppressClickUntilRef = useRef(0);
  const optionsRef = useRef({
    ignoreSelector,
    onSwipeStart,
    onDragStart,
    onDragMove,
    onDragCancel,
    onSwipe,
  });
  optionsRef.current = {
    ignoreSelector,
    onSwipeStart,
    onDragStart,
    onDragMove,
    onDragCancel,
    onSwipe,
  };

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;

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
      const selector = optionsRef.current.ignoreSelector;
      if (selector) {
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest(selector)) return;
      }
      optionsRef.current.onSwipeStart?.();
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
        if (wasHorizontal) optionsRef.current.onDragCancel?.();
        return;
      }

      const touch = event.touches[0];
      const dx = touch.clientX - swipe.startX;
      const dy = touch.clientY - swipe.startY;

      if (swipe.axis === "pending") {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_AXIS_LOCK_PX) return;
        if (Math.abs(dx) > Math.abs(dy) * SWIPE_AXIS_RATIO) {
          swipe.axis = "horizontal";
          optionsRef.current.onDragStart?.();
        } else {
          swipe.axis = "vertical";
          return;
        }
      }

      if (swipe.axis === "vertical") return;

      if (event.cancelable) event.preventDefault();
      swipe.dx = dx;
      if (!prefersReducedMotion() && optionsRef.current.onDragMove) {
        const width = element.clientWidth || 360;
        optionsRef.current.onDragMove(Math.max(-width, Math.min(width, dx)));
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
        optionsRef.current.onDragCancel?.();
        return;
      }

      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = Math.abs(dx) / elapsed;
      const width = element.clientWidth || 360;
      const distanceThreshold = Math.max(
        SWIPE_MIN_DISTANCE_PX,
        Math.min(width * SWIPE_RATIO, SWIPE_MAX_DISTANCE_PX),
      );

      if (
        Math.abs(dx) >= distanceThreshold ||
        (Math.abs(dx) >= SWIPE_FLICK_DISTANCE_PX && velocity >= SWIPE_FLICK_VELOCITY)
      ) {
        optionsRef.current.onSwipe(dx < 0 ? 1 : -1);
      } else {
        optionsRef.current.onDragCancel?.();
      }
    };

    const onTouchEnd = (event: TouchEvent) => finishSwipe(event, false);
    const onTouchCancel = (event: TouchEvent) => finishSwipe(event, true);

    element.addEventListener("touchstart", onTouchStart, { passive: true });
    element.addEventListener("touchmove", onTouchMove, { passive: false });
    element.addEventListener("touchend", onTouchEnd, { passive: true });
    element.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      element.removeEventListener("touchstart", onTouchStart);
      element.removeEventListener("touchmove", onTouchMove);
      element.removeEventListener("touchend", onTouchEnd);
      element.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [ref, enabled]);

  const handleClickCapture = useCallback((event: ReactMouseEvent<HTMLElement>) => {
    if (performance.now() < suppressClickUntilRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, []);

  return { handleClickCapture };
}
