import type { CSSProperties } from "react";
import type { CapabilityItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";

interface CapabilitiesSectionProps {
  capabilities: CapabilityItem[];
  ui: UiStrings["capabilities"];
  locale: Locale;
}

const copy = {
  ru: {
    rag: ["Документы", "Поиск", "Ответ", "источники"],
    local: ["Локальная модель", "Данные внутри", "Контроль доступа"],
    fullstack: ["Интерфейс", "API", "Telegram"],
    desktop: ["Фото", "Документы", "Обработка", "Экспорт"],
    backend: ["Событие", "Очередь", "Сервис", "Данные", "Метрики"],
    infra: ["Трафик", "Защита", "Сервисы", "Резерв"],
  },
  en: {
    rag: ["Documents", "Search", "Answer", "sources"],
    local: ["Local model", "Data stays inside", "Access control"],
    fullstack: ["Interface", "API", "Telegram"],
    desktop: ["Photos", "Documents", "Processing", "Export"],
    backend: ["Event", "Queue", "Service", "Data", "Metrics"],
    infra: ["Traffic", "Security", "Services", "Backup"],
  },
} as const;

function CapabilityScene({ id, locale }: { id: string; locale: Locale }) {
  const labels = copy[locale];

  switch (id) {
    case "ai-rag":
      return <div className="scene-rag">
        <div className="scene-rag-papers"><span /><span /><span /><b>{labels.rag[0]}</b></div>
        <div className="scene-rag-search"><span className="scene-rag-lens" /><b>{labels.rag[1]}</b></div>
        <div className="scene-rag-answer"><span>{labels.rag[2]}</span><i /><i /><small>↗ {labels.rag[3]}</small></div>
      </div>;
    case "local-ai-agents":
      return <div className="scene-local">
        <span className="scene-local-orbit scene-local-orbit--outer" />
        <span className="scene-local-orbit scene-local-orbit--inner" />
        <span className="scene-local-center">✦<b>{labels.local[0]}</b></span>
        <span className="scene-local-note scene-local-note--top">⌁ {labels.local[1]}</span>
        <span className="scene-local-note scene-local-note--bottom">◇ {labels.local[2]}</span>
      </div>;
    case "fullstack-tma":
      return <div className="scene-fullstack">
        <div className="scene-fullstack-browser"><span className="scene-fullstack-dots">•••</span><span className="scene-fullstack-line" /><span className="scene-fullstack-line" /><b>{labels.fullstack[0]}</b></div>
        <div className="scene-fullstack-link"><span /><b>{labels.fullstack[1]}</b></div>
        <div className="scene-fullstack-phone"><span className="scene-fullstack-phone-head" /><span className="scene-fullstack-message">↗</span><b>{labels.fullstack[2]}</b></div>
      </div>;
    case "desktop-multimodal":
      return <div className="scene-desktop">
        <div className="scene-desktop-inputs"><span>◫ {labels.desktop[0]}</span><span>▤ {labels.desktop[1]}</span></div>
        <div className="scene-desktop-core"><span className="scene-desktop-spark">✳</span><b>{labels.desktop[2]}</b></div>
        <div className="scene-desktop-output"><span>↓</span><b>{labels.desktop[3]}</b><i /><i /></div>
      </div>;
    case "backend-architecture":
      return <div className="scene-backend">
        <span className="scene-backend-origin">● <b>{labels.backend[0]}</b></span>
        <span className="scene-backend-rail" />
        <div className="scene-backend-branches"><span>{labels.backend[1]}</span><span>{labels.backend[2]}</span><span>{labels.backend[3]}</span></div>
        <span className="scene-backend-metrics">↗ {labels.backend[4]}</span>
      </div>;
    case "infra-networking":
      return <div className="scene-infra">
        <span className="scene-infra-source">↗<b>{labels.infra[0]}</b></span>
        <span className="scene-infra-shield">⬡<b>{labels.infra[1]}</b></span>
        <div className="scene-infra-targets"><span>◉ {labels.infra[2]}</span><span>↺ {labels.infra[3]}</span></div>
      </div>;
    default:
      return null;
  }
}

export function CapabilitiesSection({ capabilities, ui, locale }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="section" aria-labelledby="capabilities-heading">
      <div className="container">
        <div className="section-header" data-reveal="up">
          <div>
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="capabilities-heading" className="section-title">{ui.title}</h2>
          </div>
        </div>
        <div className="capabilities-list">
          {capabilities.map((item, idx) => (
            <article
              key={item.id}
              className={`capability-row capability-row--${item.id}`}
              data-reveal="up"
              style={{ "--reveal-delay": `${idx * 70}ms` } as CSSProperties}
            >
              <div className="capability-copy">
                <div className="capability-top">
                  <span className="capability-num" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
                  <h3 className="capability-title">{item.title}</h3>
                </div>
                <p className="capability-desc">{item.description}</p>
              </div>
              <div className="capability-visual" aria-hidden="true"><CapabilityScene id={item.id} locale={locale} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
