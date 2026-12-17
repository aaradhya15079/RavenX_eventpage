import { ArrowUp, Mail, MapPin } from "lucide-react";
import { ravenxMeta } from "../data/ravenxData";
import { scrollToTarget } from "../js/smoothScroll";

export default function Footer() {
  const handleAnchor = (event, id) => {
    event.preventDefault();
    scrollToTarget(id, -96);
  };

  return (
    <footer className="rx-footer" data-scene="8">
      <div className="rx-container">
        <div className="rx-footer-legacy" data-reveal="">
          <span className="rx-eyebrow">✦ NEVERMORE · 2026 ✦</span>
          <h2>
            THE LEGACY IS <span>RAVENX.</span>
          </h2>
          <p>{ravenxMeta.mainTakeaway}</p>
        </div>

        <div className="rx-footer-card">
          <div className="rx-footer-col">
            <div className="rx-footer-brand">
              <img src="/images/h4t-logo.png" alt="Hack4Tech Logo" />
              <span>Hack4Tech · GLA University</span>
            </div>
            <p style={{ margin: 0, color: "var(--rx-silver)", fontSize: "0.86rem" }}>
              Empowering women technologists through real-world building and mentorship.
            </p>
          </div>

          <div className="rx-footer-col">
            <h4>Sections</h4>
            <nav className="rx-footer-links" aria-label="Footer navigation">
              <a href="#about" onClick={(e) => handleAnchor(e, "about")}>
                Overview
              </a>
              <a href="#domains" onClick={(e) => handleAnchor(e, "domains")}>
                Pillars &amp; Domains
              </a>
              <a href="#timeline" onClick={(e) => handleAnchor(e, "timeline")}>
                Timeline
              </a>
              <a href="#winners" onClick={(e) => handleAnchor(e, "winners")}>
                Winners
              </a>
              <a href="#standings" onClick={(e) => handleAnchor(e, "standings")}>
                Team Scores
              </a>
              <a href="#sponsors" onClick={(e) => handleAnchor(e, "sponsors")}>
                Sponsors
              </a>
            </nav>
          </div>

          <div className="rx-footer-col">
            <h4>Contact &amp; Venue</h4>
            <div className="rx-footer-contact">
              <a href="mailto:hack4tech@gla.ac.in" className="rx-footer-contact-row">
                <Mail size={15} aria-hidden="true" />
                <span>hack4tech@gla.ac.in</span>
              </a>
              <span className="rx-footer-contact-row">
                <MapPin size={15} aria-hidden="true" />
                <span>Block 11 (CSED), GLA University, Mathura</span>
              </span>
            </div>
          </div>
        </div>

        <div className="rx-footer-bottom">
          <span>© 2026 Hack4Tech Club · GLA University · RAVENX</span>
          <button
            type="button"
            className="rx-back-top"
            onClick={() => scrollToTarget("top")}
          >
            <span>Back to Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
