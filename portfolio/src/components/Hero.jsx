import { FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";
import { SiSalesforce } from "react-icons/si";
import { FiDownload } from "react-icons/fi";
import { profile } from "../data/profile";

export default function Hero() {
  const initials = profile.firstName.charAt(0) + profile.name.split(" ")[1].charAt(0);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-card">
          <div className="hero-grid">
            <div>
              <p className="hero-greeting">{profile.greeting}</p>
              <h2 className="hero-name">{profile.name}</h2>
              <h1 className="hero-title">{profile.role}</h1>
              <p className="hero-tagline">{profile.tagline}</p>

              <div className="hero-socials">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href={profile.trailhead}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Trailhead"
                >
                  <SiSalesforce />
                </a>
              </div>

              <div className="hero-cta">
                <a
                  className="btn btn-primary"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Hire Me
                </a>
                <a
                  className="btn btn-ghost"
                  href={profile.resumeFile}
                  download
                >
                  <FiDownload /> Download CV
                </a>
              </div>

              <div className="hero-stats">
                {profile.stats.map((s) => (
                  <div key={s.label} className="hero-stat">
                    <div className="hero-stat-value">{s.value}</div>
                    <div className="hero-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-portrait" aria-hidden="true">
              <div className="hero-orbit">
                <span />
                <span />
                <span />
              </div>
              <div className="hero-avatar">
                <div className="hero-monogram">{initials}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
