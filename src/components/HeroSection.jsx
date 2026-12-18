import { ArrowDown, Award, CalendarDays, Clock, MapPin, Sparkles, Users } from "lucide-react";
import { ravenxMeta } from "../data/ravenxData";
import { scrollToTarget } from "../js/smoothScroll";
import RavenXLogo from "./RavenXLogo";

export default function HeroSection() {
  return (
    <section id="home" className="rx-hero" data-scene="0">
      <div className="rx-hero-inner">
        <div className="rx-hero-pill">
          <Sparkles size={14} aria-hidden="true" />
          <span>HACK4TECH · {ravenxMeta.date.toUpperCase()} · GLA UNIVERSITY</span>
        </div>

        <RavenXLogo />

        <h1 className="rx-sr-only">
          RAVENX 2026 — {ravenxMeta.tagline}
        </h1>

        <p className="rx-hero-desc">
          An 8.5-hour all-girls hackathon uniting 135 innovators across 42 shortlisted teams.
        </p>

        <div className="rx-hero-meta-pills">
          <span className="rx-meta-chip">
            <CalendarDays size={15} aria-hidden="true" />
            {ravenxMeta.date}
          </span>
          <span className="rx-meta-chip">
            <Clock size={15} aria-hidden="true" />
            {ravenxMeta.timing}
          </span>
          <span className="rx-meta-chip">
            <MapPin size={15} aria-hidden="true" />
            Academic Block 11 (CSED)
          </span>
          <span className="rx-meta-chip">
            <Users size={15} aria-hidden="true" />
            135 Participants · 42 Teams
          </span>
        </div>

        <div className="rx-hero-cta-row">
          <a
            href="#about"
            className="rx-btn-primary"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("about", -96);
            }}
          >
            <span>Explore Event</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>

          <a
            href="#winners"
            className="rx-btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("winners", -96);
            }}
          >
            <Award size={16} aria-hidden="true" />
            <span>2026 Winners</span>
          </a>
        </div>
      </div>
    </section>
  );
}
