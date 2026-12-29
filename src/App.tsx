import { ContactSection } from "./components/ContactSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { Logo } from "./components/Logo";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { PROFILE } from "./data/portfolio";
import { useActiveSection } from "./hooks/useActiveSection";

const NAV_ITEMS = [
  { id: "experience", href: "#experience", label: "Опыт" },
  { id: "projects", href: "#projects", label: "Проекты" },
  { id: "skills", href: "#skills", label: "Навыки" },
  { id: "contact", href: "#contact", label: "Контакты" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const currentYear = new Date().getFullYear();
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div id="top" className="page">
      <a href="#main-content" className="skip-link">
        Перейти к основному содержимому
      </a>

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand" aria-label="Наверх">
            <Logo />
            <span>{PROFILE.brand}</span>
          </a>

          <nav className="nav" aria-label="Навигация по разделам">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar-actions">
            <ThemeSwitcher />
          </div>
        </div>

        <nav className="mobile-nav" aria-label="Мобильная навигация по разделам">
          <div className="container mobile-nav-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <span className="hero-dot" aria-hidden="true" />
              <span>
                {PROFILE.availability} · {PROFILE.location} · {PROFILE.english}
              </span>
            </div>

            <h1 className="hero-title">{PROFILE.name}</h1>
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-summary">{PROFILE.summary}</p>

            <div className="hero-cta">
              <a
                className="btn btn-primary"
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написать в Telegram
              </a>
              <a
                className="btn"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Резюме (PDF)
              </a>
              <a
                className="btn"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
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

        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {currentYear} {PROFILE.name}
          </span>
          <span>
            {PROFILE.role} · {PROFILE.location}
          </span>
        </div>
      </footer>
    </div>
  );
}
