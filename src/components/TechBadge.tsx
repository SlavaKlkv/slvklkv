import type { CSSProperties } from "react";
import {
  siApachekafka,
  siApple,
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
  siGnubash,
  siGooglecloud,
  siGoogledrive,
  siGooglegemini,
  siGrafana,
  siGunicorn,
  siHaproxy,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLangchain,
  siLanggraph,
  siLinux,
  siMantine,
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
  siRabbitmq,
  siRclone,
  siReact,
  siRedis,
  siRender,
  siRuff,
  siSass,
  siSearxng,
  siSqlalchemy,
  siSqlite,
  siSwift,
  siTailscale,
  siTelegram,
  siTypescript,
  siUv,
  siVite,
  siVitest,
  siWoocommerce,
  type SimpleIcon,
} from "simple-icons";

export interface TechBrand {
  color: string | null;
  icon?: SimpleIcon;
}

/**
 * Сопоставление технологии с её узнаваемой SVG-иконкой и брендовым цветом.
 * Для общих концепций без бренда возвращает пустой объект (нейтральный бейдж).
 */
export const TECH_BRAND_RULES: ReadonlyArray<[RegExp, TechBrand]> = [
  [/\breact\b/i, { color: "#61dafb", icon: siReact }],
  [/typescript/i, { color: "#3178c6", icon: siTypescript }],
  [/javascript/i, { color: "#f7df1e", icon: siJavascript }],
  [/\bhtml\d?\b/i, { color: "#e34f26", icon: siHtml5 }],
  [/\bscss\b|sass/i, { color: "#cc6699", icon: siSass }],
  [/\bcss\d?\b/i, { color: "#2965f1", icon: siCss }],
  [/mantine/i, { color: "#339af0", icon: siMantine }],
  [/\bvite\b/i, { color: "#646cff", icon: siVite }],
  [/electron/i, { color: "#47848f", icon: siElectron }],
  [/telegram|telethon|aiogram/i, { color: "#26a5e4", icon: siTelegram }],
  [/\bswift\b/i, { color: "#f05138", icon: siSwift }],
  [/fastapi/i, { color: "#009688", icon: siFastapi }],
  [/django|\bdrf\b/i, { color: "#44b78b", icon: siDjango }],
  [/flask/i, { color: "#3babc3", icon: siFlask }],
  [/pydantic/i, { color: "#e92063", icon: siPydantic }],
  [/python|asyncio|structlog/i, { color: "#3776ab", icon: siPython }],
  [/shell|bash/i, { color: "#4eaa25", icon: siGnubash }],
  [/postgres/i, { color: "#4169e1", icon: siPostgresql }],
  [/qdrant/i, { color: "#dc244c", icon: siQdrant }],
  [/redis/i, { color: "#dc382d", icon: siRedis }],
  [/sqlite/i, { color: "#0f80cc", icon: siSqlite }],
  [/sqlalchemy/i, { color: "#d71f00", icon: siSqlalchemy }],
  [/celery/i, { color: "#37814a", icon: siCelery }],
  [/kafka/i, { color: null, icon: siApachekafka }],
  [/rabbitmq/i, { color: "#ff6600", icon: siRabbitmq }],
  [/langgraph/i, { color: "#2dd4bf", icon: siLanggraph }],
  [/langchain/i, { color: "#1c9c7c", icon: siLangchain }],
  [/\bmlx\b/i, { color: null, icon: siApple }],
  [/ollama/i, { color: null, icon: siOllama }],
  [/gemini/i, { color: "#4285f4", icon: siGooglegemini }],
  [/openrouter/i, { color: "#6366f1", icon: siOpenrouter }],
  [/searxng/i, { color: "#3050ff", icon: siSearxng }],
  [/vllm/i, { color: "#f59e0b" }],
  [/tesseract/i, { color: "#3b82f6" }],
  [/\bmcp\b/i, { color: "#8b5cf6", icon: siModelcontextprotocol }],
  [/\brag\b|retrieval|multimodal|\bllm\b|lora|open webui/i, { color: "#8b5cf6" }],
  [/google drive/i, { color: "#34a853", icon: siGoogledrive }],
  [/woocommerce/i, { color: "#96588a", icon: siWoocommerce }],
  [/yandex/i, { color: "#fc3f1d" }],
  [/docker/i, { color: "#2496ed", icon: siDocker }],
  [/nginx/i, { color: "#009639", icon: siNginx }],
  [/caddy/i, { color: "#1f88c0", icon: siCaddy }],
  [/haproxy/i, { color: "#106da9", icon: siHaproxy }],
  [/tailscale/i, { color: null, icon: siTailscale }],
  [/rclone/i, { color: "#3f88c5", icon: siRclone }],
  [/google cloud/i, { color: "#4285f4", icon: siGooglecloud }],
  [/\brender\b/i, { color: null, icon: siRender }],
  [/uvicorn|gunicorn/i, { color: "#499848", icon: siGunicorn }],
  [/linux/i, { color: "#eab308", icon: siLinux }],
  [/github actions/i, { color: "#2088ff", icon: siGithubactions }],
  [/prometheus/i, { color: "#e6522c", icon: siPrometheus }],
  [/grafana/i, { color: "#f46800", icon: siGrafana }],
  [/\buv\b/i, { color: "#de5fe9", icon: siUv }],
  [/pytest/i, { color: "#0a9edc", icon: siPytest }],
  [/vitest/i, { color: "#84cc16", icon: siVitest }],
  [/ruff/i, { color: "#a855f7", icon: siRuff }],
  [/mypy/i, { color: "#2a6db2" }],
  [/\bgit\b|github/i, { color: "#f05032", icon: siGit }],
  [/openapi|rest|keitaro/i, { color: "#6ba539", icon: siOpenapiinitiative }],
  [/oauth|jwt/i, { color: "#d63aff", icon: siJsonwebtokens }],
];

export function getTechBrand(tech: string): TechBrand {
  for (const [pattern, brand] of TECH_BRAND_RULES) {
    if (pattern.test(tech)) return brand;
  }
  return { color: null };
}

interface TechBadgeProps {
  tech: string;
  compact?: boolean;
  hidden?: boolean;
}

/**
 * Единый бейдж технологии с деликатной брендовой подсветкой в покое
 * и полным раскрытием цвета при наведении (используется в TechMarquee и карточках кейсов).
 */
export function TechBadge({ tech, compact, hidden }: TechBadgeProps) {
  const brand = getTechBrand(tech);
  return (
    <span
      className={`marquee-badge ${compact ? "marquee-badge--compact" : ""}`}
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
