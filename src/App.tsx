import { useEffect, useState } from "react";
import { ContactSection } from "./components/ContactSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { Logo } from "./components/Logo";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { getPortfolio } from "./data/portfolio";
import { useActiveSection } from "./hooks/useActiveSection";
import {
  applyDocumentLocale,
  readInitialLocale,
  saveLocale,
  type Locale,
} from "./i18n/locale";

const SECTION_IDS = ["experience", "projects", "skills", "contact"] as const;

export function App() {
  const currentYear = new Date().getFullYear();
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const activeSection = useActiveSection(SECTION_IDS);

  const { ui, profile, experience, projects, skills } = getPortfolio(locale);

  useEffect(() => {
    saveLocale(locale);
    applyDocumentLocale(locale, ui.meta);
  }, [locale, ui.meta]);

  const navItems = [
    { id: "experience", href: "#experience", label: ui.nav.experience },
    { id: "projects", href: "#projects", label: ui.nav.projects },
    { id: "skills", href: "#skills", label: ui.nav.skills },
    { id: "contact", href: "#contact", label: ui.nav.contact },
  ] as const;

  return (
    <div id="top" className="page">
      <a href="#main-content" className="skip-link">
        {ui.skipToContent}
      </a>

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand" aria-label={ui.nav.toTopAria}>
            <Logo />
            <span>{profile.brand}</span>
          </a>

          <nav className="nav" aria-label={ui.nav.navAria}>
            {navItems.map((item) => (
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
            <LanguageSwitcher
              locale={locale}
              onChange={setLocale}
              ariaLabel={ui.lang.groupAria}
            />
            <ThemeSwitcher labels={ui.theme} />
          </div>
        </div>

        <nav className="mobile-nav" aria-label={ui.nav.mobileNavAria}>
          <div className="container mobile-nav-inner">
            {navItems.map((item) => (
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
                {profile.availability} · {profile.location} · {profile.english}
              </span>
            </div>

            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-cta">
              <a
                className="btn btn-primary"
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.hero.telegramCta}
              </a>
              <a
                className="btn"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.hero.resumeCta}
              </a>
              <a
                className="btn"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.hero.githubCta}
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

        <ExperienceSection experience={experience} ui={ui.experience} />
        <ProjectsSection projects={projects} ui={ui.projects} />
        <SkillsSection skills={skills} ui={ui.skills} />
        <ContactSection profile={profile} ui={ui.contact} />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {currentYear} {profile.name}
          </span>
          <span>
            {profile.role} · {profile.location}
          </span>
        </div>
      </footer>
    </div>
  );
}
