import { ArrowLeft, ArrowUp, Mail, MapPin } from "lucide-react";
import { ravenxMeta } from "../data/ravenxData";
import { scrollToTarget } from "../js/smoothScroll";

function LinkedInIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      <section className="rx-footer" data-scene="7" aria-label="RavenX legacy">
        <div className="rx-container">
          <div className="rx-footer-legacy" data-reveal="">
            <h2>
              THE LEGACY IS <span>RAVENX.</span>
            </h2>
            <p>{ravenxMeta.mainTakeaway}</p>
            <div className="rx-footer-legacy-actions">
              <a
                href="https://www.hack4techglau.tech/events"
                className="rx-btn-return-events"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Return to All Events</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="h4t-footer">
        <div className="h4t-footer-container">
          <div className="h4t-footer-grid">
            <div className="h4t-footer-brand">
              <a
                href="https://www.hack4techglau.tech/"
                aria-label="Hack4Tech Home"
                className="h4t-footer-logo-link"
              >
                <img src="/images/h4t-logo.webp" alt="Hack4Tech Logo" />
              </a>
              <p className="h4t-footer-description">
                A student-led technical community at GLA University empowering students
                with industry-level skills.
              </p>
              <div className="h4t-footer-affiliation">
                <span className="h4t-footer-affiliation-dot" aria-hidden="true" />
                <span>GLA University · Mathura, UP</span>
              </div>
            </div>

            <div className="h4t-footer-col">
              <h4>Quick Links</h4>
              <ul className="h4t-footer-links">
                <li>
                  <a href="https://www.hack4techglau.tech/about">About</a>
                </li>
                <li>
                  <a href="https://www.hack4techglau.tech/team">Our Team</a>
                </li>
                <li>
                  <a href="https://www.hack4techglau.tech/events">Events</a>
                </li>
                <li>
                  <a href="https://www.hack4techglau.tech/contact">Contact</a>
                </li>
              </ul>
            </div>

            <div className="h4t-footer-col">
              <h4>Contact &amp; Connect</h4>
              <div className="h4t-footer-contact-list">
                <div className="h4t-footer-contact-item">
                  <span
                    className="h4t-footer-icon-circle is-location"
                    aria-hidden="true"
                  >
                    <MapPin size={14} />
                  </span>
                  <span>GLA University, Mathura</span>
                </div>
                <a
                  href="mailto:hack4tech@gla.ac.in"
                  className="h4t-footer-contact-item is-link"
                >
                  <span className="h4t-footer-icon-circle is-mail" aria-hidden="true">
                    <Mail size={14} />
                  </span>
                  <span>hack4tech@gla.ac.in</span>
                </a>
                <a
                  href="https://www.linkedin.com/company/hack4tech-glau/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h4t-footer-contact-item is-link"
                >
                  <span
                    className="h4t-footer-icon-circle is-linkedin"
                    aria-hidden="true"
                  >
                    <LinkedInIcon />
                  </span>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/hack4tech.glau/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h4t-footer-contact-item is-link"
                >
                  <span
                    className="h4t-footer-icon-circle is-instagram"
                    aria-hidden="true"
                  >
                    <InstagramIcon />
                  </span>
                  <span>Instagram (@hack4tech.glau)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="h4t-footer-bottom">
            <span className="h4t-footer-copy">
              © 2026 Hack4Tech · GLA University. All rights reserved.
            </span>
            <button
              type="button"
              className="h4t-footer-back-to-top"
              onClick={() => scrollToTarget("top")}
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
