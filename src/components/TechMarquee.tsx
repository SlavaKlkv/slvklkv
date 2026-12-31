import { type CSSProperties, useMemo } from "react";
import type { CaseStudyItem } from "../data/portfolio";
import { TechBadge } from "./TechBadge";

interface TechMarqueeProps {
  cases: CaseStudyItem[];
  ariaLabel: string;
}

const EXTRA_TECH = [
  "React 19",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Vite",
  "Electron",
  "Telegram Mini Apps",
  "Python",
  "FastAPI",
  "Django",
  "DRF",
  "Flask",
  "Pydantic",
  "REST / OpenAPI",
  "WebSocket",
  "OAuth 2.0",
  "JWT",
  "PostgreSQL",
  "Qdrant",
  "Redis",
  "SQLite",
  "SQLAlchemy 2",
  "Alembic",
  "asyncio",
  "Celery",
  "Kafka",
  "LangGraph",
  "MCP",
  "RAG",
  "Hybrid Retrieval",
  "Multimodal AI",
  "Ollama",
  "vLLM",
  "Gemini",
  "OpenRouter",
  "Tesseract OCR",
  "Google Drive API",
  "Telegram Bot API",
  "Telethon",
  "Docker",
  "Docker Compose",
  "Nginx",
  "Caddy",
  "Uvicorn",
  "Gunicorn",
  "Linux / VPS",
  "GitHub Actions",
  "Prometheus",
  "Grafana",
  "systemd",
  "Saga & Outbox",
  "Unit of Work",
  "pytest",
  "Vitest",
  "ruff",
  "mypy",
  "Git",
];

/**
 * Бегущие разнонаправленные дорожки со всеми технологиями стека.
 * Дублирует элементы в каждой дорожке для бесшовного бесконечного цикла.
 */
export function TechMarquee({ cases, ariaLabel }: TechMarqueeProps) {
  const rows = useMemo(() => {
    const unique = new Set<string>(EXTRA_TECH);
    for (const item of cases) {
      for (const tech of item.stack) unique.add(tech);
    }

    const all = Array.from(unique);
    const size = Math.ceil(all.length / 3);
    return [
      all.slice(0, size),
      all.slice(size, size * 2),
      all.slice(size * 2),
    ];
  }, [cases]);

  return (
    <section className="marquee-section" aria-label={ariaLabel}>
      <div className="marquee-stack">
        {rows.map((items, rowIdx) => (
          <div
            key={rowIdx}
            className={`marquee-row ${rowIdx % 2 === 1 ? "marquee-row--reverse" : ""}`}
            data-reveal="up"
            style={{ "--reveal-delay": `${rowIdx * 90}ms` } as CSSProperties}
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
        ))}
      </div>
    </section>
  );
}
