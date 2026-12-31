import type { Locale } from "../i18n/locale";

export interface LightboxImage {
  src: string;
  alt: string;
}

interface CasePreviewProps {
  caseId: string;
  locale: Locale;
  onOpen: (images: LightboxImage[], index: number, trigger: HTMLButtonElement) => void;
}

interface SingleScreenshotConfig {
  kind: "single";
  src: string;
  lightSrc?: string;
  alt: { ru: string; en: string };
}

interface PhonesScreenshotConfig {
  kind: "phones";
  screens: readonly {
    src: string;
    alt: { ru: string; en: string };
  }[];
}

type CaseScreenshotConfig = SingleScreenshotConfig | PhonesScreenshotConfig;

/**
 * Реальные скриншоты интерфейсов проектов из `public/cases/`.
 */
const CASE_SCREENSHOTS: Record<string, CaseScreenshotConfig> = {
  "marketplace-autolisting": {
    kind: "phones",
    screens: [
      {
        src: "/cases/mp-autolisting-card.png",
        alt: {
          ru: "MP Autolisting — экран генерации карточки товара в Telegram Mini App",
          en: "MP Autolisting — product card generation screen in Telegram Mini App",
        },
      },
      {
        src: "/cases/mp-autolisting-dashboard.png",
        alt: {
          ru: "MP Autolisting — дашборд карточек товаров в Telegram Mini App",
          en: "MP Autolisting — product cards dashboard in Telegram Mini App",
        },
      },
    ],
  },
  ent_docs_assist: {
    kind: "single",
    src: "/cases/ent-docs-assist-dark.png",
    lightSrc: "/cases/ent-docs-assist-light.png",
    alt: {
      ru: "Enterprise Docs Assistant — веб-интерфейс RAG-помощника с цитатами документов",
      en: "Enterprise Docs Assistant — RAG assistant web UI with document citations",
    },
  },
  "keitaro-campaign-manager": {
    kind: "single",
    src: "/cases/keitaro-campaign-manager.png",
    alt: {
      ru: "Keitaro Campaign Manager — веб-интерфейс управления кампаниями и потоками",
      en: "Keitaro Campaign Manager — web interface for managing campaigns and streams",
    },
  },
  agency_leads_crm: {
    kind: "single",
    src: "/cases/agency-leads-crm.png",
    alt: {
      ru: "Agency Leads CRM — интерфейс управления заявками и воронкой лидов",
      en: "Agency Leads CRM — lead pipeline and inbox management interface",
    },
  },
  photo_metadata_ai: {
    kind: "single",
    src: "/cases/photo-metadata-ai.png",
    alt: {
      ru: "Photo Metadata AI — десктопное приложение для обработки фотографий и метаданных",
      en: "Photo Metadata AI — desktop app for photo processing and metadata generation",
    },
  },
};

export function CasePreview({ caseId, locale, onOpen }: CasePreviewProps) {
  const config = CASE_SCREENSHOTS[caseId];
  if (!config) return null;

  if (config.kind === "phones") {
    const images: LightboxImage[] = config.screens.map((screen) => ({
      src: screen.src,
      alt: screen.alt[locale],
    }));
    return (
      <div className="case-shot case-shot--phones">
        {config.screens.map((screen, index) => (
          <button key={screen.src} type="button" className="case-shot-phone case-shot-open"
            aria-label={`${locale === "ru" ? "Открыть изображение" : "Open image"}: ${screen.alt[locale]}`}
            onClick={(event) => onOpen(images, index, event.currentTarget)}>
            <img
              className="case-shot-img"
              src={screen.src}
              alt={screen.alt[locale]}
              decoding="async"
            />
          </button>
        ))}
      </div>
    );
  }

  if (config.lightSrc) {
    return (
      <figure className="case-shot">
        <button type="button" className="case-shot-open case-shot-open--dark"
          aria-label={`${locale === "ru" ? "Открыть изображение" : "Open image"}: ${config.alt[locale]}`}
          onClick={(event) => onOpen([{ src: config.src, alt: config.alt[locale] }], 0, event.currentTarget)}>
          <img className="case-shot-img" src={config.src} alt={config.alt[locale]} decoding="async" />
        </button>
        <button type="button" className="case-shot-open case-shot-open--light"
          aria-label={`${locale === "ru" ? "Открыть изображение" : "Open image"}: ${config.alt[locale]}`}
          onClick={(event) => onOpen([{ src: config.lightSrc!, alt: config.alt[locale] }], 0, event.currentTarget)}>
          <img className="case-shot-img" src={config.lightSrc} alt={config.alt[locale]} decoding="async" />
        </button>
      </figure>
    );
  }

  return (
    <figure className="case-shot">
      <button type="button" className="case-shot-open"
        aria-label={`${locale === "ru" ? "Открыть изображение" : "Open image"}: ${config.alt[locale]}`}
        onClick={(event) => onOpen([{ src: config.src, alt: config.alt[locale] }], 0, event.currentTarget)}>
        <img className="case-shot-img" src={config.src} alt={config.alt[locale]} decoding="async" />
      </button>
    </figure>
  );
}
