import { useMemo, useState, type MouseEvent } from "react";
import type { ProjectCategory, ProjectItem, UiStrings } from "../data/portfolio";

const CATEGORY_ORDER: ProjectCategory[] = [
  "all",
  "live",
  "fullstack",
  "ai",
  "backend",
];

interface ProjectsSectionProps {
  projects: ProjectItem[];
  ui: UiStrings["projects"];
}

export function ProjectsSection({ projects, ui }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [showAll, setShowAll] = useState(false);

  const categoryCounts = useMemo(
    () =>
      projects.reduce<Record<ProjectCategory, number>>(
        (acc, project) => {
          acc[project.category] += 1;
          if (project.liveUrl) acc.live += 1;
          return acc;
        },
        { all: projects.length, live: 0, fullstack: 0, ai: 0, backend: 0 }
      ),
    [projects]
  );

  const visibleProjects = useMemo(() => {
    if (category === "all") return showAll ? projects : projects.filter((project) => project.liveUrl);
    if (category === "live") {
      return projects.filter((project) => Boolean(project.liveUrl));
    }
    return projects.filter((project) => project.category === category);
  }, [category, projects, showAll]);

  function handleTileMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--py", `${e.clientY - rect.top}px`);
  }

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="projects-heading" className="section-title">
              {ui.title}
            </h2>
          </div>

          <div className="filter-bar" role="group" aria-label={ui.filterAria}>
            {CATEGORY_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                className="filter-btn"
                aria-pressed={category === id}
                onClick={() => { setCategory(id); if (id !== "all") setShowAll(false); }}
              >
                <span>{ui.categories[id]}</span>
                <span className="filter-count" aria-hidden="true">
                  {id === "all" && !showAll ? visibleProjects.length : categoryCounts[id]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {ui.shownCountPrefix} {visibleProjects.length}
        </p>

        <div className="projects-bento">
          {visibleProjects.map((project, idx) => {
            const isSpotlight = idx === 0 && category === "all";
            return (
              <article
                key={project.id}
                className={`project-tile ${isSpotlight ? "project-tile--wide" : ""}`}
                onMouseMove={handleTileMove}
              >
                <div className="project-tile-glow" aria-hidden="true" />
                {project.liveUrl ? (
                  <div className={`project-scene project-scene--${project.id}`} aria-hidden="true">
                    <div className="scene-window"><span /><span /><span /></div>
                    <div className="scene-lines"><i /><i /><i /></div>
                    <div className="scene-orb" />
                  </div>
                ) : null}
                <div className="project-tile-content">
                  <div className="project-head">
                    <div className="project-title-wrap">
                      <span className="project-index" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="project-name">{project.name}</h3>
                        <p className="project-tagline">{project.tagline}</p>
                      </div>
                    </div>

                    <div className="project-links">
                      {project.liveUrl ? (
                        <a
                          className="project-link project-link-live"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${ui.liveAriaPrefix} ${project.name}`}
                        >
                          <span className="live-pulse" aria-hidden="true" />
                          {ui.liveLink}
                        </a>
                      ) : null}
                      <a
                        className="project-link"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${ui.codeAriaPrefix} ${project.name} ${ui.codeAriaSuffix}`}
                      >
                        {ui.codeLink}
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
            );
          })}
        </div>
        {category === "all" ? (
          <button type="button" className="projects-more" aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>
            {showAll ? ui.showLess : `${ui.showAll} (${projects.length - visibleProjects.length})`}
            <span aria-hidden="true">{showAll ? "↑" : "↓"}</span>
          </button>
        ) : null}
      </div>
    </section>
  );
}
