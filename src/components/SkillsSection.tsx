import { SKILLS } from "../data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">Стек и компетенции</p>
            <h2 id="skills-heading" className="section-title">
              Навыки и технологии
            </h2>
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
  );
}
