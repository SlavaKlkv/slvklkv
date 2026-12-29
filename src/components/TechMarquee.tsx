import { type CSSProperties, useMemo } from "react";
import {
  siApachekafka,
  siCaddy,
  siCelery,
  siCss,
  siDjango,
  siDocker,
  siElectron,
  siFastapi,
  siFlask,
  siGit,
  siGithubactions,
  siGoogledrive,
  siGooglegemini,
  siGrafana,
  siGunicorn,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLanggraph,
  siLinux,
  siModelcontextprotocol,
  siNginx,
  siOllama,
  siOpenapiinitiative,
  siOpenrouter,
  siPostgresql,
  siPrometheus,
  siPydantic,
  siPytest,
  siPython,
  siQdrant,
  siReact,
  siRedis,
  siRuff,
  siSqlalchemy,
  siSqlite,
  siTelegram,
  siTypescript,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons";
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

interface TechBrand {
  color: string | null;
  icon?: SimpleIcon;
}

/**
 * Сопоставление технологии с её узнаваемой SVG-иконкой и брендовым цветом для hover.
 * Для общих концепций без бренда возвращает пустой объект (нейтральный бейдж).
 */
const TECH_BRAND_RULES: ReadonlyArray<[RegExp, TechBrand]> = [
  [/\breact\b/i, { color: "#61dafb", icon: siReact }],
  [/typescript/i, { color: "#3178c6", icon: siTypescript }],
  [/javascript/i, { color: "#f7df1e", icon: siJavascript }],
  [/html5/i, { color: "#e34f26", icon: siHtml5 }],
  [/css3/i, { color: "#2965f1", icon: siCss }],
  [/\bvite\b/i, { color: "#646cff", icon: siVite }],
  [/electron/i, { color: "#47848f", icon: siElectron }],
  [/telegram|telethon/i, { color: "#26a5e4", icon: siTelegram }],
  [/fastapi/i, { color: "#009688", icon: siFastapi }],
  [/django|\bdrf\b/i, { color: "#44b78b", icon: siDjango }],
  [/flask/i, { color: "#3babc3", icon: siFlask }],
  [/pydantic/i, { color: "#e92063", icon: siPydantic }],
  [/python|asyncio/i, { color: "#3776ab", icon: siPython }],
  [/postgres/i, { color: "#4169e1", icon: siPostgresql }],
  [/qdrant/i, { color: "#dc244c", icon: siQdrant }],
  [/redis/i, { color: "#dc382d", icon: siRedis }],
  [/sqlite/i, { color: "#0f80cc", icon: siSqlite }],
  [/sqlalchemy/i, { color: "#d71f00", icon: siSqlalchemy }],
  [/celery/i, { color: "#37814a", icon: siCelery }],
  [/kafka/i, { color: null, icon: siApachekafka }],
  [/langgraph/i, { color: "#2dd4bf", icon: siLanggraph }],
  [/ollama/i, { color: null, icon: siOllama }],
  [/gemini/i, { color: "#4285f4", icon: siGooglegemini }],
  [/openrouter/i, { color: "#6366f1", icon: siOpenrouter }],
  [/vllm/i, { color: "#f59e0b" }],
  [/tesseract/i, { color: "#3b82f6" }],
  [/\bmcp\b/i, { color: "#8b5cf6", icon: siModelcontextprotocol }],
  [/\brag\b|retrieval|multimodal|\bllm\b/i, { color: "#8b5cf6" }],
  [/google drive/i, { color: "#34a853", icon: siGoogledrive }],
  [/docker/i, { color: "#2496ed", icon: siDocker }],
  [/nginx/i, { color: "#009639", icon: siNginx }],
  [/caddy/i, { color: "#1f88c0", icon: siCaddy }],
  [/uvicorn|gunicorn/i, { color: "#499848", icon: siGunicorn }],
  [/linux/i, { color: "#eab308", icon: siLinux }],
  [/github actions/i, { color: "#2088ff", icon: siGithubactions }],
  [/prometheus/i, { color: "#e6522c", icon: siPrometheus }],
  [/grafana/i, { color: "#f46800", icon: siGrafana }],
  [/pytest/i, { color: "#0a9edc", icon: siPytest }],
  [/vitest/i, { color: "#84cc16", icon: siVitest }],
  [/ruff/i, { color: "#a855f7", icon: siRuff }],
  [/mypy/i, { color: "#2a6db2" }],
  [/\bgit\b|github/i, { color: "#f05032", icon: siGit }],
  [/openapi|rest/i, { color: "#6ba539", icon: siOpenapiinitiative }],
  [/oauth|jwt/i, { color: "#d63aff", icon: siJsonwebtokens }],
];

function getTechBrand(tech: string): TechBrand {
  for (const [pattern, brand] of TECH_BRAND_RULES) {
    if (pattern.test(tech)) return brand;
  }
  return { color: null };
}

function renderBadge(tech: string, keyPrefix: string, hidden?: boolean) {
  const brand = getTechBrand(tech);
  return (
    <span
      key={`${keyPrefix}-${tech}`}
      className="marquee-badge"
      data-branded={brand.color ? "true" : undefined}
      style={
        brand.color
          ? ({ "--badge-color": brand.color } as CSSProperties)
          : undefined
      }
      aria-hidden={hidden || undefined}
    >
      {brand.icon && (
        <svg
          className="marquee-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path d={brand.icon.path} />
        </svg>
      )}
      {tech}
    </span>
  );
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
              {items.map((tech) => renderBadge(tech, "a"))}
              {items.map((tech) => renderBadge(tech, "b", true))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
