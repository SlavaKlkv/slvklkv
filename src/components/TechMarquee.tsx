import type { CSSProperties } from "react";
import { TechBadge } from "./TechBadge";

interface TechMarqueeProps {
  ariaLabel: string;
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

/**
 * Бегущие разнонаправленные дорожки со всеми технологиями стека.
 * Дублирует элементы в каждой дорожке для бесшовного бесконечного цикла.
 */
export function TechMarquee({ ariaLabel }: TechMarqueeProps) {
  return (
    <section className="marquee-section" aria-label={ariaLabel}>
      <div className="marquee-stack">
        {TECH_ROWS.map((items, rowIdx) => (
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
