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

export interface CaseStudyItem {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  repoUrl: string;
  liveUrl: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  proofLabel: string;
  proofUrl?: string;
  stack: string[];
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export interface NowData {
  kicker: string;
  title: string;
  focusTitle: string;
  focusItems: string[];
  principlesTitle: string;
  principles: PrincipleItem[];
  footnotePrefix: string;
  footnoteMiddle: string;
  footnoteSuffix: string;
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
    now: string;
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
  now: NowData;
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
        "Вячеслав Куликов (SlavaKlkv): Fullstack-разработчик — живые AI/RAG-продукты, Telegram Mini Apps, веб-сервисы и инженерные кейсы.",
    },
    skipToContent: "Перейти к основному содержимому",
    nav: {
      toTopAria: "Наверх",
      navAria: "Навигация по разделам",
      mobileNavAria: "Мобильная навигация по разделам",
      cases: "Кейсы",
      capabilities: "Задачи",
      now: "Сейчас",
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
      kicker: "Продукты в проде",
      title: "Кейсы, которые можно открыть",
      problemLabel: "Задача",
      solutionLabel: "Решение",
      outcomeLabel: "Результат",
      liveLink: "Live",
      liveAriaPrefix: "Открыть демо",
      codeLink: "Code",
      codeAriaPrefix: "Исходный код",
      codeAriaSuffix: "на GitHub",
      moreReposCta: "Все 10+ репозиториев на GitHub",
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
        "Рассматриваю full-time (удалённо / гибрид в Москве) и проектные задачи на стыке FullStack-разработки и AI-инженерии (LLM, RAG, AI-агенты) — работаю на любом стеке.",
      telegramCta: "Написать в Telegram",
      copyPrefix: "Копировать",
      copiedLabel: "Скопировано ✓",
      resumeCta: "Резюме",
    },
    palette: {
      triggerLabel: "⌘K",
      triggerAria: "Открыть командную палитру (Cmd+K)",
      dialogAria: "Командная палитра",
      placeholder: "Перейти к разделу, открыть демо или сменить тему...",
      empty: "Ничего не найдено",
      closeHint: "Esc — закрыть",
      groups: {
        navigation: "Навигация",
        demos: "Живые демо",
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
    location: "Москва / Удалённо",
    english: "Английский B1–B2",
    summary:
      "Создаю полноценные веб-продукты и AI-системы: от интерфейса и backend-архитектуры до LLM/RAG-пайплайнов, агентов и запуска в продакшн.",
    metrics: [
      { value: "2× быстрее", label: "ускорение RAG-пайплайна (16.9s → 8.1s)" },
      { value: "End-to-End", label: "от UI и API до Docker и VPS в проде" },
      { value: "3 live-демо", label: "работающие продукты с открытым кодом" },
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
        "Собрал Telegram Mini App на React/TypeScript и backend на FastAPI с асинхронным LLM-пайплайном, валидацией схем и предпросмотром карточки.",
      outcome:
        "Работающий production-сервис на собственном домене: создание готовой карточки из сообщения и файлов за секунды.",
      stack: ["Telegram Mini App", "React", "TypeScript", "FastAPI", "LLM", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
      liveUrl: "https://mp-autolisting.slvklkv.com",
    },
    {
      id: "photo-metadata-ai",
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
    },
    {
      id: "agency-leads-crm",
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
      proofLabel: "MP Autolisting · Live",
      proofUrl: "https://mp-autolisting.slvklkv.com",
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Telegram"],
    },
    {
      id: "desktop-multimodal",
      title: "Десктоп и мультимодальные пайплайны",
      description:
        "Разрабатываю кроссплатформенные клиенты на Electron и пакетную обработку медиафайлов с локальным inference, профилями нагрузки и fallback между моделями.",
      proofLabel: "Photo Metadata AI · Live",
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
  now: {
    kicker: "Контекст и подход",
    title: "Сейчас и как я работаю",
    focusTitle: "Сейчас в фокусе",
    focusItems: [
      "Развиваю MP Autolisting и инструменты автоматизации на базе LLM и Telegram Mini Apps.",
      "Оптимизирую локальные RAG-пайплайны, гибридный поиск и маршрутизацию моделей по латентности.",
      "Открыт к сильной продуктовой команде (full-time) и интересным проектным задачам.",
    ],
    principlesTitle: "Инженерные принципы",
    principles: [
      {
        title: "End-to-end ответственность",
        description:
          "Не останавливаюсь на «код работает локально» — довожу фичу от UX и контрактов API до Docker, CI и мониторинга в проде.",
      },
      {
        title: "Измеримый результат",
        description:
          "Опираюсь на бенчмарки и реальные сценарии: ускоряю узкие места и убираю лишнюю сложность вместо абстрактного «улучшения».",
      },
      {
        title: "Честный UX и предсказуемость",
        description:
          "В AI-продуктах важны проверяемые источники, понятные состояния загрузки и честный отказ вместо галлюцинаций.",
      },
      {
        title: "Поддерживаемый код",
        description:
          "Типизация, автотесты, чистые границы модулей и воспроизводимые окружения — чтобы проект было легко развивать дальше.",
      },
    ],
    footnotePrefix: "Подробная хронология мест работы и полный список технологий — в",
    footnoteMiddle: "и на",
    footnoteSuffix: ".",
  },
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
      now: "Now",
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
      kicker: "Products in Production",
      title: "Cases you can open right now",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      outcomeLabel: "Outcome",
      liveLink: "Live",
      liveAriaPrefix: "Open live demo of",
      codeLink: "Code",
      codeAriaPrefix: "Source code of",
      codeAriaSuffix: "on GitHub",
      moreReposCta: "All 10+ repositories on GitHub",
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
        "Open to full-time roles (remote / hybrid in Moscow) and contract projects across FullStack development and AI Engineering (LLMs, RAG, AI agents) — comfortable with any stack.",
      telegramCta: "Message on Telegram",
      copyPrefix: "Copy",
      copiedLabel: "Copied ✓",
      resumeCta: "Resume",
    },
    palette: {
      triggerLabel: "⌘K",
      triggerAria: "Open command palette (Cmd+K)",
      dialogAria: "Command palette",
      placeholder: "Jump to a section, open a live demo, or switch theme...",
      empty: "No matching commands",
      closeHint: "Esc to close",
      groups: {
        navigation: "Navigation",
        demos: "Live Demos",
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
    location: "Moscow / Remote",
    english: "English B1–B2",
    summary:
      "I build end-to-end web products and AI systems — from UI and backend architecture to LLM/RAG pipelines, agents, and production deployment.",
    metrics: [
      { value: "2× faster", label: "RAG pipeline speedup (16.9s → 8.1s)" },
      { value: "End-to-End", label: "from UI & API to Docker & VPS in prod" },
      { value: "3 live demos", label: "working open-source products" },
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
        "Built a React/TypeScript Telegram Mini App and a FastAPI backend with an async LLM extraction pipeline, schema validation, and card preview.",
      outcome:
        "A live production service on a custom domain that turns raw messages and files into ready-to-publish listings in seconds.",
      stack: ["Telegram Mini App", "React", "TypeScript", "FastAPI", "LLM", "Docker"],
      repoUrl: "https://github.com/SlavaKlkv/marketplace-autolisting",
      liveUrl: "https://mp-autolisting.slvklkv.com",
    },
    {
      id: "photo-metadata-ai",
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
    },
    {
      id: "agency-leads-crm",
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
      proofLabel: "MP Autolisting · Live",
      proofUrl: "https://mp-autolisting.slvklkv.com",
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Telegram"],
    },
    {
      id: "desktop-multimodal",
      title: "Desktop & Multimodal Pipelines",
      description:
        "Cross-platform Electron clients and batch media processing with local inference, hardware profiles, and multi-model fallback.",
      proofLabel: "Photo Metadata AI · Live",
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
  now: {
    kicker: "Context & Approach",
    title: "Now & how I work",
    focusTitle: "Current focus",
    focusItems: [
      "Growing MP Autolisting and automation tools built with LLMs and Telegram Mini Apps.",
      "Optimizing local RAG pipelines, hybrid retrieval, and latency-aware model routing.",
      "Open to strong product engineering teams (full-time) and high-impact contract work.",
    ],
    principlesTitle: "Engineering principles",
    principles: [
      {
        title: "End-to-end ownership",
        description:
          "I don't stop at 'works on my machine'—I carry features from UX and API contracts through Docker, CI, and production monitoring.",
      },
      {
        title: "Measurable impact",
        description:
          "I rely on benchmarks and real user flows: removing bottlenecks and unnecessary complexity rather than abstractly 'improving' things.",
      },
      {
        title: "Honest UX & predictability",
        description:
          "AI products need verifiable citations, clear loading states, and honest abstention instead of hallucinations.",
      },
      {
        title: "Maintainable code",
        description:
          "Strong typing, automated tests, clean module boundaries, and reproducible environments so the product stays easy to evolve.",
      },
    ],
    footnotePrefix: "Full work chronology and complete skill matrix live in my",
    footnoteMiddle: "and on",
    footnoteSuffix: ".",
  },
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
