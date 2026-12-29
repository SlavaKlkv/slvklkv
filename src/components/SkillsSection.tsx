import type { SkillGroup, UiStrings } from "../data/portfolio";

interface SkillsSectionProps {
  skills: SkillGroup[];
  ui: UiStrings["skills"];
}

export function SkillsSection({ skills, ui }: SkillsSectionProps) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">{ui.kicker}</p>
            <h2 id="skills-heading" className="section-title">
              {ui.title}
            </h2>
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
  );
}
