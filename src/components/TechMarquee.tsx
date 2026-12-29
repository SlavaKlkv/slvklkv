import { type CSSProperties, useMemo } from "react";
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
 * Сопоставление технологии с её узнаваемым брендовым цветом.
 * Для общих концепций и монохромных брендов возвращает null (нейтральный бейдж).
 */
const TECH_BRAND_RULES: ReadonlyArray<[RegExp, string]> = [
  [/\breact\b/i, "#61dafb"],
  [/typescript/i, "#3178c6"],
  [/javascript/i, "#f7df1e"],
  [/html5/i, "#e34f26"],
  [/css3/i, "#2965f1"],
  [/\bvite\b/i, "#646cff"],
  [/electron/i, "#47848f"],
  [/telegram|telethon/i, "#26a5e4"],
  [/fastapi/i, "#009688"],
  [/django|\bdrf\b/i, "#44b78b"],
  [/pydantic/i, "#e92063"],
  [/python|asyncio/i, "#3776ab"],
  [/postgres/i, "#4169e1"],
  [/qdrant/i, "#dc244c"],
  [/redis/i, "#dc382d"],
  [/sqlite/i, "#0f80cc"],
  [/sqlalchemy/i, "#d71f00"],
  [/celery/i, "#37814a"],
  [/langgraph/i, "#2dd4bf"],
  [/gemini/i, "#4285f4"],
  [/openrouter/i, "#6366f1"],
  [/vllm/i, "#f59e0b"],
  [/tesseract/i, "#3b82f6"],
  [/\bmcp\b|\brag\b|retrieval|multimodal|\bllm\b/i, "#8b5cf6"],
  [/google drive/i, "#34a853"],
  [/docker/i, "#2496ed"],
  [/nginx/i, "#009639"],
  [/caddy/i, "#1f88c0"],
  [/uvicorn|gunicorn/i, "#499848"],
  [/linux/i, "#eab308"],
  [/github actions/i, "#2088ff"],
  [/prometheus/i, "#e6522c"],
  [/grafana/i, "#f46800"],
  [/pytest/i, "#0a9edc"],
  [/vitest/i, "#84cc16"],
  [/ruff/i, "#a855f7"],
  [/mypy/i, "#2a6db2"],
  [/\bgit\b|github/i, "#f05032"],
  [/openapi|rest/i, "#6ba539"],
  [/oauth|jwt/i, "#d63aff"],
];

function getTechBrandColor(tech: string): string | null {
  for (const [pattern, color] of TECH_BRAND_RULES) {
    if (pattern.test(tech)) return color;
  }
  return null;
}

function getBadgeProps(tech: string): {
  "data-branded"?: "true";
  style?: CSSProperties;
} {
  const color = getTechBrandColor(tech);
  if (!color) return {};
  return {
    "data-branded": "true",
    style: { "--badge-color": color } as CSSProperties,
  };
}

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
                <span
                  key={`a-${tech}`}
                  className="marquee-badge"
                  {...getBadgeProps(tech)}
                >
                  {tech}
                </span>
              ))}
              {items.map((tech) => (
                <span
                  key={`b-${tech}`}
                  className="marquee-badge"
                  {...getBadgeProps(tech)}
                  aria-hidden="true"
                >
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
