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

        <div className="skills-index">
          {skills.map((group, idx) => (
            <div key={group.id} className="skill-row">
              <div className="skill-row-head">
                <span className="skill-row-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="skill-title">{group.title}</h3>
              </div>

              <div className="chips chips--flush">
                {group.items.map((skill) => (
                  <span key={skill} className="chip chip--interactive">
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
