import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { ProfileData, UiStrings } from "../data/portfolio";

type CopiedTarget = "telegram" | "email" | null;

interface ContactSectionProps {
  profile: ProfileData;
  ui: UiStrings["contact"];
}

export function ContactSection({ profile, ui }: ContactSectionProps) {
  const [copiedTarget, setCopiedTarget] = useState<CopiedTarget>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopy(
    target: Exclude<CopiedTarget, null>,
    value: string
  ) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTarget(target);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedTarget(null);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  }

  const emailCopyLabel =
    copiedTarget === "email"
      ? ui.copiedLabel
      : `${ui.copyPrefix} ${profile.email}`;

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-stage">
          <p className="section-kicker" data-reveal="up">
            {ui.kicker}
          </p>
          <h2
            id="contact-heading"
            className="contact-headline"
            data-reveal="up"
            style={{ "--reveal-delay": "70ms" } as CSSProperties}
          >
            {ui.directTitle}
          </h2>
          <p
            className="contact-desc"
            data-reveal="up"
            style={{ "--reveal-delay": "140ms" } as CSSProperties}
          >
            {ui.directDesc}
          </p>

          <div className="contact-links">
            <div
              className="contact-links-row"
              data-reveal="up"
              style={{ "--reveal-delay": "210ms" } as CSSProperties}
            >
              <a
                className="btn btn-primary btn-shimmer"
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.telegramCta}
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <button
                type="button"
                className="btn"
                onClick={() => handleCopy("telegram", profile.telegramHandle)}
                aria-live="polite"
              >
                {copiedTarget === "telegram"
                  ? ui.copiedLabel
                  : `${ui.copyPrefix} ${profile.telegramHandle}`}
              </button>
            </div>
            <div
              className="contact-links-row"
              data-reveal="up"
              style={{ "--reveal-delay": "280ms" } as CSSProperties}
            >
              <div className="btn-group">
                <a className="btn-group-main" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <button
                  type="button"
                  className="btn-group-action"
                  onClick={() => handleCopy("email", profile.email)}
                  aria-label={emailCopyLabel}
                  title={emailCopyLabel}
                  data-copied={copiedTarget === "email" ? "true" : undefined}
                >
                  {copiedTarget === "email" ? (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect
                        x="9"
                        y="9"
                        width="11"
                        height="11"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copiedTarget === "email" ? ui.copiedLabel : ""}
                </span>
              </div>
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
