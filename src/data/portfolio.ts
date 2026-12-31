import type { Locale } from "../i18n/locale";

export type ProjectCategory = "all" | "live" | "fullstack" | "ai" | "backend";

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProfileData {
  brand: string;
  name: string;
  role: string;
  roleParts: readonly [string, string];
  location: string;
  english: string;
  summary: string;
  resumeUrl: string;
  githubUrl: string;
  telegramUrl: string;
  telegramHandle: string;
  email: string;
  metrics: MetricItem[];
}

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

export interface UiStrings {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    toTopAria: string;
    navAria: string;
    mobileNavAria: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
  };
  theme: {
    groupAria: string;
    dark: string;
    light: string;
    system: string;
  };
  lang: {
    groupAria: string;
  };
  hero: {
    telegramCta: string;
    resumeCta: string;
    githubCta: string;
  };
  experience: {
    kicker: string;
    title: string;
  };
  projects: {
    kicker: string;
    title: string;
    showAll: string;
    showLess: string;
    filterAria: string;
    categories: Record<ProjectCategory, string>;
    shownCountPrefix: string;
    liveLink: string;
    liveAriaPrefix: string;
    codeLink: string;
    codeAriaPrefix: string;
    codeAriaSuffix: string;
  };
  skills: {
    kicker: string;
    title: string;
  };
  contact: {
    kicker: string;
    title: string;
    directTitle: string;
    directDesc: string;
    telegramCta: string;
    copyPrefix: string;
    copiedLabel: string;
    resumeCta: string;
  };
}

export interface PortfolioContent {
  ui: UiStrings;
  profile: ProfileData;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
}

const SHARED_LINKS = {
  brand: "slvklkv",
  resumeUrl:
    "https://drive.google.com/file/d/1LBYYDG3nv1DfGf4RbDy3wMyEyvJz0sVp/view?usp=drive_link",
  githubUrl: "https://github.com/SlavaKlkv",
  telegramUrl: "https://t.me/knvJzx",
  telegramHandle: "@knvJzx",
  email: "slava_kulikov@outlook.com",
} as const;

const RU_CONTENT: PortfolioContent = {
  ui: {
    meta: {
      title: "Вячеслав Куликов — FullStack-разработчик & AI-инженер",
      description:
        "Портфолио Вячеслава Куликова (SlavaKlkv): FullStack-разработчик & AI-инженер — React, TypeScript, Python, FastAPI, LLM/RAG-системы, AI-агенты (LangGraph, MCP), Telegram Mini Apps, Electron и production-инфраструктура.",
    },
    skipToContent: "Перейти к основному содержимому",
    nav: {
      toTopAria: "Наверх",
      navAria: "Навигация по разделам",
      mobileNavAria: "Мобильная навигация по разделам",
      experience: "Опыт",
      projects: "Проекты",
      skills: "Навыки",
      contact: "Контакты",
    },
    theme: {
      groupAria: "Тема оформления",
      dark: "Тёмная тема",
      light: "Светлая тема",
      system: "Системная тема",
    },
    lang: {
      groupAria: "Язык интерфейса",
    },
    hero: {
      telegramCta: "Написать в Telegram",
      resumeCta: "Резюме",
      githubCta: "GitHub",
    },
    experience: {
      kicker: "Коммерческий и проектный опыт",
      title: "Ключевые системы",
    },
    projects: {
      kicker: "GitHub · SlavaKlkv",
      title: "Проекты, которые можно открыть",
      showAll: "Все проекты",
      showLess: "Свернуть проекты",
      filterAria: "Фильтр проектов",
      categories: {
        all: "Избранное",
        live: "С демо",
        fullstack: "Fullstack и UI",
        ai: "AI и агенты",
        backend: "Backend",
      },
      shownCountPrefix: "Показано проектов:",
      liveLink: "Live",
      liveAriaPrefix: "Открыть демо",
      codeLink: "Code",
      codeAriaPrefix: "Исходный код",
      codeAriaSuffix: "на GitHub",
    },
    skills: {
      kicker: "Стек и компетенции",
      title: "Навыки и технологии",
    },
    contact: {
      kicker: "Прямая связь",
      title: "Контакты",
      directTitle: "Связаться напрямую",
      directDesc:
        "Рассматриваю full-time (удалённо / гибрид в Москве) и проектные задачи на стыке FullStack-разработки (React / TypeScript + Python / FastAPI) и AI Engineering (LLM, RAG, AI-агенты).",
      telegramCta: "Написать в Telegram",
      copyPrefix: "Копировать",
      copiedLabel: "Скопировано ✓",
      resumeCta: "Резюме",
    },
  },
  profile: {
    ...SHARED_LINKS,
    name: "Вячеслав Куликов",
    role: "FullStack-разработчик & AI-инженер",
    roleParts: ["FullStack-разработчик", "AI-инженер"],
    location: "Москва / Удалённо",
    english: "Английский B1–B2",
    summary:
      "Создаю полноценные веб-продукты и AI-системы: от интерфейса и backend-архитектуры до LLM/RAG-пайплайнов, агентов и запуска в продакшн.",
    metrics: [
      { value: "2× быстрее", label: "ускорение RAG-пайплайна (16.9s → 8.1s)" },
      { value: "End-to-End", label: "от UI, API и AI до Docker и VPS в проде" },
      { value: "3 live-демо", label: "работающие продукты с открытым кодом" },
    ],
  },
  experience: [
    {
      id: "marketplace-autolisting",
      title: "MP Autolisting",
      period: "2026 — настоящее время",
      summary:
        "Fullstack AI-платформа с Telegram Mini App, Telegram-ботом и backend на FastAPI для подготовки и публикации товарных карточек на маркетплейсы из сообщений и файлов.",
      stack: [
        "React",
        "TypeScript",
        "Telegram Mini App",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "LLM",
        "Docker Compose",
      ],
      highlights: [
        "Разработал клиентский интерфейс Telegram Mini App на React и TypeScript для редактирования, проверки и публикации товарных карточек.",
        "Спроектировал backend на FastAPI: приём сообщений и вложений из Telegram, асинхронный pipeline извлечения и генерации характеристик товара через LLM.",
        "Настроил структурированную валидацию полей под требования маркетплейсов и подготовку готовых карточек к выгрузке.",
        "Развернул и сопровождаю production-инстанс на собственном домене (mp-autolisting.slvklkv.com) в Docker Compose.",
      ],
    },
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
  ],
  projects: [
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
  ],
  skills: [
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
      id: "ai",
      title: "AI и LLM-инженерия",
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
  ],
};

