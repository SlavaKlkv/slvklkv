import { useMemo, useState } from "react";
import { Logo } from "./components/Logo";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectCategory,
} from "./data/portfolio";

const CATEGORY_LABELS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "ai", label: "AI и агенты" },
  { id: "backend", label: "Backend" },
  { id: "infra", label: "Инфраструктура" },
];

export function App() {
  const [category, setCategory] = useState<ProjectCategory>("all");

  const visibleProjects = useMemo(() => {
    if (category === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.category === category);
  }, [category]);

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand" aria-label="Наверх">
            <Logo />
            <span>{PROFILE.brand}</span>
          </a>

          <nav className="nav" aria-label="Навигация по разделам">
            <a href="#experience">Опыт</a>
            <a href="#projects">Проекты</a>
            <a href="#skills">Навыки</a>
            <a href="#contact">Контакты</a>
          </nav>

          <div className="topbar-actions">
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <span className="hero-dot" aria-hidden="true" />
              <span>
                {PROFILE.location} · {PROFILE.english}
              </span>
            </div>

            <h1 className="hero-title">{PROFILE.name}</h1>
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-summary">{PROFILE.summary}</p>

            <div className="hero-cta">
              <a
                className="btn btn-primary"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                Открыть резюме (PDF)
              </a>
              <a
                className="btn"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn"
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Telegram {PROFILE.telegramHandle}
              </a>
            </div>

            <div className="metrics-grid">
              {PROFILE.metrics.map((item) => (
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
                <p className="section-kicker">Коммерческий и проектный опыт</p>
                <h2 className="section-title">Ключевые системы</h2>
              </div>
            </div>

            <div className="exp-list">
              {EXPERIENCE.map((item) => (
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
                <p className="section-kicker">GitHub · SlavaKlkv</p>
                <h2 className="section-title">Избранные репозитории</h2>
              </div>

              <div className="filter-bar" role="group" aria-label="Фильтр проектов">
                {CATEGORY_LABELS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={category === tab.id}
                    onClick={() => setCategory(tab.id)}
                  >
                    {tab.label}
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
                            Live
                          </a>
                        ) : null}
                        <a
                          className="project-link"
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Code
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
                <p className="section-kicker">Стек и компетенции</p>
                <h2 className="section-title">Навыки и технологии</h2>
              </div>
            </div>

            <div className="skills-grid">
              {SKILLS.map((group) => (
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
                <p className="section-kicker">Образование и связь</p>
                <h2 className="section-title">Контакты</h2>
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
                  Открыт к задачам по Python Backend, AI-инженерии, RAG-системам и
                  агентной автоматизации.
                </p>
                <div className="contact-links">
                  <a
                    className="btn btn-primary"
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Telegram {PROFILE.telegramHandle}
                  </a>
                  <a
                    className="btn"
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/SlavaKlkv
                  </a>
                  <a
                    className="btn"
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Резюме (Google Drive)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 {PROFILE.name}</span>
          <span>Python Backend &amp; AI Engineer · {PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}
