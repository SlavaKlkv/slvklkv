import type { CSSProperties } from "react";
import type { CapabilityItem, UiStrings } from "../data/portfolio";

interface CapabilitiesSectionProps {
  capabilities: CapabilityItem[];
  ui: UiStrings["capabilities"];
}

export function CapabilitiesSection({
  capabilities,
  ui,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="section"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <div className="section-header" data-reveal="up">
          <div>
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="capabilities-heading" className="section-title">
              {ui.title}
            </h2>
          </div>
        </div>

        <div className="capabilities-grid">
          {capabilities.map((item, idx) => (
            <article
              key={item.id}
              className="capability-card"
              data-reveal="up"
              style={{ "--reveal-delay": `${idx * 90}ms` } as CSSProperties}
            >
              <div className="capability-top">
                <span className="capability-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="capability-title">{item.title}</h3>
              </div>

              <p className="capability-desc">{item.description}</p>

              {item.proofLabel && (
                <div className="capability-proof">
                  <span className="capability-proof-label">
                    {ui.proofPrefix}
                  </span>{" "}
                  {item.proofUrl ? (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="capability-proof-link"
                    >
                      {item.proofLabel} ↗
                    </a>
                  ) : (
                    <span>{item.proofLabel}</span>
                  )}
                </div>
              )}

              <div className="chips">
                {item.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
