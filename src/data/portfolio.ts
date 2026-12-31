import type { Locale } from "../i18n/locale";

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProfileData {
  brand: string;
  name: string;
  role: string;
  roleParts: readonly [string, string];
  english: string;
  summary: string;
  resumeUrl: string;
  githubUrl: string;
  githubReposUrl: string;
  telegramUrl: string;
  telegramHandle: string;
  email: string;
  metrics: MetricItem[];
}

export interface CaseStudyItem {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  proofLabel: string;
  proofUrl?: string;
  stack: string[];
}

export interface CommandPaletteStrings {
  triggerLabel: string;
  triggerAria: string;
  dialogAria: string;
  placeholder: string;
  empty: string;
  closeHint: string;
  groups: {
    navigation: string;
    demos: string;
    links: string;
    preferences: string;
  };
  actions: {
    copyTelegram: string;
    copiedTelegram: string;
    openResume: string;
    openGithub: string;
    openTelegram: string;
    switchThemeDark: string;
    switchThemeLight: string;
    switchThemeSystem: string;
    switchLang: string;
  };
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
    cases: string;
    capabilities: string;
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
    paletteHint: string;
  };
  cases: {
    kicker: string;
    title: string;
    problemLabel: string;
    solutionLabel: string;
    outcomeLabel: string;
    liveLink: string;
    liveAriaPrefix: string;
    codeLink: string;
    codeAriaPrefix: string;
    codeAriaSuffix: string;
    moreReposCta: string;
  };
  capabilities: {
    kicker: string;
    title: string;
    proofPrefix: string;
  };
  marqueeAria: string;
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
  palette: CommandPaletteStrings;
}

export interface PortfolioContent {
  ui: UiStrings;
  profile: ProfileData;
  caseStudies: CaseStudyItem[];
  capabilities: CapabilityItem[];
}

const SHARED_LINKS = {
  brand: "slvklkv",
  resumeUrl:
    "https://drive.google.com/file/d/1LBYYDG3nv1DfGf4RbDy3wMyEyvJz0sVp/view?usp=drive_link",
  githubUrl: "https://github.com/SlavaKlkv",
  githubReposUrl: "https://github.com/SlavaKlkv?tab=repositories",
  telegramUrl: "https://t.me/knvJzx",
  telegramHandle: "@knvJzx",
  email: "slava_kulikov@outlook.com",
} as const;

