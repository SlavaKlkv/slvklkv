export type ProjectCategory = "all" | "live" | "fullstack" | "ai" | "backend";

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
  tagline: string;
  category: Exclude<ProjectCategory, "all" | "live">;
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
  role: "Fullstack-разработчик",
  location: "Москва / Удалённо",
  availability: "Открыт к предложениям",
  english: "Английский B1–B2",
  summary:
    "Собираю веб-приложения и AI-продукты под ключ: от интерфейсов на React и TypeScript до backend-сервисов на Python (FastAPI, Django), Telegram Mini Apps, Electron и стабильной работы в production.",
  resumeUrl:
    "https://drive.google.com/file/d/1LBYYDG3nv1DfGf4RbDy3wMyEyvJz0sVp/view?usp=drive_link",
  githubUrl: "https://github.com/SlavaKlkv",
  telegramUrl: "https://t.me/knvJzx",
  telegramHandle: "@knvJzx",
  metrics: [
    { value: "2× быстрее", label: "ускорение RAG-пайплайна (16.9s → 8.1s)" },
    { value: "10+ систем", label: "веб-сервисы, Mini Apps, Electron, API" },
    { value: "End-to-End", label: "от UI и API до Docker и VPS в проде" },
    { value: "3 live-демо", label: "работающие продукты с открытым кодом" },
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
      "Корпоративный веб-сервис и Telegram-бот для поиска по внутренним документам с проверяемыми источниками, индексацией Google Drive и OCR.",
    stack: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Qdrant",
      "SQLAlchemy 2",
      "Celery",
      "Google Drive API",
      "Tesseract OCR",
      "Docker Compose",
    ],
    highlights: [
      "Реализовал продукт end-to-end: веб-интерфейс и Telegram-бот поверх FastAPI, асинхронной индексации документов и векторного поиска в Qdrant со ссылками на источники.",
      "Настроил синхронизацию с Google Drive и парсинг Docs, Sheets, Slides, PDF, DOCX, XLSX, PPTX, Markdown и CSV, а также OCR русскоязычных сканов и изображений.",
      "Внедрил двухступенчатую дедупликацию по контрольной сумме и эмбеддингам с маршрутизацией близких редакций на ручную проверку.",
      "Оптимизировал маршрутизацию простых запросов на быструю модель — среднее время ответа снизилось с 16,9 до 8,1 с на локальном бенчмарке.",
      "Настроил production-инфраструктуру на VPS: лимиты CPU/RAM, healthchecks, автоперезапуск контейнеров и уведомления об инцидентах.",
    ],
  },
  {
    id: "ai-automation-platform",
    title: "AI Automation Platform",
    period: "Сентябрь 2025 — Октябрь 2026 · 1 год 2 мес.",
    summary:
      "Кроссплатформенная AI-система: десктопное приложение на Electron + React и backend на FastAPI для мультимодальной обработки изображений и агентного анализа инцидентов.",
    team: "Команда: 2 backend-разработчика, frontend-разработчик, дизайнер",
    stack: [
      "React",
      "TypeScript",
      "Electron",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy 2",
      "LangGraph",
      "MCP",
      "Ollama",
      "vLLM",
      "Prometheus",
      "Grafana",
    ],
    highlights: [
      "Спроектировал API-контракты и backend-архитектуру на FastAPI для клиентских приложений: REST API, типизированные схемы, хранение состояния и фоновые задачи.",
      "Участвовал в разработке десктопного клиента на Electron и React и связал его с мультимодальным pipeline генерации метаданных под Adobe Stock, Shutterstock и Getty Images с экспортом в CSV/IPTC.",
      "Интегрировал локальные и облачные LLM (Ollama, vLLM, Gemini, OpenRouter) с fallback, cooldown, обработкой rate limits и ограничением параллелизма.",
      "Реализовал локальный inference с определением оборудования, профилями LIGHT/STANDARD/PERFORMANCE и кольцевым fallback между Qwen, Gemma и Llama.",
      "Создал agentic workflow на LangGraph с tool calling, MCP-интеграциями (мониторинг, код, база знаний, issue-tracker) и human-in-the-loop подтверждением операций записи.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "photo-metadata-ai",
    name: "photo_metadata_ai",
    tagline: "Десктопное приложение для фотостоков",
    category: "fullstack",
    featured: true,
    description:
      "Десктопное приложение на Electron, React и Python: AI генерирует метаданные фотографий под требования фотостоков, вшивает IPTC в файлы и выгружает CSV.",
    stack: ["Electron", "React", "TypeScript", "Python", "Multimodal AI"],
    repoUrl: "https://github.com/SlavaKlkv/photo_metadata_ai",
    liveUrl: "https://slavaklkv.github.io/photo_metadata_ai/landing/",
  },
  {
    id: "marketplace-autolisting",
    name: "marketplace-autolisting",
    tagline: "Telegram Mini App для маркетплейсов",
    category: "fullstack",
    featured: true,
    description:
      "Fullstack-платформа с Telegram Mini App и FastAPI для подготовки и публикации товарных карточек на маркетплейсы из сообщений и файлов.",
    stack: ["Telegram Mini App", "React", "Python", "FastAPI", "LLM"],
    repoUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
    liveUrl: "https://mp-autolisting.slvklkv.com",
  },
  {
    id: "agency-leads-crm",
    name: "agency_leads_crm",
    tagline: "Веб-CRM для заявок агентства",
    category: "fullstack",
    featured: true,
    description:
      "Веб-CRM для заявок агентства на FastAPI и PostgreSQL: интерфейс управления лидами, приём заявок из Telegram Bot API и личных сообщений через Telethon.",
    stack: ["Web UI", "FastAPI", "PostgreSQL", "Telegram Bot API", "Telethon"],
    repoUrl: "https://github.com/SlavaKlkv/agency_leads_crm",
    liveUrl: "https://agency-leads-crm.onrender.com",
  },
  {
    id: "foodgram",
    name: "foodgram",
    tagline: "Веб-сервис кулинарных рецептов",
    category: "fullstack",
    description:
      "Веб-приложение для публикации кулинарных рецептов на React и Django REST Framework с Docker Compose, Nginx и автоматическим деплоем через GitHub Actions.",
    stack: ["React", "DRF", "PostgreSQL", "Docker Compose", "Nginx"],
    repoUrl: "https://github.com/SlavaKlkv/foodgram",
  },
  {
    id: "keitaro-campaign-manager",
    name: "keitaro-campaign-manager",
    tagline: "Панель управления рекламными кампаниями",
    category: "fullstack",
    description:
      "Веб-сервис для создания рекламных кампаний и управления потоками и долями офферов в трекере Keitaro через Admin API v1.",
    stack: ["Web UI", "Python", "FastAPI", "REST API", "Docker"],
    repoUrl: "https://github.com/SlavaKlkv/keitaro-campaign-manager",
  },
  {
    id: "local-knowledge-rag",
    name: "local_knowledge_rag",
    tagline: "Локальная RAG-платформа с веб-UI",
    category: "ai",
    featured: true,
    description:
      "Локальная RAG-платформа с веб-интерфейсом: поиск по внутренним документам, гибридный retrieval, ответы со ссылками на источники и честный отказ.",
    stack: ["Web UI", "Python", "FastAPI", "Qdrant", "Docker"],
    repoUrl: "https://github.com/SlavaKlkv/local_knowledge_rag",
  },
  {
    id: "ai-operations-agent",
    name: "ai_operations_agent",
    tagline: "Агентный анализ инцидентов",
    category: "ai",
    featured: true,
    description:
      "Агентный анализ инцидентов для backend-сервисов: workflow на LangGraph, веб-панель, интеграции через MCP и операции записи с подтверждением человеком.",
    stack: ["Python", "FastAPI", "LangGraph", "MCP", "Prometheus"],
    repoUrl: "https://github.com/SlavaKlkv/ai_operations_agent",
  },
  {
    id: "microservices",
    name: "microservices",
    tagline: "Event-driven система заказов",
    category: "backend",
    featured: true,
    description:
      "Микросервисная система заказов: 4 сервиса на FastAPI и Kafka с Saga-хореографией, transactional outbox, идемпотентностью, DLQ и мониторингом.",
    stack: ["FastAPI", "Kafka", "PostgreSQL", "Prometheus", "Grafana"],
    repoUrl: "https://github.com/SlavaKlkv/microservices",
  },
  {
    id: "payments",
    name: "payments",
    tagline: "Платёжный сервис с Unit of Work",
    category: "backend",
    description:
      "Сервис платежей по заказу на FastAPI и SQLAlchemy 2: многослойная архитектура, Unit of Work, несколько платежей на заказ, возвраты и внешний банковский API.",
    stack: ["FastAPI", "SQLAlchemy 2", "PostgreSQL", "Unit of Work"],
    repoUrl: "https://github.com/SlavaKlkv/payments",
  },
  {
    id: "wallet",
    name: "wallet",
    tagline: "Конкурентный REST API кошелька",
    category: "backend",
    description:
      "REST API кошелька на Django и DRF: пополнение, снятие и баланс с блокировкой строки в PostgreSQL на параллельных запросах.",
    stack: ["Django", "DRF", "PostgreSQL", "Docker"],
    repoUrl: "https://github.com/SlavaKlkv/wallet",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend и интерфейсы",
    items: [
      "React 19",
      "TypeScript",
      "JavaScript",
      "HTML5 / CSS3",
      "Vite",
      "Electron",
      "Telegram Mini Apps",
      "Адаптивная вёрстка / UI",
    ],
  },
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
    id: "architecture",
    title: "Архитектура и качество",
    items: [
      "Микросервисы / Kafka",
      "Saga & Outbox",
      "Unit of Work",
      "pytest / Vitest",
      "ruff / mypy",
      "Code Review",
      "Git / GitHub",
      "Telegram Bot API / Telethon",
    ],
  },
];
