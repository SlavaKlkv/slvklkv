import { useMemo } from "react";
import type {
  ExperienceItem,
  ProjectItem,
  SkillGroup,
} from "../data/portfolio";

interface TechMarqueeProps {
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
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
export function TechMarquee({
  skills,
  experience,
  projects,
  ariaLabel,
}: TechMarqueeProps) {
  const rows = useMemo(() => {
    const unique = new Set<string>(EXTRA_TECH);
    for (const group of skills) {
      for (const item of group.items) unique.add(item);
    }
    for (const exp of experience) {
      for (const tech of exp.stack) unique.add(tech);
    }
    for (const proj of projects) {
      for (const tech of proj.stack) unique.add(tech);
    }

    const all = Array.from(unique);
    const size = Math.ceil(all.length / 3);
    return [
      all.slice(0, size),
      all.slice(size, size * 2),
      all.slice(size * 2),
    ];
  }, [skills, experience, projects]);

  return (
    <section className="marquee-section" aria-label={ariaLabel}>
      <div className="marquee-stack">
        {rows.map((items, rowIdx) => (
          <div
            key={rowIdx}
            className={`marquee-row ${rowIdx % 2 === 1 ? "marquee-row--reverse" : ""}`}
          >
            <div className="marquee-track">
              {items.map((tech) => (
                <span key={`a-${tech}`} className="marquee-badge">
                  <span className="marquee-dot" aria-hidden="true" />
                  {tech}
                </span>
              ))}
              {items.map((tech) => (
                <span
                  key={`b-${tech}`}
                  className="marquee-badge"
                  aria-hidden="true"
                >
                  <span className="marquee-dot" aria-hidden="true" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