const RU_CONTENT: PortfolioContent = {
  ui: {
    meta: {
      title: "Вячеслав Куликов — FullStack-разработчик & AI-инженер",
      description:
        "Вячеслав Куликов (SlavaKlkv): Fullstack-разработчик — живые AI/RAG-продукты, Telegram Mini Apps, веб-сервисы и инженерные кейсы.",
    },
    skipToContent: "Перейти к основному содержимому",
    nav: {
      toTopAria: "Наверх",
      navAria: "Навигация по разделам",
      mobileNavAria: "Мобильная навигация по разделам",
      cases: "Кейсы",
      capabilities: "Задачи",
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
      paletteHint: "Быстрая навигация",
    },
    cases: {
      kicker: "Портфолио",
      title: "Кейсы",
      problemLabel: "Задача",
      solutionLabel: "Решение",
      outcomeLabel: "Результат",
      liveLink: "Открыть",
      liveAriaPrefix: "Открыть",
      codeLink: "Code",
      codeAriaPrefix: "Исходный код",
      codeAriaSuffix: "на GitHub",
      moreReposCta: "Все репозитории на GitHub",
    },
    capabilities: {
      kicker: "Чем могу помочь",
      title: "Задачи, которые закрываю под ключ",
      proofPrefix: "Пример:",
    },
    marqueeAria: "Технологический стек",
    contact: {
      kicker: "Прямая связь",
      title: "Контакты",
      directTitle: "Связаться напрямую",
      directDesc:
        "Рассматриваю full-time и проектные задачи на стыке FullStack-разработки и AI-инженерии (LLM, RAG, AI-агенты) — работаю на любом стеке.",
      telegramCta: "Написать в Telegram",
      copyPrefix: "Копировать",
      copiedLabel: "Скопировано ✓",
      resumeCta: "Резюме",
    },
    palette: {
      triggerLabel: "⌘K",
      triggerAria: "Открыть командную палитру (Cmd+K)",
      dialogAria: "Командная палитра",
      placeholder: "Перейти к разделу, открыть проект или сменить тему...",
      empty: "Ничего не найдено",
      closeHint: "Esc — закрыть",
      groups: {
        navigation: "Навигация",
        demos: "Проекты",
        links: "Ссылки и контакты",
        preferences: "Интерфейс",
      },
      actions: {
        copyTelegram: "Скопировать Telegram (@knvJzx)",
        copiedTelegram: "Telegram скопирован ✓",
        openResume: "Открыть резюме (PDF)",
        openGithub: "Открыть GitHub",
        openTelegram: "Написать в Telegram",
        switchThemeDark: "Включить тёмную тему",
        switchThemeLight: "Включить светлую тему",
        switchThemeSystem: "Системная тема",
        switchLang: "Переключить язык на English",
      },
    },
  },
  profile: {
    ...SHARED_LINKS,
    name: "Вячеслав Куликов",
    role: "FullStack-разработчик & AI-инженер",
    roleParts: ["FullStack-разработчик", "AI-инженер"],
    english: "Английский B1–B2",
    summary:
      "Создаю полноценные веб-продукты и AI-системы: от интерфейса и backend-архитектуры до LLM/RAG-пайплайнов, агентов и запуска в продакшн.",
    metrics: [
      { value: "2× быстрее", label: "ускорение RAG-пайплайна (16.9s → 8.1s)" },
      { value: "End-to-End", label: "от UI и API до Docker и VPS в проде" },
      { value: "Open Source", label: "проекты, которые можно открыть и изучить" },
    ],
  },
  caseStudies: [
    {
      id: "marketplace-autolisting",
      name: "MP Autolisting",
      tagline: "Telegram Mini App для маркетплейсов",
      problem:
        "Продавцы тратят часы на ручной перенос описаний, фото и характеристик товаров из переписок в карточки маркетплейсов.",
      solution:
        "Собрал Telegram Mini App на React/TypeScript (мастер создания + дашборд) и backend на FastAPI с асинхронным LLM-пайплайном и валидацией схем.",
      outcome:
        "Создание готовой карточки товара с SEO-тегами из сообщения и файлов в Telegram за секунды.",
      stack: ["Telegram Mini App", "React", "TypeScript", "FastAPI", "LLM", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
      liveUrl: "https://mp-autolisting.slvklkv.com",
    },
    {
      id: "ent_docs_assist",
      name: "Enterprise Docs Assistant",
      tagline: "RAG-помощник по корпоративным документам",
      problem:
        "Сотрудники тратят время на поиск регламентов в разрозненных PDF, Google Drive и чатах, а обычные LLM галлюцинируют без ссылок.",
      solution:
        "Построил гибридный RAG (Qdrant + BM25) с интеграцией Google Drive, Web UI и Telegram-ботом, проверяемыми цитатами и честным отказом.",
      outcome:
        "Ответы со ссылками на конкретные разделы документов и ускорение RAG-пайплайна в 2 раза (16.9s → 8.1s).",
      stack: ["Python", "FastAPI", "Qdrant", "RAG", "Google Drive API", "Telegram"],
      repoUrl: "https://github.com/SlavaKlkv/ent_docs_assist",
    },
    {
      id: "keitaro-campaign-manager",
      name: "Keitaro Campaign Manager",
      tagline: "Веб-сервис управления кампаниями Keitaro",
      problem:
        "Ручная настройка потоков, сплитов и долей офферов в трекере Keitaro для десятков кампаний отнимает время и ведёт к ошибкам.",
      solution:
        "Разработал веб-интерфейс и backend-обёртку над Keitaro Admin API v1 с пакетным созданием кампаний и контролем весов потоков.",
      outcome:
        "Быстрое перераспределение трафика между офферами и предсказуемое управление потоками из одного окна.",
      stack: ["React", "TypeScript", "FastAPI", "Keitaro API", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/keitaro-campaign-manager",
    },
    {
      id: "agency_leads_crm",
      name: "Agency Leads CRM",
      tagline: "Веб-CRM для заявок агентства",
      problem:
        "Лиды приходят одновременно в Telegram-бота и личные сообщения, из-за чего заявки теряются и нет единой воронки.",
      solution:
        "Реализовал веб-CRM на FastAPI и PostgreSQL с приёмом обращений через Telegram Bot API и Telethon в единый интерфейс.",
      outcome:
        "Все входящие заявки собираются в одном окне с историей переписки и статусами без ручного копирования.",
      stack: ["Web UI", "FastAPI", "PostgreSQL", "Telegram Bot API", "Telethon"],
      repoUrl: "https://github.com/SlavaKlkv/agency_leads_crm",
      liveUrl: "https://agency-leads-crm.onrender.com",
    },
    {
      id: "photo_metadata_ai",
      name: "Photo Metadata AI",
      tagline: "Десктопное приложение для фотостоков",
      problem:
        "Атрибуция больших серий фотографий (заголовки, описания, ключевые слова) под требования стоков занимает больше времени, чем сама съёмка.",
      solution:
        "Связал десктопный клиент на Electron + React с мультимодальным Python-пайплайном, локальным/облачным inference и записью IPTC + CSV.",
      outcome:
        "Пакетная генерация метаданных под Adobe Stock, Shutterstock и Getty Images с автоматическим вшиванием тегов в файлы.",
      stack: ["Electron", "React", "TypeScript", "Python", "Multimodal AI"],
      repoUrl: "https://github.com/SlavaKlkv/photo_metadata_ai",
      liveUrl: "https://slavaklkv.github.io/photo_metadata_ai/landing/",
      liveLabel: "Лендинг",
    },
  ],
  capabilities: [
    {
      id: "ai-rag",
      title: "AI и RAG-сервисы в продакшене",
      description:
        "Проектирую поиск по корпоративным документам со ссылками на источники, агентные сценарии (LangGraph, MCP) и отказоустойчивую маршрутизацию между локальными и облачными LLM.",
      proofLabel: "Enterprise Docs Assistant · 16.9s → 8.1s",
      proofUrl: "https://github.com/SlavaKlkv/local_knowledge_rag",
      stack: ["FastAPI", "Qdrant", "LangGraph", "MCP", "Ollama / Gemini"],
    },
    {
      id: "fullstack-tma",
      title: "Fullstack-продукты и Telegram Mini Apps",
      description:
        "Собираю веб-приложения и Mini Apps под ключ: от чистого адаптивного интерфейса на React и TypeScript до типизированного API, базы данных и деплоя.",
      proofLabel: "MP Autolisting · GitHub",
      proofUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Telegram"],
    },
    {
      id: "desktop-multimodal",
      title: "Десктоп и мультимодальные пайплайны",
      description:
        "Разрабатываю кроссплатформенные клиенты на Electron и пакетную обработку медиафайлов с локальным inference, профилями нагрузки и fallback между моделями.",
      proofLabel: "Photo Metadata AI · Обзор",
      proofUrl: "https://slavaklkv.github.io/photo_metadata_ai/landing/",
      stack: ["Electron", "React", "Python", "Multimodal AI", "vLLM"],
    },
    {
      id: "backend-ops",
      title: "Надёжный backend и production-инфраструктура",
      description:
        "Выстраиваю асинхронную архитектуру, очереди, идемпотентность, Docker Compose, CI/CD, мониторинг и предсказуемую эксплуатацию на VPS.",
      proofLabel: "Microservices · Kafka / Saga / Outbox",
      proofUrl: "https://github.com/SlavaKlkv/microservices",
      stack: ["Python", "Kafka", "Redis", "Docker Compose", "Prometheus"],
    },
  ],
};

const EN_CONTENT: PortfolioContent = {
  ui: {
    meta: {
      title: "Vyacheslav Kulikov — FullStack Developer & AI Engineer",
      description:
        "Vyacheslav Kulikov (SlavaKlkv): Fullstack Developer — live AI/RAG products, Telegram Mini Apps, web services, and engineering case studies.",
    },
    skipToContent: "Skip to main content",
    nav: {
      toTopAria: "Back to top",
      navAria: "Section navigation",
      mobileNavAria: "Mobile section navigation",
      cases: "Cases",
      capabilities: "What I Build",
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
      paletteHint: "Quick navigation",
    },
    cases: {
      kicker: "Portfolio",
      title: "Case Studies",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      outcomeLabel: "Outcome",
      liveLink: "Open",
      liveAriaPrefix: "Open",
      codeLink: "Code",
      codeAriaPrefix: "Source code of",
      codeAriaSuffix: "on GitHub",
      moreReposCta: "All repositories on GitHub",
    },
    capabilities: {
      kicker: "How I Can Help",
      title: "Problems I solve end-to-end",
      proofPrefix: "Proof:",
    },
    marqueeAria: "Technology stack",
    contact: {
      kicker: "Direct Contact",
      title: "Contact",
      directTitle: "Get in Touch",
      directDesc:
        "Open to full-time roles and contract projects across FullStack development and AI Engineering (LLMs, RAG, AI agents) — comfortable with any stack.",
      telegramCta: "Message on Telegram",
      copyPrefix: "Copy",
      copiedLabel: "Copied ✓",
      resumeCta: "Resume",
    },
    palette: {
      triggerLabel: "⌘K",
      triggerAria: "Open command palette (Cmd+K)",
      dialogAria: "Command palette",
      placeholder: "Jump to a section, open a project, or switch theme...",
      empty: "No matching commands",
      closeHint: "Esc to close",
      groups: {
        navigation: "Navigation",
        demos: "Projects",
        links: "Links & Contact",
        preferences: "Preferences",
      },
      actions: {
        copyTelegram: "Copy Telegram (@knvJzx)",
        copiedTelegram: "Telegram copied ✓",
        openResume: "Open Resume (PDF)",
        openGithub: "Open GitHub",
        openTelegram: "Message on Telegram",
        switchThemeDark: "Switch to Dark theme",
        switchThemeLight: "Switch to Light theme",
        switchThemeSystem: "Switch to System theme",
        switchLang: "Переключить язык на Русский",
      },
    },
  },
  profile: {
    ...SHARED_LINKS,
    name: "Vyacheslav Kulikov",
    role: "FullStack Developer & AI Engineer",
    roleParts: ["FullStack Developer", "AI Engineer"],
    english: "English B1–B2",
    summary:
      "I build end-to-end web products and AI systems — from UI and backend architecture to LLM/RAG pipelines, agents, and production deployment.",
    metrics: [
      { value: "2× faster", label: "RAG pipeline speedup (16.9s → 8.1s)" },
      { value: "End-to-End", label: "from UI & API to Docker & VPS in prod" },
      { value: "Open Source", label: "projects you can open and explore" },
    ],
  },
  caseStudies: [
    {
      id: "marketplace-autolisting",
      name: "MP Autolisting",
      tagline: "Telegram Mini App for marketplaces",
      problem:
        "Sellers spend hours manually copying product descriptions, photos, and attributes from chat threads into marketplace listings.",
      solution:
        "Built a React/TypeScript Telegram Mini App (wizard + dashboard) and a FastAPI backend with an async LLM extraction pipeline and schema validation.",
      outcome:
        "Turns raw Telegram messages and files into ready-to-publish marketplace listings with SEO tags in seconds.",
      stack: ["Telegram Mini App", "React", "TypeScript", "FastAPI", "LLM", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
      liveUrl: "https://mp-autolisting.slvklkv.com",
    },
    {
      id: "ent_docs_assist",
      name: "Enterprise Docs Assistant",
      tagline: "RAG assistant for internal docs",
      problem:
        "Teams waste time searching policies across scattered PDFs, Google Drive, and chats, while plain LLMs hallucinate without citations.",
      solution:
        "Built a hybrid RAG pipeline (Qdrant + BM25) with Google Drive sync, Web UI, Telegram bot, verifiable citations, and grounded refusal.",
      outcome:
        "Answers linked to exact document sections and a 2× RAG pipeline speedup (16.9s → 8.1s).",
      stack: ["Python", "FastAPI", "Qdrant", "RAG", "Google Drive API", "Telegram"],
      repoUrl: "https://github.com/SlavaKlkv/ent_docs_assist",
    },
    {
      id: "keitaro-campaign-manager",
      name: "Keitaro Campaign Manager",
      tagline: "Web manager for Keitaro campaigns",
      problem:
        "Manually configuring streams, splits, and offer weights across dozens of campaigns in Keitaro is slow and error-prone.",
      solution:
        "Built a web UI and backend wrapper over Keitaro Admin API v1 for batch campaign creation and stream weight management.",
      outcome:
        "Fast traffic rebalancing across offers and predictable stream management from one interface.",
      stack: ["React", "TypeScript", "FastAPI", "Keitaro API", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/keitaro-campaign-manager",
    },
    {
      id: "agency_leads_crm",
      name: "Agency Leads CRM",
      tagline: "Web CRM for agency leads",
      problem:
        "Client inquiries arrive across both a Telegram bot and personal DMs, causing lost leads and no unified pipeline.",
      solution:
        "Built a FastAPI + PostgreSQL web CRM that ingests leads from both Telegram Bot API and Telethon into a single workspace.",
      outcome:
        "Every incoming lead lands in one dashboard with full conversation history and statuses—no manual copy-pasting.",
      stack: ["Web UI", "FastAPI", "PostgreSQL", "Telegram Bot API", "Telethon"],
      repoUrl: "https://github.com/SlavaKlkv/agency_leads_crm",
      liveUrl: "https://agency-leads-crm.onrender.com",
    },
    {
      id: "photo_metadata_ai",
      name: "Photo Metadata AI",
      tagline: "Desktop app for stock photographers",
      problem:
        "Tagging large photo batches with titles, descriptions, and keywords for stock agencies takes longer than shooting.",
      solution:
        "Connected an Electron + React desktop client to a multimodal Python pipeline with local/cloud inference and IPTC + CSV export.",
      outcome:
        "Batch metadata generation for Adobe Stock, Shutterstock, and Getty Images with automated IPTC embedding.",
      stack: ["Electron", "React", "TypeScript", "Python", "Multimodal AI"],
      repoUrl: "https://github.com/SlavaKlkv/photo_metadata_ai",
      liveUrl: "https://slavaklkv.github.io/photo_metadata_ai/landing/",
      liveLabel: "Landing",
    },
  ],
  capabilities: [
    {
      id: "ai-rag",
      title: "Production AI & RAG Systems",
      description:
        "I build internal document search with verifiable citations, agentic workflows (LangGraph, MCP), and resilient routing across local and cloud LLMs.",
      proofLabel: "Enterprise Docs Assistant · 16.9s → 8.1s",
      proofUrl: "https://github.com/SlavaKlkv/local_knowledge_rag",
      stack: ["FastAPI", "Qdrant", "LangGraph", "MCP", "Ollama / Gemini"],
    },
    {
      id: "fullstack-tma",
      title: "Fullstack Products & Telegram Mini Apps",
      description:
        "End-to-end web apps and Mini Apps: from clean responsive React/TypeScript interfaces to typed APIs, databases, and production deployment.",
      proofLabel: "MP Autolisting · GitHub",
      proofUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Telegram"],
    },
    {
      id: "desktop-multimodal",
      title: "Desktop & Multimodal Pipelines",
      description:
        "Cross-platform Electron clients and batch media processing with local inference, hardware profiles, and multi-model fallback.",
      proofLabel: "Photo Metadata AI · Overview",
      proofUrl: "https://slavaklkv.github.io/photo_metadata_ai/landing/",
      stack: ["Electron", "React", "Python", "Multimodal AI", "vLLM"],
    },
    {
      id: "backend-ops",
      title: "Reliable Backend & Production Ops",
      description:
        "Async architectures, queues, idempotency, Docker Compose, CI/CD, observability, and predictable VPS operations.",
      proofLabel: "Microservices · Kafka / Saga / Outbox",
      proofUrl: "https://github.com/SlavaKlkv/microservices",
      stack: ["Python", "Kafka", "Redis", "Docker Compose", "Prometheus"],
    },
  ],
};

const CONTENT_BY_LOCALE: Record<Locale, PortfolioContent> = {
  ru: RU_CONTENT,
  en: EN_CONTENT,
};

export function getPortfolio(locale: Locale): PortfolioContent {
  return CONTENT_BY_LOCALE[locale];
}

export const PROFILE = RU_CONTENT.profile;
export const CASE_STUDIES = RU_CONTENT.caseStudies;
export const CAPABILITIES = RU_CONTENT.capabilities;
