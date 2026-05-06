import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <Reveal>
          <div style={{ marginBottom: 28 }}>
            <div className="section-eyebrow">Toolbox</div>
            <h2 className="section-title">
              Skills & <span>technologies</span>
            </h2>
          </div>
        </Reveal>

        <div className="skills-grid">
          {profile.skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 80}>
              <div className="skill-card">
                <div className="skill-group">{group.group}</div>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
