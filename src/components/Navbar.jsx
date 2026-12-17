import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { ravenxMeta } from "../data/ravenxData";
import { scrollToTarget } from "../js/smoothScroll";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "domains", label: "Domains" },
  { id: "archives", label: "Black Book" },
  { id: "timeline", label: "Timeline" },
  { id: "winners", label: "Winners" },
  { id: "standings", label: "Scores" },
  { id: "sponsors", label: "Sponsors" },
  { id: "gallery", label: "Snapshots" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = ["home", ...NAV_LINKS.map((item) => item.id)];

    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) {
          current = id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollToTarget(id, -96);
  };

  return (
    <header className={`rx-nav-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="rx-navbar" aria-label="RavenX primary navigation">
        <a
          href="#home"
          className="rx-brand"
          onClick={(e) => handleNavClick(e, "home")}
        >
          <span className="rx-brand-gem" aria-hidden="true">
            ✦
          </span>
          <span className="rx-brand-name">RAVENX</span>
          <span className="rx-brand-tag">2026</span>
        </a>

        <div className="rx-nav-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`rx-nav-link ${activeId === link.id ? "is-active" : ""}`}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="rx-nav-actions">
          <a
            href={ravenxMeta.unstopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rx-nav-pill-btn"
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>Unstop</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="rx-mobile-btn"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="rx-mobile-drawer">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`rx-mobile-drawer-link ${activeId === link.id ? "is-active" : ""}`}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              <span>{link.label}</span>
              <span>→</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