const EN_CONTENT: PortfolioContent = {
  ui: {
    meta: {
      title: "Vyacheslav Kulikov — FullStack Developer & AI Engineer",
      description:
        "Portfolio of Vyacheslav Kulikov (SlavaKlkv): FullStack Developer & AI Engineer — React, TypeScript, Python, FastAPI, LLM/RAG systems, AI agents (LangGraph, MCP), Telegram Mini Apps, Electron, and production infrastructure.",
    },
    skipToContent: "Skip to main content",
    nav: {
      toTopAria: "Back to top",
      navAria: "Section navigation",
      mobileNavAria: "Mobile section navigation",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    theme: {
      groupAria: "Color theme",
      dark: "Dark theme",
      light: "Light theme",
      system: "System theme",
    },
    lang: {
      groupAria: "Interface language",
    },
    hero: {
      telegramCta: "Message on Telegram",
      resumeCta: "Resume",
      githubCta: "GitHub",
    },
    experience: {
      kicker: "Commercial & Project Experience",
      title: "Key Systems",
    },
    projects: {
      kicker: "GitHub · SlavaKlkv",
      title: "Projects you can explore",
      showAll: "All projects",
      showLess: "Show fewer projects",
      filterAria: "Filter projects",
      categories: {
        all: "Featured",
        live: "Live Demo",
        fullstack: "Fullstack & UI",
        ai: "AI & Agents",
        backend: "Backend",
      },
      shownCountPrefix: "Projects shown:",
      liveLink: "Live",
      liveAriaPrefix: "Open live demo of",
      codeLink: "Code",
      codeAriaPrefix: "Source code of",
      codeAriaSuffix: "on GitHub",
    },
    skills: {
      kicker: "Stack & Expertise",
      title: "Skills & Technologies",
    },
    contact: {
      kicker: "Direct Contact",
      title: "Contact",
      directTitle: "Get in Touch",
      directDesc:
        "Open to full-time roles (remote / hybrid in Moscow) and contract projects across FullStack development (React / TypeScript + Python / FastAPI) and AI Engineering (LLMs, RAG, AI agents).",
      telegramCta: "Message on Telegram",
      copyPrefix: "Copy",
      copiedLabel: "Copied ✓",
      resumeCta: "Resume",
    },
  },
  profile: {
    ...SHARED_LINKS,
    name: "Vyacheslav Kulikov",
    role: "FullStack Developer & AI Engineer",
    roleParts: ["FullStack Developer", "AI Engineer"],
    location: "Moscow / Remote",
    english: "English B1–B2",
    summary:
      "I build end-to-end web products and AI systems — from UI and backend architecture to LLM/RAG pipelines, agents, and production deployment.",
    metrics: [
      { value: "2× faster", label: "RAG pipeline speedup (16.9s → 8.1s)" },
      { value: "End-to-End", label: "from UI, API & AI to Docker & VPS in prod" },
      { value: "3 live demos", label: "working open-source products" },
    ],
  },
  experience: [
    {
      id: "marketplace-autolisting",
      title: "MP Autolisting",
      period: "2026 — Present",
      summary:
        "Fullstack AI platform with a Telegram Mini App, Telegram bot, and FastAPI backend for preparing and publishing marketplace product cards from chat messages and files.",
      stack: [
        "React",
        "TypeScript",
        "Telegram Mini App",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "LLM",
        "Docker Compose",
      ],
      highlights: [
        "Built the Telegram Mini App UI in React and TypeScript for editing, reviewing, and publishing marketplace product listings.",
        "Designed the FastAPI backend: Telegram message and attachment ingestion, async LLM extraction and generation of structured product attributes.",
        "Implemented schema validation against marketplace requirements and export-ready listing preparation.",
        "Deployed and operate the production instance on a custom domain (mp-autolisting.slvklkv.com) with Docker Compose.",
      ],
    },
    {
      id: "enterprise-docs-assistant",
      title: "Enterprise Docs Assistant",
      period: "Nov 2026 — Present",
      summary:
        "Enterprise web app and Telegram bot for searching internal documents with verifiable citations, Google Drive indexing, and OCR.",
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
        "Delivered the product end-to-end: web UI and Telegram bot on top of FastAPI, async document indexing, and Qdrant vector search with source citations.",
        "Implemented Google Drive sync and parsing for Docs, Sheets, Slides, PDF, DOCX, XLSX, PPTX, Markdown, and CSV, plus OCR for Russian scans and images.",
        "Introduced two-stage deduplication via checksums and embeddings with manual review routing for near-duplicate revisions.",
        "Optimized query routing to send simple questions to a fast model, cutting average response latency from 16.9s to 8.1s on a local benchmark.",
        "Hardened VPS production deployment with CPU/RAM limits, healthchecks, container auto-restart, and incident alerts.",
      ],
    },
    {
      id: "ai-automation-platform",
      title: "AI Automation Platform",
      period: "Sep 2025 — Oct 2026 · 1 yr 2 mos",
      summary:
        "Cross-platform AI system: Electron + React desktop app and FastAPI backend for multimodal image processing and agentic incident analysis.",
      team: "Team: 2 backend engineers, 1 frontend engineer, 1 designer",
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
        "Designed API contracts and FastAPI backend architecture for client apps: REST API, typed schemas, state persistence, and background jobs.",
        "Contributed to the Electron + React desktop client and connected it to a multimodal metadata pipeline for Adobe Stock, Shutterstock, and Getty Images with CSV/IPTC export.",
        "Integrated local and cloud LLMs (Ollama, vLLM, Gemini, OpenRouter) with fallback, cooldown, rate-limit handling, and concurrency limits.",
        "Implemented local inference with hardware detection, LIGHT/STANDARD/PERFORMANCE profiles, and ring fallback across Qwen, Gemma, and Llama.",
        "Created a LangGraph agentic workflow with tool calling, MCP integrations (monitoring, code, knowledge base, issue tracker), and human-in-the-loop approval for write operations.",
      ],
    },
  ],
  projects: [
    {
      id: "photo-metadata-ai",
      name: "photo_metadata_ai",
      tagline: "Desktop app for stock photographers",
      category: "fullstack",
      featured: true,
      description:
        "Desktop app built with Electron, React, and Python: AI generates stock-ready photo metadata, embeds IPTC tags into files, and exports CSV.",
      stack: ["Electron", "React", "TypeScript", "Python", "Multimodal AI"],
      repoUrl: "https://github.com/SlavaKlkv/photo_metadata_ai",
      liveUrl: "https://slavaklkv.github.io/photo_metadata_ai/landing/",
    },
    {
      id: "marketplace-autolisting",
      name: "marketplace-autolisting",
      tagline: "Telegram Mini App for marketplaces",
      category: "fullstack",
      featured: true,
      description:
        "Fullstack platform with a Telegram Mini App and FastAPI for preparing and publishing marketplace product cards from chat messages and files.",
      stack: ["Telegram Mini App", "React", "Python", "FastAPI", "LLM"],
      repoUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
      liveUrl: "https://mp-autolisting.slvklkv.com",
    },
    {
      id: "agency-leads-crm",
      name: "agency_leads_crm",
      tagline: "Web CRM for agency leads",
      category: "fullstack",
      featured: true,
      description:
        "Web CRM for agency leads on FastAPI and PostgreSQL: lead management UI, intake via Telegram Bot API, and direct messages through Telethon.",
      stack: ["Web UI", "FastAPI", "PostgreSQL", "Telegram Bot API", "Telethon"],
      repoUrl: "https://github.com/SlavaKlkv/agency_leads_crm",
      liveUrl: "https://agency-leads-crm.onrender.com",
    },
    {
      id: "foodgram",
      name: "foodgram",
      tagline: "Recipe sharing web service",
      category: "fullstack",
      description:
        "Recipe sharing web app built with React and Django REST Framework, deployed via Docker Compose, Nginx, and GitHub Actions.",
      stack: ["React", "DRF", "PostgreSQL", "Docker Compose", "Nginx"],
      repoUrl: "https://github.com/SlavaKlkv/foodgram",
    },
    {
      id: "keitaro-campaign-manager",
      name: "keitaro-campaign-manager",
      tagline: "Ad campaign management dashboard",
      category: "fullstack",
      description:
        "Web service for creating ad campaigns and managing flows and offer weights in Keitaro tracker via Admin API v1.",
      stack: ["Web UI", "Python", "FastAPI", "REST API", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/keitaro-campaign-manager",
    },
    {
      id: "local-knowledge-rag",
      name: "local_knowledge_rag",
      tagline: "Local RAG platform with web UI",
      category: "ai",
      featured: true,
      description:
        "Local RAG platform with web UI: internal document search, hybrid retrieval, cited answers, and honest abstention when evidence is missing.",
      stack: ["Web UI", "Python", "FastAPI", "Qdrant", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/local_knowledge_rag",
    },
    {
      id: "ai-operations-agent",
      name: "ai_operations_agent",
      tagline: "Agentic incident analysis",
      category: "ai",
      featured: true,
      description:
        "Agentic incident analysis for backend services: LangGraph workflow, web dashboard, MCP integrations, and human-approved write operations.",
      stack: ["Python", "FastAPI", "LangGraph", "MCP", "Prometheus"],
      repoUrl: "https://github.com/SlavaKlkv/ai_operations_agent",
    },
    {
      id: "microservices",
      name: "microservices",
      tagline: "Event-driven order system",
      category: "backend",
      featured: true,
      description:
        "Order microservices system: 4 FastAPI + Kafka services featuring Saga choreography, transactional outbox, idempotency, DLQ, and monitoring.",
      stack: ["FastAPI", "Kafka", "PostgreSQL", "Prometheus", "Grafana"],
      repoUrl: "https://github.com/SlavaKlkv/microservices",
    },
    {
      id: "payments",
      name: "payments",
      tagline: "Payments service with Unit of Work",
      category: "backend",
      description:
        "Order payments service on FastAPI and SQLAlchemy 2: layered architecture, Unit of Work, multiple payments per order, refunds, and external bank API.",
      stack: ["FastAPI", "SQLAlchemy 2", "PostgreSQL", "Unit of Work"],
      repoUrl: "https://github.com/SlavaKlkv/payments",
    },
    {
      id: "wallet",
      name: "wallet",
      tagline: "Concurrent wallet REST API",
      category: "backend",
      description:
        "Wallet REST API on Django and DRF: deposits, withdrawals, and balance queries with PostgreSQL row-level locking under concurrent load.",
      stack: ["Django", "DRF", "PostgreSQL", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/wallet",
    },
  ],
  skills: [
    {
      id: "frontend",
      title: "Frontend & Interfaces",
      items: [
        "React 19",
        "TypeScript",
        "JavaScript",
        "HTML5 / CSS3",
        "Vite",
        "Electron",
        "Telegram Mini Apps",
        "Responsive UI",
      ],
    },
    {
      id: "backend",
      title: "Backend & API",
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
      title: "AI & LLM Engineering",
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
      id: "data",
      title: "Databases & Async",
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
      title: "Infrastructure & DevOps",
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
      title: "Architecture & Quality",
      items: [
        "Microservices / Kafka",
        "Saga & Outbox",
        "Unit of Work",
        "pytest / Vitest",
        "ruff / mypy",
        "Code Review",
        "Git / GitHub",
        "Telegram Bot API / Telethon",
      ],
    },
  ],
};

export const PORTFOLIO_BY_LOCALE: Record<Locale, PortfolioContent> = {
  ru: RU_CONTENT,
  en: EN_CONTENT,
};

export function getPortfolio(locale: Locale): PortfolioContent {
  return PORTFOLIO_BY_LOCALE[locale];
}

export const PROFILE = RU_CONTENT.profile;
export const EXPERIENCE = RU_CONTENT.experience;
export const PROJECTS = RU_CONTENT.projects;
export const SKILLS = RU_CONTENT.skills;
