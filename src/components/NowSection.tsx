import type { NowData, ProfileData, UiStrings } from "../data/portfolio";

interface NowSectionProps {
  now: NowData;
  profile: ProfileData;
  heroUi: UiStrings["hero"];
}

export function NowSection({ now, profile, heroUi }: NowSectionProps) {
  return (
    <section id="now" className="section" aria-labelledby="now-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">{now.kicker}</p>
            <h2 id="now-heading" className="section-title">
              {now.title}
            </h2>
          </div>
        </div>

        <div className="now-grid">
          <div className="now-focus">
            <h3 className="now-subheading">{now.focusTitle}</h3>
            <ul className="now-list">
              {now.focusItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="now-principles">
            <h3 className="now-subheading">{now.principlesTitle}</h3>
            <div className="principles-grid">
              {now.principles.map((principle, idx) => (
                <div key={principle.title} className="principle-item">
                  <span className="principle-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="principle-title">{principle.title}</h4>
                    <p className="principle-desc">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="now-footnote">
          {now.footnotePrefix}{" "}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {heroUi.resumeCta} ↗
          </a>{" "}
          {now.footnoteMiddle}{" "}
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {heroUi.githubCta} ↗
          </a>
          {now.footnoteSuffix}
        </p>
      </div>
    </section>
  );
}
