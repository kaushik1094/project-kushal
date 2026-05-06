import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${data.get("name") || "a visitor"}`
    );
    const body = encodeURIComponent(
      `${data.get("message") || ""}\n\n— ${data.get("name") || ""} (${data.get("email") || ""})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <div className="contact-info">
              <div className="section-eyebrow">Get in touch</div>
              <h2 className="section-title">
                Let&apos;s build something <span>great</span>
              </h2>
              <p>
                Whether you need a Salesforce sounding board, an architecture
                review or someone to help unblock a critical issue — I&apos;d
                love to hear from you.
              </p>
              <ul className="contact-list">
                <li>
                  <FaEnvelope />
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <FaPhoneAlt />
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                    {profile.phone}
                  </a>
                </li>
                <li>
                  <FaMapMarkerAlt />
                  <span>{profile.location}</span>
                </li>
                <li>
                  <FaLinkedin />
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/kushal-t
                  </a>
                </li>
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
              />
              <input type="text" name="subject" placeholder="Subject" />
              <textarea
                name="message"
                placeholder="How can I help?"
                required
              />
              <button type="submit" className="btn btn-primary">
                <FiSend /> Send message
              </button>
              {sent && (
                <div className="contact-success">
                  Opening your email client — thanks for reaching out!
                </div>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
