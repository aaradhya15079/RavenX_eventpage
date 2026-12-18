import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  Compass,
  Shield,
} from "lucide-react";
import { ravenxDomains, ravenxPillars } from "../data/ravenxData";

const DOMAIN_ICONS = [Brain, Shield, Cloud, Code2];
const AUTO_ADVANCE_MS = 3800;

const DOMAIN_NOTES = [
  {
    label: "Team Eligibility",
    detail:
      "Open to all-female teams of 2–4 members across all academic years at GLA University.",
  },
  {
    label: "Build & Pitch Flow",
    detail:
      "Teams built prototypes from 10:00 AM, locked pitch decks at 12:00 PM, and presented at 3:00 PM.",
  },
  {
    label: "Partner Tooling",
    detail:
      "Finalists received .xyz domain, Lovable, and n8n credits to accelerate rapid prototyping.",
  },
];

export default function PillarsAndDomains() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = ravenxDomains.length;
  const activeDomain = ravenxDomains[activeIndex];

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="domains" className="rx-section" data-scene="2">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 02 · PILLARS &amp; DOMAINS ✦</span>
          <h2 className="rx-title">
            Four Pillars. <span>Four Frontiers.</span>
          </h2>
          <p className="rx-lead">
            Competitive selection paired with hands-on building across four technical tracks.
          </p>
        </div>

        <div className="rx-pillars-grid">
          {ravenxPillars.map((pillar, idx) => (
            <article
              key={pillar.roman}
              className="rx-pillar-card"
              data-reveal=""
              style={{ "--reveal-delay": `${idx * 70}ms` }}
            >
              <span className="rx-pillar-num">{pillar.roman}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>

        <div className="rx-prizes-domains" data-reveal="">
          <div className="rx-pd-head">
            <div className="rx-pd-head-left">
              <h3 className="rx-pd-title">
                Competition <span>Domains</span>
              </h3>
              <p className="rx-pd-sub">
                Four specialized innovation tracks explored by the 42 shortlisted teams across AI/ML,
                Security, Cloud infrastructure, and Full-Stack Web.
              </p>
            </div>

            <div className="rx-pd-head-right">
              <span className="rx-pd-pool-kicker">TECHNICAL TRACKS</span>
              <strong className="rx-pd-pool-val">4 Domains</strong>
              <span className="rx-pd-pool-sub">AI · Cyber · Cloud · Web</span>
            </div>
          </div>

          <div className="rx-pd-subbar">
            <div className="rx-pd-subbar-left">
              <Compass size={16} aria-hidden="true" />
              <h4>Track Explorer</h4>
            </div>
            <span className="rx-pd-subbar-right">135 innovators building</span>
          </div>

          <div
            className="rx-pd-deck-grid"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsPaused(false);
              }
            }}
          >
            <div className="rx-pd-stack" aria-label="Interactive domain card deck">
              {ravenxDomains.map((domain, idx) => {
                const offset = (idx - activeIndex + total) % total;
                const Icon = DOMAIN_ICONS[idx % DOMAIN_ICONS.length];
                const isFront = offset === 0;

                return (
                  <button
                    key={domain.number}
                    type="button"
                    className={`rx-pd-card ${isFront ? "is-front" : ""}`}
                    style={{
                      "--stack-offset": offset,
                      zIndex: total - offset,
                    }}
                    onClick={isFront ? handleNext : () => setActiveIndex(idx)}
                    aria-label={
                      isFront
                        ? `${domain.title} — click to view next domain`
                        : `Select ${domain.title}`
                    }
                  >
                    <div className="rx-pd-card-top">
                      <span className="rx-pd-card-badge">
                        TRACK {domain.number}
                      </span>
                      <span className="rx-pd-card-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                    </div>

                    <div className="rx-pd-card-center">
                      <strong className="rx-pd-card-title">{domain.title}</strong>
                      <span className="rx-pd-card-kicker">
                        • {domain.footer} •
                      </span>
                    </div>

                    <div className="rx-pd-card-foot">
                      <span>{domain.summary}</span>
                      <span className="rx-pd-swap-hint">TAP TO SWAP →</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rx-pd-detail">
              <div className="rx-pd-detail-top">
                <span className="rx-pd-detail-tag">
                  ◆ {activeDomain.tag}
                </span>
                <span className="rx-pd-detail-count">
                  {activeIndex + 1} / {total}
                </span>
              </div>

              <div className="rx-pd-detail-body" key={activeDomain.number}>
                <h5>{activeDomain.title}</h5>
                <p className="rx-pd-detail-summary">{activeDomain.summary}</p>
                <p className="rx-pd-detail-desc">{activeDomain.description}</p>
              </div>

              <div className="rx-pd-controls">
                <div className="rx-pd-dots" role="tablist" aria-label="Select competition domain">
                  {ravenxDomains.map((domain, idx) => (
                    <button
                      key={domain.number}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Jump to ${domain.title}`}
                      className={`rx-pd-dot ${idx === activeIndex ? "is-active" : ""}`}
                      onClick={() => setActiveIndex(idx)}
                    />
                  ))}
                </div>

                <div className="rx-pd-arrows">
                  <button
                    type="button"
                    className="rx-pd-arrow-btn"
                    onClick={handlePrev}
                    aria-label="Previous domain"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="rx-pd-arrow-btn"
                    onClick={handleNext}
                    aria-label="Next domain"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rx-pd-notes-grid">
            {DOMAIN_NOTES.map((note) => (
              <div key={note.label} className="rx-pd-note-card">
                <span>{note.label}</span>
                <p>{note.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
