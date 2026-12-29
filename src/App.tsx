import { useEffect, useMemo, useState } from "react";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { Logo } from "./components/Logo";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { getPortfolio, type ProjectCategory } from "./data/portfolio";
import {
  applyDocumentLocale,
  readInitialLocale,
  saveLocale,
  type Locale,
} from "./i18n/locale";

const CATEGORY_ORDER: ProjectCategory[] = ["all", "ai", "backend", "infra"];

export function App() {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [category, setCategory] = useState<ProjectCategory>("all");

  const { ui, profile, experience, projects, skills } = getPortfolio(locale);

  useEffect(() => {
    saveLocale(locale);
    applyDocumentLocale(locale, ui.meta);
  }, [locale, ui.meta]);

  const visibleProjects = useMemo(() => {
    if (category === "all") return projects;
    return projects.filter((project) => project.category === category);
  }, [category, projects]);

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand" aria-label={ui.nav.toTopAria}>
            <Logo />
            <span>{profile.brand}</span>
          </a>

          <nav className="nav" aria-label={ui.nav.navAria}>
            <a href="#experience">{ui.nav.experience}</a>
            <a href="#projects">{ui.nav.projects}</a>
            <a href="#skills">{ui.nav.skills}</a>
            <a href="#contact">{ui.nav.contact}</a>
          </nav>

          <div className="topbar-actions">
            <LanguageSwitcher
              locale={locale}
              onChange={setLocale}
              ariaLabel={ui.lang.groupAria}
            />
            <ThemeSwitcher labels={ui.theme} />
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <span className="hero-dot" aria-hidden="true" />
              <span>
                {profile.location} · {profile.english}
              </span>
            </div>

            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-cta">
              <a
                className="btn btn-primary"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                {ui.hero.resumeCta}
              </a>
              <a
                className="btn"
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                {ui.hero.githubCta}
              </a>
              <a
                className="btn"
                href={profile.telegramUrl}
                target="_blank"
                rel="noreferrer"
              >
                {ui.hero.telegramCta} {profile.telegramHandle}
              </a>
            </div>

            <div className="metrics-grid">
              {profile.metrics.map((item) => (
                <div key={item.value} className="metric-card">
                  <div className="metric-value">{item.value}</div>
                  <div className="metric-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">{ui.experience.kicker}</p>
                <h2 className="section-title">{ui.experience.title}</h2>
              </div>
            </div>

            <div className="exp-list">
              {experience.map((item) => (
                <article key={item.id} className="card">
                  <div className="exp-top">
                    <h3 className="exp-title">{item.title}</h3>
                    <span className="exp-period">{item.period}</span>
                  </div>
                  <p className="exp-summary">{item.summary}</p>
                  {item.team ? <p className="exp-team">{item.team}</p> : null}

                  <ul className="exp-highlights">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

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

        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">{ui.projects.kicker}</p>
                <h2 className="section-title">{ui.projects.title}</h2>
              </div>

              <div
                className="filter-bar"
                role="group"
                aria-label={ui.projects.filterAria}
              >
                {CATEGORY_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={category === id}
                    onClick={() => setCategory(id)}
                  >
                    {ui.projects.categories[id]}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <article key={project.id} className="card project-card">
                  <div>
                    <div className="project-head">
                      <h3 className="project-name">{project.name}</h3>
                      <div className="project-links">
                        {project.liveUrl ? (
                          <a
                            className="project-link project-link-live"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {ui.projects.liveLink}
                          </a>
                        ) : null}
                        <a
                          className="project-link"
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {ui.projects.codeLink}
                        </a>
                      </div>
                    </div>
                    <p className="project-desc">{project.description}</p>
                  </div>

                  <div className="chips">
                    {project.stack.map((tech) => (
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

        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">{ui.skills.kicker}</p>
                <h2 className="section-title">{ui.skills.title}</h2>
              </div>
            </div>

            <div className="skills-grid">
              {skills.map((group) => (
                <div key={group.id} className="card">
                  <h3 className="skill-title">{group.title}</h3>
                  <div className="chips">
                    {group.items.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">{ui.contact.kicker}</p>
                <h2 className="section-title">{ui.contact.title}</h2>
              </div>
            </div>

            <div className="two-col">
              <div className="card">
                <h3 className="skill-title">{ui.contact.educationTitle}</h3>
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
                <h3 className="skill-title">{ui.contact.directTitle}</h3>
                <p className="project-desc">{ui.contact.directDesc}</p>
                <div className="contact-links">
                  <a
                    className="btn btn-primary"
                    href={profile.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.hero.telegramCta} {profile.telegramHandle}
                  </a>
                  <a
                    className="btn"
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/SlavaKlkv
                  </a>
                  <a
                    className="btn"
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.contact.resumeDriveCta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 {profile.name}</span>
          <span>
            {profile.role} · {profile.location}
          </span>
        </div>
      </footer>
    </div>
  );
}
