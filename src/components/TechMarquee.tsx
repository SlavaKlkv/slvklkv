import { type CSSProperties, type PointerEvent, useCallback, useEffect, useRef } from "react";
import { TechBadge } from "./TechBadge";

interface TechMarqueeProps {
  ariaLabel: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
}

/**
 * Явные смысловые дорожки стека (FullStack-порядок сверху вниз, без версий и дублей):
 * 1. Frontend & Backend (языки, фреймворки, API)
 * 2. AI / RAG, Data & Integrations
 * 3. Infra, DevOps, Architecture & QA
 */
export const TECH_ROWS: readonly (readonly string[])[] = [
  [
    "React",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "SCSS",
    "Mantine",
    "Vite",
    "Electron",
    "Telegram Mini Apps",
    "Swift",
    "Python",
    "FastAPI",
    "Django",
    "DRF",
    "Flask",
    "Pydantic",
    "aiogram",
    "REST / OpenAPI",
    "WebSocket",
    "SSE",
    "OAuth",
    "JWT",
    "Shell / Bash",
  ],
  [
    "LangGraph",
    "LangChain",
    "MCP",
    "RAG",
    "Hybrid Retrieval",
    "Multimodal AI",
    "MLX",
    "LoRA / DoRA",
    "Ollama",
    "vLLM",
    "Gemini",
    "OpenRouter",
    "Open WebUI",
    "SearXNG",
    "Tesseract OCR",
    "PostgreSQL",
    "Qdrant",
    "Redis",
    "SQLite",
    "SQLAlchemy",
    "Alembic",
    "asyncio",
    "Celery",
    "Kafka",
    "RabbitMQ",
    "Telegram Bot API",
    "Telethon",
    "Google Drive API",
    "WooCommerce",
    "Yandex Pay",
    "Keitaro API",
  ],
  [
    "Docker",
    "Docker Compose",
    "Nginx",
    "Caddy",
    "HAProxy",
    "nftables",
    "Tailscale",
    "Uvicorn",
    "Gunicorn",
    "Linux / VPS",
    "Google Cloud Run",
    "Render",
    "S3",
    "rclone",
    "ClamAV",
    "GitHub Actions",
    "Prometheus",
    "Grafana",
    "Structlog",
    "systemd",
    "Makefile",
    "uv",
    "Saga & Outbox",
    "Unit of Work",
    "pytest",
    "Vitest",
    "ruff",
    "mypy",
    "Git",
  ],
];

const MARQUEE_STEP_PX = 280;
const MANUAL_SCROLL_PAUSE_MS = 450;

interface MarqueeRowProps {
  items: readonly string[];
  reverse: boolean;
  delayMs: number;
  prevAriaLabel: string;
  nextAriaLabel: string;
}

/**
 * Одна бегущая дорожка с бесшовной автопрокруткой и ручным скроллом
 * (кнопки ← / →, трекпад/колёсико, свайп на тачскрине и перетаскивание мышью).
 */
