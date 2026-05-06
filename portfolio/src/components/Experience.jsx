import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div>
            <div className="section-eyebrow">Career</div>
            <h2 className="section-title">
              Professional <span>experience</span>
            </h2>
            <p className="section-sub">
              7+ years at Salesforce — from associate engineer to acting
              Success Architect — delivering measurable outcomes for Signature
              customers.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {profile.experience.map((job, i) => (
            <Reveal key={job.role + job.start} delay={i * 100}>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-period">
                      {job.start} – {job.end}
                    </span>
                    {job.duration && <span>· {job.duration}</span>}
                    <span>{job.location}</span>
                  </div>
                  <h3 className="timeline-role">{job.role}</h3>
                  <div className="timeline-company">{job.company}</div>
                  <ul className="timeline-points">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div style={{ marginTop: 56 }}>
            <div className="section-eyebrow">Education</div>
            {profile.education.map((edu) => (
              <div key={edu.school} className="timeline-card" style={{ marginTop: 8 }}>
                <div className="timeline-meta">
                  <span className="timeline-period">{edu.period}</span>
                  <span>{edu.location}</span>
                </div>
                <h3 className="timeline-role">{edu.degree}</h3>
                <div className="timeline-company">{edu.school}</div>
                <p style={{ color: "var(--text-dim)", marginTop: 6 }}>
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
