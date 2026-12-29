import type { Locale } from "../i18n/locale";

export type ProjectCategory = "all" | "ai" | "backend" | "infra";

export interface MetricItem {
  value: string;
  label: string;
}

export interface EducationItem {
  title: string;
  year: string;
}

export interface ProfileData {
  brand: string;
  name: string;
  role: string;
  location: string;
  english: string;
  summary: string;
  resumeUrl: string;
  githubUrl: string;
  telegramUrl: string;
  telegramHandle: string;
  metrics: MetricItem[];
  education: EducationItem[];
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

export interface UiStrings {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    toTopAria: string;
    navAria: string;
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
    resumeCta: string;
    githubCta: string;
    telegramCta: string;
  };
  experience: {
    kicker: string;
    title: string;
  };
  projects: {
    kicker: string;
    title: string;
    filterAria: string;
    categories: Record<ProjectCategory, string>;
    liveLink: string;
    codeLink: string;
  };
  skills: {
    kicker: string;
    title: string;
  };
  contact: {
    kicker: string;
    title: string;
    educationTitle: string;
    directTitle: string;
    directDesc: string;
    resumeDriveCta: string;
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
} as const;

const RU_CONTENT: PortfolioContent = {
  ui: {
    meta: {
      title: "Вячеслав Куликов — Python Backend & AI Engineer",
      description:
        "Портфолио Вячеслава Куликова (SlavaKlkv): Python Backend & AI Engineer — FastAPI, микросервисы, RAG, LLM, LangGraph, MCP и серверная инфраструктура.",
    },
    nav: {
      toTopAria: "Наверх",
      navAria: "Навигация по разделам",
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
      resumeCta: "Открыть резюме (PDF)",
      githubCta: "GitHub",
      telegramCta: "Telegram",
    },
    experience: {
      kicker: "Коммерческий и проектный опыт",
      title: "Ключевые системы",
    },
    projects: {
      kicker: "GitHub · SlavaKlkv",
      title: "Избранные репозитории",
      filterAria: "Фильтр проектов",
      categories: {
        all: "Все",
        ai: "AI и агенты",
        backend: "Backend",
        infra: "Инфраструктура",
      },
      liveLink: "Live",
      codeLink: "Code",
    },
    skills: {
      kicker: "Стек и компетенции",
      title: "Навыки и технологии",
    },
    contact: {
      kicker: "Образование и связь",
      title: "Контакты",
      educationTitle: "Образование",
      directTitle: "Связаться напрямую",
      directDesc:
        "Открыт к задачам по Python Backend, AI-инженерии, RAG-системам и агентной автоматизации.",
      resumeDriveCta: "Резюме (Google Drive)",
    },
  },
  profile: {
    ...SHARED_LINKS,
    name: "Вячеслав Куликов",
    role: "Python Backend & AI Engineer",
    location: "Москва",
    english: "Английский B1–B2",
    summary:
      "Проектирую и разрабатываю backend-сервисы, REST API, распределённые системы и AI-решения на базе LLM, RAG, мультимодальных моделей и агентных workflow. Уделяю внимание архитектуре, надёжности, тестируемости и сопровождению серверной инфраструктуры.",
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
  },
  experience: [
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
  ],
  projects: [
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
  ],
  skills: [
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
  ],
};

const EN_CONTENT: PortfolioContent = {
  ui: {
    meta: {
      title: "Vyacheslav Kulikov — Python Backend & AI Engineer",
      description:
        "Portfolio of Vyacheslav Kulikov (SlavaKlkv): Python Backend & AI Engineer — FastAPI, microservices, RAG, LLM, LangGraph, MCP, and server infrastructure.",
    },
    nav: {
      toTopAria: "Back to top",
      navAria: "Section navigation",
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
      resumeCta: "Open Resume (PDF)",
      githubCta: "GitHub",
      telegramCta: "Telegram",
    },
    experience: {
      kicker: "Commercial & Project Experience",
      title: "Key Systems",
    },
    projects: {
      kicker: "GitHub · SlavaKlkv",
      title: "Featured Repositories",
      filterAria: "Filter projects",
      categories: {
        all: "All",
        ai: "AI & Agents",
        backend: "Backend",
        infra: "Infrastructure",
      },
      liveLink: "Live",
      codeLink: "Code",
    },
    skills: {
      kicker: "Stack & Expertise",
      title: "Skills & Technologies",
    },
    contact: {
      kicker: "Education & Contact",
      title: "Contact",
      educationTitle: "Education",
      directTitle: "Get in Touch",
      directDesc:
        "Open to Python Backend, AI Engineering, RAG systems, and agentic automation opportunities.",
      resumeDriveCta: "Resume (Google Drive)",
    },
  },
  profile: {
    ...SHARED_LINKS,
    name: "Vyacheslav Kulikov",
    role: "Python Backend & AI Engineer",
    location: "Moscow",
    english: "English B1–B2",
    summary:
      "I design and build backend services, REST APIs, distributed systems, and AI solutions powered by LLMs, RAG, multimodal models, and agentic workflows. Focused on architecture, reliability, testability, and production server infrastructure.",
    metrics: [
      { value: "16.9s → 8.1s", label: "RAG pipeline speedup" },
      { value: "LLM + RAG", label: "Ollama, vLLM, Gemini, Qdrant" },
      { value: "Event-Driven", label: "FastAPI, Kafka, Saga, Outbox" },
      { value: "Production VPS", label: "Docker, Nginx/Caddy, CI/CD" },
    ],
    education: [
      {
        title: "Professional Retraining — Python Developer",
        year: "2025",
      },
      {
        title: "State University of Management (SUM), Bachelor's Degree",
        year: "2017",
      },
    ],
  },
  experience: [
    {
      id: "enterprise-docs-assistant",
      title: "Enterprise Docs Assistant",
      period: "Nov 2026 — Present",
      summary:
        "Enterprise RAG assistant for searching internal documents with verifiable source citations, web UI, and Telegram bot.",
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
        "Built a custom RAG pipeline without orchestration frameworks: document parsing and chunking, Qdrant vector search, context assembly, and answers with source citations.",
        "Implemented Google Drive sync and indexing for Docs, Sheets, Slides, PDF, DOCX, XLSX, PPTX, Markdown, and CSV, plus OCR for Russian scans and images.",
        "Introduced two-stage deduplication via checksums and embeddings with manual review routing for near-duplicate revisions.",
        "Optimized query routing to send simple questions to a fast model, cutting average response latency from 16.9s to 8.1s on a local benchmark.",
        "Hardened VPS deployment with CPU/RAM limits, healthchecks, container auto-restart, and incident alerts prioritizing SSH availability.",
      ],
    },
    {
      id: "ai-automation-platform",
      title: "AI Automation Platform",
      period: "Sep 2025 — Oct 2026 · 1 yr 2 mos",
      summary:
        "AI platform on local and cloud LLMs for multimodal image processing and agentic incident analysis in backend services.",
      team: "Team: 2 backend engineers, 1 frontend engineer, 1 designer",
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
        "Designed FastAPI backend architecture: REST API, typed data models, state persistence, and async/background workflows.",
        "Built a multimodal image processing pipeline: AI metadata generation and validation for Adobe Stock, Shutterstock, and Getty Images with CSV/IPTC export.",
        "Integrated local and cloud LLMs (Ollama, vLLM, Gemini, OpenRouter) with fallback, cooldown, rate-limit handling, and concurrency limits.",
        "Implemented local inference with hardware detection, LIGHT/STANDARD/PERFORMANCE profiles, and ring fallback across Qwen, Gemma, and Llama.",
        "Created a LangGraph agentic workflow with tool calling, MCP integrations (monitoring, code, knowledge base, issue tracker), and human-in-the-loop approval for write operations.",
      ],
    },
  ],
  projects: [
    {
      id: "ai-operations-agent",
      name: "ai_operations_agent",
      category: "ai",
      featured: true,
      description:
        "Agentic incident analysis for backend services: LangGraph workflow, MCP integrations, tool calling, and human-approved write operations.",
      stack: ["Python", "FastAPI", "LangGraph", "MCP", "Prometheus"],
      repoUrl: "https://github.com/SlavaKlkv/ai_operations_agent",
    },
    {
      id: "local-knowledge-rag",
      name: "local_knowledge_rag",
      category: "ai",
      featured: true,
      description:
        "Local RAG platform with web UI: internal document search, hybrid retrieval, cited answers, and honest abstention when evidence is missing.",
      stack: ["Python", "FastAPI", "Qdrant", "RAG", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/local_knowledge_rag",
    },
    {
      id: "photo-metadata-ai",
      name: "photo_metadata_ai",
      category: "ai",
      featured: true,
      description:
        "Desktop app built with Electron and Python: AI generates stock-ready photo metadata, embeds IPTC tags into files, and exports CSV.",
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
        "AI platform for preparing and publishing marketplace product cards from Telegram chat messages, files, and a Mini App.",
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
        "Order microservices system: 4 FastAPI + Kafka services featuring Saga choreography, transactional outbox, idempotency, DLQ, and monitoring.",
      stack: ["FastAPI", "Kafka", "PostgreSQL", "Prometheus", "Grafana"],
      repoUrl: "https://github.com/SlavaKlkv/microservices",
    },
    {
      id: "agency-leads-crm",
      name: "agency_leads_crm",
      category: "backend",
      description:
        "Agency leads CRM on FastAPI and PostgreSQL: web dashboard for lead management, intake via Telegram Bot API, and direct messages through Telethon.",
      stack: ["FastAPI", "PostgreSQL", "Telegram Bot API", "Telethon"],
      repoUrl: "https://github.com/SlavaKlkv/agency_leads_crm",
      liveUrl: "https://agency-leads-crm.onrender.com",
    },
    {
      id: "payments",
      name: "payments",
      category: "backend",
      description:
        "Order payments service on FastAPI and SQLAlchemy 2: layered architecture, Unit of Work, multiple payments per order, refunds, and external bank API.",
      stack: ["FastAPI", "SQLAlchemy 2", "PostgreSQL", "Unit of Work"],
      repoUrl: "https://github.com/SlavaKlkv/payments",
    },
    {
      id: "keitaro-campaign-manager",
      name: "keitaro-campaign-manager",
      category: "infra",
      description:
        "Web service for creating ad campaigns and managing flows and offer weights in Keitaro tracker via Admin API v1.",
      stack: ["Python", "FastAPI", "REST API", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/keitaro-campaign-manager",
    },
    {
      id: "wallet",
      name: "wallet",
      category: "backend",
      description:
        "Wallet REST API on Django and DRF: deposits, withdrawals, and balance queries with PostgreSQL row-level locking under concurrent load.",
      stack: ["Django", "DRF", "PostgreSQL", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/wallet",
    },
    {
      id: "foodgram",
      name: "foodgram",
      category: "infra",
      description:
        "Recipe sharing platform built with Django REST Framework and React, deployed via Docker Compose and GitHub Actions.",
      stack: ["DRF", "React", "Docker Compose", "GitHub Actions", "Nginx"],
      repoUrl: "https://github.com/SlavaKlkv/foodgram",
    },
  ],
  skills: [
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
      title: "AI & Automation",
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
      title: "Architecture & Integrations",
      items: [
        "Microservices",
        "Event-Driven / Kafka",
        "Saga Choreography",
        "Transactional Outbox",
        "Unit of Work",
        "Idempotency",
        "Telegram Bot API / Telethon",
        "Google Drive API",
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
      id: "quality",
      title: "Quality & Interfaces",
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
