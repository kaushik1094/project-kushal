import { FaCheckCircle } from "react-icons/fa";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <div className="about-card">
              <div className="section-eyebrow">About me</div>
              <h2 className="section-title">
                Engineering reliable <span>Salesforce</span> outcomes
              </h2>
              <p className="about-body" style={{ marginTop: 16 }}>
                {profile.about.intro}
              </p>
              <div className="about-stat-grid">
                <div className="about-stat">
                  <strong>4.8 / 5</strong>
                  <span>Average CSAT</span>
                </div>
                <div className="about-stat">
                  <strong>Sev1</strong>
                  <span>Top performer</span>
                </div>
                <div className="about-stat">
                  <strong>Signature</strong>
                  <span>Customer support</span>
                </div>
                <div className="about-stat">
                  <strong>Mentor</strong>
                  <span>For new engineers</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <p className="about-body">{profile.about.body}</p>
              <ul className="about-highlights">
                {profile.about.highlights.map((h) => (
                  <li key={h}>
                    <FaCheckCircle />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
