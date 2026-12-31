import { useEffect, useState, type MouseEvent } from "react";
import { CapabilitiesSection } from "./components/CapabilitiesSection";
import { CaseStudiesSection } from "./components/CaseStudiesSection";
import { CommandPalette } from "./components/CommandPalette";
import { ContactSection } from "./components/ContactSection";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { Logo } from "./components/Logo";
import { NowSection } from "./components/NowSection";
import { TechMarquee } from "./components/TechMarquee";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { getPortfolio } from "./data/portfolio";
import { useActiveSection } from "./hooks/useActiveSection";
import { useBlurOnInteraction } from "./hooks/useBlurOnInteraction";
import { useScrollProgress } from "./hooks/useScrollProgress";
import {
  applyDocumentLocale,
  readInitialLocale,
  saveLocale,
  type Locale,
} from "./i18n/locale";

const SECTION_IDS = ["cases", "capabilities", "now", "contact"] as const;

export function App() {
  const currentYear = new Date().getFullYear();
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const scrollProgress = useScrollProgress();
  useBlurOnInteraction();

  const { ui, profile, caseStudies, capabilities, now } = getPortfolio(locale);

  useEffect(() => {
    saveLocale(locale);
    applyDocumentLocale(locale, ui.meta);
  }, [locale, ui.meta]);

  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  function handleHeroMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  }

  const navItems = [
    { id: "cases", href: "#cases", label: ui.nav.cases },
    { id: "capabilities", href: "#capabilities", label: ui.nav.capabilities },
    { id: "now", href: "#now", label: ui.nav.now },
    { id: "contact", href: "#contact", label: ui.nav.contact },
  ] as const;

  return (
    <div id="top" className="page">
      <a href="#main-content" className="skip-link">
        {ui.skipToContent}
      </a>

      <header className="topbar">
        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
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
            <button
              type="button"
              className="palette-trigger"
              onClick={() => setPaletteOpen(true)}
              aria-label={ui.palette.triggerAria}
              title={ui.palette.triggerAria}
            >
              {ui.palette.triggerLabel}
            </button>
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
        <section className="hero" onMouseMove={handleHeroMouseMove}>
          <div className="hero-bg-grid" aria-hidden="true" />
          <div className="hero-spotlight" aria-hidden="true" />

          <div className="container hero-inner">
            <div className="hero-badge reveal-1">
              <span className="hero-dot" aria-hidden="true" />
              <span>
                {profile.availability} · {profile.location}
              </span>
            </div>

            <h1 className="hero-title reveal-2">{profile.name}</h1>
            <p className="hero-role reveal-3">
              <span className="hero-role-dash" aria-hidden="true" />
              {profile.role}
            </p>
            <p className="hero-summary reveal-3">{profile.summary}</p>

            <div className="hero-cta reveal-4">
              <a
                className="btn btn-primary btn-shimmer"
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.hero.telegramCta}
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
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

            <dl className="metrics-strip reveal-6">
              {profile.metrics.map((item) => (
                <div key={item.value} className="metric-item">
                  <dt className="metric-value">{item.value}</dt>
                  <dd className="metric-label">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <CaseStudiesSection
          cases={caseStudies}
          githubUrl={profile.githubUrl}
          ui={ui.cases}
        />

        <TechMarquee cases={caseStudies} ariaLabel={ui.marqueeAria} />

        <CapabilitiesSection
          capabilities={capabilities}
          ui={ui.capabilities}
        />

        <NowSection now={now} profile={profile} heroUi={ui.hero} />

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

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        profile={profile}
        cases={caseStudies}
        navUi={ui.nav}
        ui={ui.palette}
        locale={locale}
        onChangeLocale={setLocale}
      />
    </div>
  );
}
