import { useMemo, useState } from "react";
import { PROJECTS, type ProjectCategory } from "../data/portfolio";

const CATEGORY_LABELS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "live", label: "С демо" },
  { id: "fullstack", label: "Fullstack и UI" },
  { id: "ai", label: "AI и агенты" },
  { id: "backend", label: "Backend" },
];

const CATEGORY_COUNTS: Record<ProjectCategory, number> = PROJECTS.reduce(
  (acc, project) => {
    acc[project.category] += 1;
    if (project.liveUrl) acc.live += 1;
    return acc;
  },
  { all: PROJECTS.length, live: 0, fullstack: 0, ai: 0, backend: 0 }
);

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>("all");

  const visibleProjects = useMemo(() => {
    if (category === "all") return PROJECTS;
    if (category === "live") return PROJECTS.filter((project) => Boolean(project.liveUrl));
    return PROJECTS.filter((project) => project.category === category);
  }, [category]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">GitHub · SlavaKlkv</p>
            <h2 id="projects-heading" className="section-title">
              Избранные репозитории
            </h2>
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
                <span>{tab.label}</span>
                <span className="filter-count" aria-hidden="true">
                  {CATEGORY_COUNTS[tab.id]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Показано проектов: {visibleProjects.length}
        </p>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="card project-card">
              <div>
                <div className="project-head">
                  <div>
                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                  </div>
                  <div className="project-links">
                    {project.liveUrl ? (
                      <a
                        className="project-link project-link-live"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Открыть демо ${project.name}`}
                      >
                        Live
                      </a>
                    ) : null}
                    <a
                      className="project-link"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Исходный код ${project.name} на GitHub`}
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
  );
}
