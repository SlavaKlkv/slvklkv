import { useState } from "react";
import type { ProfileData, UiStrings } from "../data/portfolio";

interface ContactSectionProps {
  profile: ProfileData;
  ui: UiStrings["contact"];
}

export function ContactSection({ profile, ui }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyTelegram() {
    try {
      await navigator.clipboard.writeText(profile.telegramHandle);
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
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="contact-heading" className="section-title">
              {ui.title}
            </h2>
          </div>
        </div>

        <div className="two-col">
          <div className="card">
            <h3 className="skill-title">{ui.educationTitle}</h3>
            <ul className="edu-list">
              {profile.education.map((edu) => (
                <li key={edu.title} className="edu-item">
                  <span>{edu.title}</span>
                  <span className="edu-year">{edu.year}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="skill-title">{ui.directTitle}</h3>
            <p className="project-desc">{ui.directDesc}</p>
            <div className="contact-links">
              <a
                className="btn btn-primary"
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.telegramCta}
              </a>
              <button
                type="button"
                className="btn"
                onClick={handleCopyTelegram}
                aria-live="polite"
              >
                {copied
                  ? ui.copiedLabel
                  : `${ui.copyPrefix} ${profile.telegramHandle}`}
              </button>
              <a
                className="btn"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/SlavaKlkv
              </a>
              <a
                className="btn"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.resumeCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
