import {
  FaCogs,
  FaCode,
  FaPlug,
  FaHeadset,
  FaChartBar,
  FaUsers,
} from "react-icons/fa";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

const icons = [FaCogs, FaCode, FaPlug, FaHeadset, FaChartBar, FaUsers];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal>
          <div className="services-head">
            <div className="section-eyebrow">What I do</div>
            <h2 className="section-title">
              Services & <span>specialties</span>
            </h2>
            <p className="section-sub">
              Hands‑on Salesforce expertise across architecture, development,
              integration and signature‑level support — delivered with a deep
              focus on reliability and customer success.
            </p>
          </div>
        </Reveal>

        <div className="services-grid">
          {profile.services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={s.title} delay={i * 80}>
                <div className="service-card">
                  <div className="service-icon">
                    <Icon />
                  </div>
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-desc">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
