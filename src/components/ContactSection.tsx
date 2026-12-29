import { useState } from "react";
import { PROFILE } from "../data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyTelegram() {
    try {
      await navigator.clipboard.writeText(PROFILE.telegramHandle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">Образование и связь</p>
            <h2 id="contact-heading" className="section-title">
              Контакты
            </h2>
          </div>
        </div>

        <div className="two-col">
          <div className="card">
            <h3 className="skill-title">Образование</h3>
            <ul className="edu-list">
              {PROFILE.education.map((edu) => (
                <li key={edu.title} className="edu-item">
                  <span>{edu.title}</span>
                  <span className="edu-year">{edu.year}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="skill-title">Связаться напрямую</h3>
            <p className="project-desc">
              Рассматриваю full-time (удалённо / гибрид в Москве) и проектные
              задачи по fullstack-разработке (React / TypeScript + Python /
              FastAPI), веб-приложениям и AI-интеграциям.
            </p>
            <div className="contact-links">
              <a
                className="btn btn-primary"
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написать в Telegram
              </a>
              <button
                type="button"
                className="btn"
                onClick={handleCopyTelegram}
                aria-live="polite"
              >
                {copied ? "Скопировано ✓" : `Копировать ${PROFILE.telegramHandle}`}
              </button>
              <a
                className="btn"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/SlavaKlkv
              </a>
              <a
                className="btn"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Резюме (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
