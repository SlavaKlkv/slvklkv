export type ProjectCategory = "all" | "ai" | "backend" | "infra";

export interface ExperienceItem {
  id: string;
  title: string;
  period: string;
  summary: string;
  team?: string;
  stack: string[];
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, "all">;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  brand: "slvklkv",
  name: "Вячеслав Куликов",
  role: "Python Backend & AI Engineer",
  location: "Москва",
  english: "Английский B1–B2",
  summary:
    "Проектирую и разрабатываю backend-сервисы, REST API, распределённые системы и AI-решения на базе LLM, RAG, мультимодальных моделей и агентных workflow. Уделяю внимание архитектуре, надёжности, тестируемости и сопровождению серверной инфраструктуры.",
  resumeUrl:
    "https://drive.google.com/file/d/1LBYYDG3nv1DfGf4RbDy3wMyEyvJz0sVp/view?usp=drive_link",
  githubUrl: "https://github.com/SlavaKlkv",
  telegramUrl: "https://t.me/knvJzx",
  telegramHandle: "@knvJzx",
  metrics: [
    { value: "16.9s → 8.1s", label: "ускорение RAG-пайплайна" },
    { value: "LLM + RAG", label: "Ollama, vLLM, Gemini, Qdrant" },
    { value: "Event-Driven", label: "FastAPI, Kafka, Saga, Outbox" },
    { value: "Production VPS", label: "Docker, Nginx/Caddy, CI/CD" },
  ],
  education: [
    {
      title: "Профессиональная переподготовка — Python-разработчик",
      year: "2025",
    },
    {
      title: "Государственный университет управления (ГУУ), бакалавр",
      year: "2017",
    },
  ],
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "enterprise-docs-assistant",
    title: "Enterprise Docs Assistant",
    period: "Ноябрь 2026 — настоящее время",
    summary:
      "Корпоративный RAG-ассистент для поиска по внутренним документам с проверяемыми источниками, веб-интерфейсом и Telegram-ботом.",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Qdrant",
      "SQLAlchemy 2",
      "Alembic",
      "Celery",
      "Google Drive API",
      "Tesseract OCR",
      "Router AI",
      "Docker Compose",
    ],
    highlights: [
      "Реализовал RAG-пайплайн без фреймворков оркестрации: парсинг и чанкинг документов, векторный поиск в Qdrant, сборка контекста и ответы со ссылками на источники.",
      "Настроил синхронизацию с Google Drive и индексацию Docs, Sheets, Slides, PDF, DOCX, XLSX, PPTX, Markdown и CSV, а также OCR русскоязычных сканов и изображений.",
      "Внедрил двухступенчатую дедупликацию по контрольной сумме и эмбеддингам с маршрутизацией близких редакций на ручную проверку.",
      "Оптимизировал маршрутизацию простых запросов на быструю модель — среднее время ответа снизилось с 16,9 до 8,1 с на локальном бенчмарке.",
      "Настроил защиту сервиса на VPS: лимиты CPU/RAM, healthchecks, автоперезапуск контейнеров и уведомления об инцидентах с приоритетом доступности SSH.",
    ],
  },
  {
    id: "ai-automation-platform",
    title: "AI Automation Platform",
    period: "Сентябрь 2025 — Октябрь 2026 · 1 год 2 мес.",
    summary:
      "AI-платформа на локальных и облачных LLM для мультимодальной обработки изображений и агентного анализа инцидентов в backend-сервисах.",
    team: "Команда: 2 backend-разработчика, frontend-разработчик, дизайнер",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy 2",
      "LangGraph",
      "MCP",
      "Ollama",
      "vLLM",
      "Gemini",
      "OpenRouter",
      "Prometheus",
      "Grafana",
      "Electron",
      "React",
    ],
    highlights: [
      "Спроектировал backend-архитектуру на FastAPI: REST API, типизированные модели данных, хранение состояния, асинхронные и фоновые процессы.",
      "Разработал мультимодальный pipeline обработки изображений: AI-генерация и валидация метаданных под Adobe Stock, Shutterstock и Getty Images, экспорт в CSV/IPTC.",
      "Интегрировал локальные и облачные LLM (Ollama, vLLM, Gemini, OpenRouter) с fallback, cooldown, обработкой rate limits и ограничением параллелизма.",
      "Реализовал локальный inference с определением оборудования, профилями LIGHT/STANDARD/PERFORMANCE и кольцевым fallback между Qwen, Gemma и Llama.",
      "Создал agentic workflow на LangGraph с tool calling, MCP-интеграциями (мониторинг, код, база знаний, issue-tracker) и human-in-the-loop подтверждением операций записи.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-operations-agent",
    name: "ai_operations_agent",
    category: "ai",
    featured: true,
    description:
      "Агентный анализ инцидентов для backend-сервисов: workflow на LangGraph, интеграции через MCP, вызов инструментов и операции записи с подтверждением человеком.",
    stack: ["Python", "FastAPI", "LangGraph", "MCP", "Prometheus"],
    repoUrl: "https://github.com/SlavaKlkv/ai_operations_agent",
  },
  {
    id: "local-knowledge-rag",
    name: "local_knowledge_rag",
    category: "ai",
    featured: true,
    description:
      "Локальная RAG-платформа с веб-интерфейсом: поиск по внутренним документам, гибридный retrieval, ответы со ссылками на источники и честный отказ.",
    stack: ["Python", "FastAPI", "Qdrant", "RAG", "Docker"],
    repoUrl: "https://github.com/SlavaKlkv/local_knowledge_rag",
  },
  {
    id: "photo-metadata-ai",
    name: "photo_metadata_ai",
    category: "ai",
    featured: true,
    description:
      "Десктопное приложение на Electron и Python: AI генерирует метаданные фотографий под требования фотостоков, вшивает IPTC в файлы и выгружает CSV.",
    stack: ["Python", "Multimodal AI", "Electron", "React", "IPTC"],
    repoUrl: "https://github.com/SlavaKlkv/photo_metadata_ai",
    liveUrl: "https://slavaklkv.github.io/photo_metadata_ai/landing/",
  },
  {
    id: "marketplace-autolisting",
    name: "marketplace-autolisting",
    category: "ai",
    featured: true,
    description:
      "AI-платформа для подготовки и публикации товарных карточек для маркетплейсов из сообщений и файлов в Telegram-чате и Mini App.",
    stack: ["Python", "FastAPI", "LLM", "Telegram Mini App"],
    repoUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
    liveUrl: "https://mp-autolisting.slvklkv.com",
  },
  {
    id: "microservices",
    name: "microservices",
    category: "backend",
    featured: true,
    description:
      "Микросервисная система заказов: 4 сервиса на FastAPI и Kafka с Saga-хореографией, transactional outbox, идемпотентностью, DLQ и мониторингом.",
    stack: ["FastAPI", "Kafka", "PostgreSQL", "Prometheus", "Grafana"],
    repoUrl: "https://github.com/SlavaKlkv/microservices",
  },
  {
    id: "agency-leads-crm",
    name: "agency_leads_crm",
    category: "backend",
    description:
      "CRM для заявок агентства на FastAPI и PostgreSQL: веб-интерфейс управления лидами, приём заявок из Telegram Bot API и личных сообщений через Telethon.",
    stack: ["FastAPI", "PostgreSQL", "Telegram Bot API", "Telethon"],
    repoUrl: "https://github.com/SlavaKlkv/agency_leads_crm",
    liveUrl: "https://agency-leads-crm.onrender.com",
  },
  {
    id: "payments",
    name: "payments",
    category: "backend",
    description:
      "Сервис платежей по заказу на FastAPI и SQLAlchemy 2: многослойная архитектура, Unit of Work, несколько платежей на заказ, возвраты и внешний банковский API.",
    stack: ["FastAPI", "SQLAlchemy 2", "PostgreSQL", "Unit of Work"],
    repoUrl: "https://github.com/SlavaKlkv/payments",
  },
  {
    id: "keitaro-campaign-manager",
    name: "keitaro-campaign-manager",
    category: "infra",
    description:
      "Веб-сервис для создания рекламных кампаний и управления потоками и долями офферов в трекере Keitaro через Admin API v1.",
    stack: ["Python", "FastAPI", "REST API", "Docker"],
    repoUrl: "https://github.com/SlavaKlkv/keitaro-campaign-manager",
  },
  {
    id: "wallet",
    name: "wallet",
    category: "backend",
    description:
      "REST API кошелька на Django и DRF: пополнение, снятие и баланс с блокировкой строки в PostgreSQL на параллельных запросах.",
    stack: ["Django", "DRF", "PostgreSQL", "Docker"],
    repoUrl: "https://github.com/SlavaKlkv/wallet",
  },
  {
    id: "foodgram",
    name: "foodgram",
    category: "infra",
    description:
      "Сервис публикации кулинарных рецептов на Django REST Framework и React с Docker Compose и автоматическим деплоем через GitHub Actions.",
    stack: ["DRF", "React", "Docker Compose", "GitHub Actions", "Nginx"],
    repoUrl: "https://github.com/SlavaKlkv/foodgram",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend и API",
    items: [
      "Python",
      "FastAPI",
      "Django / DRF",
      "Flask",
      "Pydantic",
      "REST / OpenAPI",
      "WebSocket",
      "OAuth 2.0 / JWT",
    ],
  },
  {
    id: "ai",
    title: "AI и автоматизация",
    items: [
      "LLM & Multimodal",
      "RAG & Hybrid Retrieval",
      "LangGraph",
      "MCP & Tool Calling",
      "Human-in-the-loop",
      "Ollama & vLLM",
      "Gemini & OpenRouter",
      "Tesseract OCR",
    ],
  },
  {
    id: "architecture",
    title: "Архитектура и интеграции",
    items: [
      "Микросервисы",
      "Event-Driven / Kafka",
      "Saga-хореография",
      "Transactional Outbox",
      "Unit of Work",
      "Идемпотентность",
      "Telegram Bot API / Telethon",
      "Google Drive API",
    ],
  },
  {
    id: "data",
    title: "Базы данных и асинхронность",
    items: [
      "PostgreSQL",
      "Qdrant",
      "Redis",
      "SQLite",
      "SQLAlchemy 2",
      "Alembic",
      "asyncio",
      "Celery",
    ],
  },
  {
    id: "devops",
    title: "Инфраструктура и DevOps",
    items: [
      "Linux / VPS",
      "Docker & Compose",
      "Nginx / Caddy",
      "Uvicorn / Gunicorn",
      "GitHub Actions CI/CD",
      "Prometheus & Grafana",
      "systemd / UFW",
      "Backup / Restore",
    ],
  },
  {
    id: "quality",
    title: "Качество и интерфейсы",
    items: [
      "pytest / unittest",
      "ruff / mypy",
      "Structlog",
      "Code Review",
      "React / TypeScript",
      "Electron",
      "Git / GitHub",
      "Agile",
    ],
  },
];
