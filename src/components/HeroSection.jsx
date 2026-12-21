import { ArrowDown, CalendarDays, Clock, MapPin, Sparkles, Users } from "lucide-react";
import { ravenxMeta } from "../data/ravenxData";
import { scrollToTarget } from "../js/smoothScroll";
import RavenXLogo from "./RavenXLogo";

export default function HeroSection() {
  return (
    <section id="home" className="rx-hero" data-scene="0">
      <div className="rx-hero-inner">
        <div className="rx-hero-pill">
          <Sparkles size={14} aria-hidden="true" />
          <span>POWERED BY</span>
          <span className="rx-hero-unstop-badge">
            <img
              src="/images/sponsors/unstop.png"
              alt="Unstop"
              className="rx-hero-unstop-logo"
              draggable="false"
            />
          </span>
        </div>

        <RavenXLogo />

        <p className="rx-hero-desc">
          A 9-hour all-girls hackathon uniting 87 registered teams at GLA University.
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
            87 Teams Registered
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
        </div>
      </div>
    </section>
  );
}
