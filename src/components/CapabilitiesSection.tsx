import type { CSSProperties } from "react";
import type { CapabilityItem, UiStrings } from "../data/portfolio";
import type { Locale } from "../i18n/locale";

interface CapabilitiesSectionProps {
  capabilities: CapabilityItem[];
  ui: UiStrings["capabilities"];
  locale: Locale;
}

const diagramCopy = {
  ru: [
    ["Документы", "Поиск + OCR", "Ответ с источниками"],
    ["Данные внутри", "Локальная модель", "Агент под контролем"],
    ["Интерфейс", "API + данные", "Web / Telegram"],
    ["Фото + документы", "Модели + обработка", "Метаданные + экспорт"],
    ["Событие", "Очередь + сервисы", "Наблюдаемость"],
    ["Трафик", "Маршрутизация + защита", "Сервисы + резерв"],
  ],
  en: [
    ["Documents", "Search + OCR", "Cited answers"],
    ["Private data", "Local model", "Guarded agent"],
    ["Interface", "API + data", "Web / Telegram"],
    ["Media + documents", "Models + processing", "Metadata + export"],
    ["Event", "Queue + services", "Observability"],
    ["Traffic", "Routing + security", "Services + backup"],
  ],
} as const;

export function CapabilitiesSection({ capabilities, ui, locale }: CapabilitiesSectionProps) {
  const diagrams = diagramCopy[locale];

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
              <div className="capability-visual" aria-hidden="true">
                <div className="capability-diagram">
                  {diagrams[idx].map((label, step) => (
                    <div className="capability-step" key={label}>
                      <span className="capability-step-index">0{step + 1}</span>
                      <span className="capability-step-label">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
