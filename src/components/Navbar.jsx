import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { scrollToTarget } from "../js/smoothScroll";

const NAV_LINKS = [
  { id: "sponsors", label: "Sponsors" },
  { id: "about", label: "About" },
  { id: "domains", label: "Domains" },
  { id: "winners", label: "Winners" },
  { id: "standings", label: "Scores" },
  { id: "gallery", label: "Snapshots" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const anchorYRef = useRef(0);
  const directionRef = useRef(0);

  useEffect(() => {
    const sections = ["home", ...NAV_LINKS.map((item) => item.id)];

    const getScrollY = () =>
      Math.max(
        window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          0,
        0
      );

    const updateActiveSection = () => {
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

    const onScroll = () => {
      const currentY = getScrollY();
      const prevY = lastScrollYRef.current;
      const step = currentY - prevY;

      setScrolled(currentY > 36);

      if (currentY <= 72) {
        setHidden(false);
        directionRef.current = 0;
        anchorYRef.current = currentY;
      } else if (step !== 0) {
        const newDir = step > 0 ? 1 : -1;
        if (newDir !== directionRef.current) {
          directionRef.current = newDir;
          anchorYRef.current = prevY;
        }

        const traveled = Math.abs(currentY - anchorYRef.current);
        if (newDir === 1 && traveled >= 10 && currentY > 96) {
          setHidden(true);
        } else if (newDir === -1 && traveled >= 8) {
          setHidden(false);
        }
      }

      lastScrollYRef.current = currentY;
      updateActiveSection();
    };

    const onWheel = (event) => {
      const currentY = getScrollY();
      if (currentY <= 72) {
        setHidden(false);
        return;
      }
      if (event.deltaY > 4 && currentY > 96) {
        setHidden(true);
      } else if (event.deltaY < -4) {
        setHidden(false);
      }
    };

    lastScrollYRef.current = getScrollY();
    anchorYRef.current = lastScrollYRef.current;

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    setHidden(false);
    scrollToTarget(id, -96);
  };

  const isNavHidden = hidden && !mobileOpen;

  return (
    <header
      className={`rx-nav-wrap ${scrolled ? "is-scrolled" : ""} ${
        isNavHidden ? "is-hidden" : ""
      }`}
      aria-hidden={isNavHidden}
    >
      <nav className="rx-navbar" aria-label="RavenX primary navigation">
        <a
          href="#home"
          className="rx-brand"
          onClick={(e) => handleNavClick(e, "home")}
        >
          <img
            src="/images/ravenx-logo.png"
            alt="RAVENX — Her Power. Her Code. Her Future."
            className="rx-brand-logo"
            draggable="false"
          />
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