function MarqueeRow({
  items,
  reverse,
  delayMs,
  prevAriaLabel,
  nextAriaLabel,
}: MarqueeRowProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const manualScrollUntilRef = useRef(0);
  const dragRef = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 0,
  });

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const halfWidth = () => el.scrollWidth / 2;

    // Для обратной дорожки стартуем со второй половины, чтобы сразу был запас для прокрутки влево.
    if (reverse && el.scrollLeft === 0) {
      el.scrollLeft = halfWidth();
    }

    const wrapScroll = () => {
      const half = halfWidth();
      if (half <= 0) return;
      if (el.scrollLeft >= half) {
        el.scrollLeft -= half;
      } else if (el.scrollLeft <= 0 && reverse) {
        el.scrollLeft += half;
      }
    };

    const handleScroll = () => {
      const half = halfWidth();
      if (half <= 0) return;
      if (el.scrollLeft >= half) {
        el.scrollLeft -= half;
      } else if (el.scrollLeft < 1) {
        el.scrollLeft += half;
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });

    const reducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      return () => el.removeEventListener("scroll", handleScroll);
    }

    let rafId = 0;
    let lastTs = performance.now();
    let carry = 0;
    const speedPxPerSec = reverse ? 30 : 36;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.1);
      lastTs = now;

      const isManualScrolling = now < manualScrollUntilRef.current;
      if (!pausedRef.current && !isManualScrolling && !dragRef.current.active) {
        carry += speedPxPerSec * dt;
        const step = Math.trunc(carry);
        if (step !== 0) {
          carry -= step;
          el.scrollLeft += reverse ? -step : step;
          wrapScroll();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", handleScroll);
    };
  }, [reverse]);

  const scrollRow = useCallback((direction: -1 | 1) => {
    const el = rowRef.current;
    if (!el) return;

    const half = el.scrollWidth / 2;
    if (half > 0) {
      if (direction < 0 && el.scrollLeft < MARQUEE_STEP_PX) {
        el.scrollLeft += half;
      } else if (direction > 0 && el.scrollLeft + MARQUEE_STEP_PX >= half) {
        el.scrollLeft -= half;
      }
    }

    manualScrollUntilRef.current = performance.now() + MANUAL_SCROLL_PAUSE_MS;

    const reducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof el.scrollBy === "function") {
      el.scrollBy({
        left: direction * MARQUEE_STEP_PX,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    } else {
      el.scrollLeft += direction * MARQUEE_STEP_PX;
    }
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      const isFocusedInside =
        wrapRef.current !== null &&
        document.activeElement !== null &&
        wrapRef.current.contains(document.activeElement);

      if (!pausedRef.current && !isFocusedInside) return;

      e.preventDefault();
      scrollRow(e.key === "ArrowLeft" ? -1 : 1);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scrollRow]);

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch" || e.button !== 0) return;
    const el = rowRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
    };
    el.setPointerCapture(e.pointerId);
    el.dataset.dragging = "true";
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    const el = rowRef.current;
    if (!el) return;
    const dx = e.clientX - dragRef.current.startX;
    el.scrollLeft = dragRef.current.startScroll - dx;
  }

  function endDrag(e: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    const el = rowRef.current;
    if (!el) return;
    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    delete el.dataset.dragging;
  }

  return (
    <div
      ref={wrapRef}
      className="marquee-row-wrap"
      data-reveal="up"
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
      onPointerEnter={() => {
        pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
      }}
    >
      <button
        type="button"
        className="marquee-nav-btn marquee-nav-btn--prev"
        aria-label={prevAriaLabel}
        onClick={() => scrollRow(-1)}
      >
        <span aria-hidden="true">←</span>
      </button>

      <div className="marquee-row-viewport">
        <div
          ref={rowRef}
          className={`marquee-row ${reverse ? "marquee-row--reverse" : ""}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="marquee-track">
            {items.map((tech) => (
              <TechBadge key={`a-${tech}`} tech={tech} />
            ))}
            {items.map((tech) => (
              <TechBadge key={`b-${tech}`} tech={tech} hidden />
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="marquee-nav-btn marquee-nav-btn--next"
        aria-label={nextAriaLabel}
        onClick={() => scrollRow(1)}
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}

/**
 * Бегущие разнонаправленные дорожки со всеми технологиями стека.
 * Дублирует элементы в каждой дорожке для бесшовного бесконечного цикла.
 */
export function TechMarquee({
  ariaLabel,
  prevAriaLabel,
  nextAriaLabel,
}: TechMarqueeProps) {
  return (
    <section className="marquee-section" aria-label={ariaLabel}>
      <div className="marquee-stack">
        {TECH_ROWS.map((items, rowIdx) => (
          <MarqueeRow
            key={rowIdx}
            items={items}
            reverse={rowIdx % 2 === 1}
            delayMs={rowIdx * 90}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
          />
        ))}
      </div>
    </section>
  );
}
