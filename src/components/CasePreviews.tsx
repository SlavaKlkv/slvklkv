import { useState } from "react";
import type { Locale } from "../i18n/locale";

interface CasePreviewProps {
  caseId: string;
  locale: Locale;
}

/**
 * MP Autolisting — Telegram Mini App: два мобильных экрана рядом
 * (Мастер создания карточки + Дашборд) с живым взаимодействием.
 */
function MpAutolistingPreview({ locale }: { locale: Locale }) {
  const isRu = locale === "ru";
  const [step, setStep] = useState<0 | 1 | 2>(1);
  const [filter, setFilter] = useState<"all" | "ready" | "draft">("all");

  const steps = isRu
    ? ["1. Чат", "2. LLM", "3. Карточка"]
    : ["1. Chat", "2. LLM", "3. Card"];

  const items = [
    {
      id: "sku-1",
      name: isRu ? "Худи оверсайз, графит" : "Oversized Hoodie, Graphite",
      status: "ready" as const,
      mp: "WB · Ozon",
    },
    {
      id: "sku-2",
      name: isRu ? "Термокружка 450 мл" : "Thermal Mug 450 ml",
      status: "ready" as const,
      mp: "Ozon",
    },
    {
      id: "sku-3",
      name: isRu ? "Рюкзак городской 20L" : "City Backpack 20L",
      status: "draft" as const,
      mp: "WB",
    },
  ];

  const visibleItems =
    filter === "all" ? items : items.filter((i) => i.status === filter);

  return (
    <div
      className="preview-stage preview-stage--phones"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Экран 1: Мастер */}
      <div className="phone-frame">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-bar">
          <span className="phone-app-name">MP Wizard</span>
          <span className="phone-pill">TMA</span>
        </div>

        <div className="phone-tabs" role="tablist">
          {steps.map((label, idx) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={step === idx}
              className={`phone-tab ${step === idx ? "is-active" : ""}`}
              onClick={() => setStep(idx as 0 | 1 | 2)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="phone-body">
          {step === 0 && (
            <div className="phone-card">
              <span className="phone-label">
                {isRu ? "Входящее из Telegram" : "Telegram input"}
              </span>
              <p className="phone-text">
                {isRu
                  ? "«Худи 420 г/м², хлопок 80%, размеры S–XL, 3 фото прикреплены»"
                  : '"Hoodie 420gsm, 80% cotton, S–XL, 3 photos attached"'}
              </p>
              <button
                type="button"
                className="phone-cta"
                onClick={() => setStep(1)}
              >
                {isRu ? "Извлечь поля →" : "Extract fields →"}
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="phone-card">
              <span className="phone-label">
                {isRu ? "LLM-структура (Pydantic)" : "LLM Schema (Pydantic)"}
              </span>
              <div className="phone-kv">
                <span>{isRu ? "Ткань" : "Fabric"}</span>
                <strong>{isRu ? "Хлопок 80%" : "80% Cotton"}</strong>
              </div>
              <div className="phone-kv">
                <span>{isRu ? "Плотность" : "Weight"}</span>
                <strong>420 г/м²</strong>
              </div>
              <div className="phone-kv">
                <span>SEO</span>
                <strong>12 {isRu ? "ключей" : "tags"} ✓</strong>
              </div>
              <button
                type="button"
                className="phone-cta"
                onClick={() => setStep(2)}
              >
                {isRu ? "Предпросмотр →" : "Preview card →"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="phone-card">
              <span className="phone-label">
                {isRu ? "Готовая карточка" : "Ready listing"}
              </span>
              <p className="phone-title">
                {isRu ? "Худи оверсайз графит" : "Oversized Hoodie Graphite"}
              </p>
              <div className="phone-tags">
                <span>WB</span>
                <span>Ozon</span>
                <span>Schema ✓</span>
              </div>
              <button
                type="button"
                className="phone-cta"
                onClick={() => setStep(0)}
              >
                {isRu ? "Новая карточка" : "New listing"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Экран 2: Дашборд */}
      <div className="phone-frame">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-bar">
          <span className="phone-app-name">
            {isRu ? "Дашборд" : "Dashboard"}
          </span>
          <span className="phone-count">{visibleItems.length}</span>
        </div>

        <div className="phone-tabs">
          {(["all", "ready", "draft"] as const).map((key) => (
            <button
              key={key}
              type="button"
              className={`phone-tab ${filter === key ? "is-active" : ""}`}
              onClick={() => setFilter(key)}
            >
              {key === "all"
                ? isRu
                  ? "Все"
                  : "All"
                : key === "ready"
                  ? isRu
                    ? "Готово"
                    : "Ready"
                  : isRu
                    ? "Черновик"
                    : "Draft"}
            </button>
          ))}
        </div>

        <div className="phone-list">
          {visibleItems.map((item) => (
            <div key={item.id} className="phone-row">
              <div className="phone-row-main">
                <span className="phone-row-title">{item.name}</span>
                <span className="phone-row-sub">{item.mp}</span>
              </div>
              <span
                className={`phone-status phone-status--${item.status}`}
              >
                {item.status === "ready" ? "✓" : "…"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Enterprise Docs Assistant — RAG-поиск по документам с цитатами и источниками.
 */
function EntDocsAssistPreview({ locale }: { locale: Locale }) {
  const isRu = locale === "ru";
  const [queryIdx, setQueryIdx] = useState(0);

  const presets = isRu
    ? [
        {
          q: "Регламент деплоя в прод?",
          a: "Деплой проходит через PR в main с зелёным CI и авто-миграциями [1]. Откат выполняется тегом предыдущего релиза [2].",
          sources: ["deploy-runbook.md · §3.2", "ci-cd-policy.pdf · p.7"],
          latency: "8.1s · Qdrant + BM25",
        },
        {
          q: "Как оформить отпуск?",
          a: "Заявка подаётся за 14 дней в HR-портале и согласуется с тимлидом [1]. Неиспользованные дни переносятся автоматически [2].",
          sources: ["hr-handbook.docx · §4", "vacation-faq.md · p.2"],
          latency: "6.4s · Qdrant + BM25",
        },
      ]
    : [
        {
          q: "Production deploy policy?",
          a: "Deployments go via PR to main with green CI and automated migrations [1]. Rollbacks use the previous release tag [2].",
          sources: ["deploy-runbook.md · §3.2", "ci-cd-policy.pdf · p.7"],
          latency: "8.1s · Qdrant + BM25",
        },
        {
          q: "How to request PTO?",
          a: "Submit a request 14 days in advance in the HR portal for team lead approval [1]. Unused days roll over automatically [2].",
          sources: ["hr-handbook.docx · §4", "vacation-faq.md · p.2"],
          latency: "6.4s · Qdrant + BM25",
        },
      ];

  const active = presets[queryIdx];

  return (
    <div
      className="preview-stage preview-stage--window"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="ui-window-bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ui-window-title">Enterprise Docs RAG</span>
        <span className="ui-window-meta">{active.latency}</span>
      </div>

      <div className="rag-prompts">
        {presets.map((p, idx) => (
          <button
            key={p.q}
            type="button"
            className={`ui-chip-btn ${queryIdx === idx ? "is-active" : ""}`}
            onClick={() => setQueryIdx(idx)}
          >
            {p.q}
          </button>
        ))}
      </div>

      <div className="rag-answer">
        <p>{active.a}</p>
        <div className="rag-sources">
          {active.sources.map((src, i) => (
            <span key={src} className="rag-source-pill">
              [{i + 1}] {src}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Keitaro Campaign Manager — управление потоками и долями офферов.
 */
function KeitaroPreview({ locale }: { locale: Locale }) {
  const isRu = locale === "ru";
  const [splitA, setSplitA] = useState(65);
  const [paused, setPaused] = useState(false);

  const splitB = 100 - splitA;

  return (
    <div
      className="preview-stage preview-stage--window"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="ui-window-bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ui-window-title">Keitaro Admin API v1</span>
        <button
          type="button"
          className={`ui-chip-btn ${paused ? "" : "is-active"}`}
          onClick={() => setPaused((p) => !p)}
        >
          {paused
            ? isRu
              ? "Пауза"
              : "Paused"
            : isRu
              ? "Активен"
              : "Active"}
        </button>
      </div>

      <div className="keitaro-body">
        <div className="keitaro-bar" aria-hidden="true">
          <span style={{ width: `${splitA}%` }} className="keitaro-bar-a" />
          <span style={{ width: `${splitB}%` }} className="keitaro-bar-b" />
        </div>

        <div className="keitaro-rows">
          <div className="keitaro-row">
            <span>Offer A · EU Main</span>
            <strong>{splitA}%</strong>
          </div>
          <div className="keitaro-row">
            <span>Offer B · EU Fallback</span>
            <strong>{splitB}%</strong>
          </div>
        </div>

        <div className="keitaro-controls">
          {[50, 65, 80].map((val) => (
            <button
              key={val}
              type="button"
              className={`ui-chip-btn ${splitA === val ? "is-active" : ""}`}
              onClick={() => setSplitA(val)}
            >
              {val}/{100 - val}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Agency Leads CRM — таблица заявок с фильтром источника и сменой статуса.
 */
function AgencyLeadsPreview({ locale }: { locale: Locale }) {
  const isRu = locale === "ru";
  const [source, setSource] = useState<"all" | "bot" | "dm">("all");
  const [statuses, setStatuses] = useState<Record<string, number>>({
    l1: 1,
    l2: 0,
    l3: 2,
  });

  const stageNames = isRu
    ? ["Новая", "В работе", "Закрыта"]
    : ["New", "In progress", "Closed"];

  const leads = [
    { id: "l1", client: "@alex_mkt", src: "bot" as const, tag: "Bot" },
    { id: "l2", client: "@studio_k", src: "dm" as const, tag: "DM" },
    { id: "l3", client: "@ecom_pro", src: "bot" as const, tag: "Bot" },
  ];

  const visible =
    source === "all" ? leads : leads.filter((l) => l.src === source);

  function cycleStatus(id: string) {
    setStatuses((prev) => ({ ...prev, [id]: ((prev[id] ?? 0) + 1) % 3 }));
  }

  return (
    <div
      className="preview-stage preview-stage--window"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="ui-window-bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ui-window-title">Agency Leads CRM</span>
        <div className="crm-filters">
          {(["all", "bot", "dm"] as const).map((key) => (
            <button
              key={key}
              type="button"
              className={`ui-chip-btn ${source === key ? "is-active" : ""}`}
              onClick={() => setSource(key)}
            >
              {key === "all" ? (isRu ? "Все" : "All") : key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="crm-list">
        {visible.map((lead) => {
          const st = statuses[lead.id] ?? 0;
          return (
            <div key={lead.id} className="crm-row">
              <span className="crm-client">{lead.client}</span>
              <span className="crm-src">{lead.tag}</span>
              <button
                type="button"
                className="ui-chip-btn is-active"
                onClick={() => cycleStatus(lead.id)}
              >
                {stageNames[st]}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Photo Metadata AI — десктопное приложение Electron для фотостоков.
 */
function PhotoMetadataPreview({ locale }: { locale: Locale }) {
  const isRu = locale === "ru";
  const [photoIdx, setPhotoIdx] = useState(0);
  const [iptcSaved, setIptcSaved] = useState(true);

  const photos = [
    {
      file: "IMG_4821.jpg",
      title: isRu
        ? "Утренний туман над горным озером"
        : "Morning mist over alpine lake",
      tags: ["landscape", "mist", "sunrise", "nature"],
    },
    {
      file: "IMG_4835.jpg",
      title: isRu
        ? "Минималистичное рабочее место разработчика"
        : "Minimalist developer desk setup",
      tags: ["workspace", "minimal", "laptop", "studio"],
    },
  ];

  const active = photos[photoIdx];

  return (
    <div
      className="preview-stage preview-stage--window"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="ui-window-bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ui-window-title">Photo Metadata AI · Electron</span>
        <button
          type="button"
          className={`ui-chip-btn ${iptcSaved ? "is-active" : ""}`}
          onClick={() => setIptcSaved((v) => !v)}
        >
          {iptcSaved ? "IPTC ✓" : "CSV"}
        </button>
      </div>

      <div className="photo-app-body">
        <div className="photo-thumbs">
          {photos.map((p, idx) => (
            <button
              key={p.file}
              type="button"
              className={`photo-thumb ${photoIdx === idx ? "is-active" : ""}`}
              onClick={() => setPhotoIdx(idx)}
            >
              <span className="photo-thumb-box" aria-hidden="true" />
              <span>{p.file}</span>
            </button>
          ))}
        </div>

        <div className="photo-meta">
          <p className="photo-meta-title">{active.title}</p>
          <div className="photo-tags">
            {active.tags.map((t) => (
              <span key={t} className="rag-source-pill">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CasePreview({ caseId, locale }: CasePreviewProps) {
  switch (caseId) {
    case "marketplace-autolisting":
      return <MpAutolistingPreview locale={locale} />;
    case "ent_docs_assist":
      return <EntDocsAssistPreview locale={locale} />;
    case "keitaro-campaign-manager":
      return <KeitaroPreview locale={locale} />;
    case "agency_leads_crm":
      return <AgencyLeadsPreview locale={locale} />;
    case "photo_metadata_ai":
      return <PhotoMetadataPreview locale={locale} />;
    default:
      return null;
  }
}
