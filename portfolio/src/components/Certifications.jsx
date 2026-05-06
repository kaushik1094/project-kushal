import { SiSalesforce } from "react-icons/si";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <div className="certs-head">
            <div>
              <div className="section-eyebrow">Credentials</div>
              <h2 className="section-title">
                Salesforce <span>certifications</span>
              </h2>
              <p className="section-sub">
                11x Salesforce Certified across architect, developer, consultant
                and AI tracks.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="certs-grid">
          {profile.certifications.map((cert, i) => (
            <Reveal key={cert} delay={i * 50}>
              <div className="cert-card">
                <div className="cert-badge">
                  <SiSalesforce />
                </div>
                <div className="cert-name">{cert}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div style={{ marginTop: 64 }}>
            <div className="section-eyebrow">Recognition</div>
            <h2 className="section-title">
              Awards & <span>achievements</span>
            </h2>
          </div>
        </Reveal>

        <div className="achievements">
          {profile.achievements.map((a, i) => (
            <Reveal key={a} delay={i * 60}>
              <div className="achievement-card">{a}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
