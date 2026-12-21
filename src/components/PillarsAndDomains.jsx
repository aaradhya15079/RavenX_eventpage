import { useState } from "react";
import { ravenxDomains, ravenxPillars } from "../data/ravenxData";

export default function PillarsAndDomains() {
  const [activeIndex, setActiveIndex] = useState(0);
  const domain = ravenxDomains[activeIndex];

  return (
    <section id="domains" className="rx-section" data-scene="3">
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

        <div className="rx-ce-section" data-reveal="">
          <div className="rx-ce-header">
            <h3 className="rx-ce-heading">Competition Domains</h3>
            <p className="rx-ce-meta">
              <span className="rx-ce-meta-accent">4 Domains</span>
              <span className="rx-ce-meta-dot" aria-hidden="true">·</span>
              <span>4 PS Each</span>
            </p>
          </div>

          <article className="rx-ce-unified" key={domain.number}>
            <div className="rx-ce-unified-head">
              <div className="rx-ce-unified-id">
                <span className="rx-ce-eyebrow">
                  Track {domain.number} · {domain.footer}
                </span>
                <h4 className="rx-ce-unified-title">{domain.title}</h4>
              </div>

              <div className="rx-ce-switcher" role="tablist" aria-label="Switch domain">
                {ravenxDomains.map((item, idx) => (
                  <button
                    key={item.number}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    className={`rx-ce-switch-btn ${idx === activeIndex ? "is-active" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    {item.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="rx-ce-ps-matrix">
              {domain.problemStatements.map((ps) => (
                <div key={ps.code} className="rx-ce-ps-cell">
                  <div className="rx-ce-ps-head">
                    <span className="rx-ce-ps-code">{ps.code}</span>
                    <strong className="rx-ce-ps-title">{ps.title}</strong>
                  </div>
                  <p className="rx-ce-ps-desc">{ps.summary}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
