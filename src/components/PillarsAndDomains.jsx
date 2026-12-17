import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import { ravenxDomains, ravenxPillars } from "../data/ravenxData";

const FLIP_DURATION_MS = 430;

export default function PillarsAndDomains() {
  const [flippedIndex, setFlippedIndex] = useState(null);
  const timerRef = useRef(null);
  const animatingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const toggleCard = (index) => {
    if (animatingRef.current) return;

    // Flipping closed or flipping first card: only one card rotates
    if (flippedIndex === null || flippedIndex === index) {
      animatingRef.current = true;
      setFlippedIndex(flippedIndex === index ? null : index);
      timerRef.current = window.setTimeout(() => {
        animatingRef.current = false;
      }, FLIP_DURATION_MS);
      return;
    }

    // Close the active card first, then rotate the newly clicked card sequentially
    animatingRef.current = true;
    setFlippedIndex(null);
    timerRef.current = window.setTimeout(() => {
      setFlippedIndex(index);
      timerRef.current = window.setTimeout(() => {
        animatingRef.current = false;
      }, FLIP_DURATION_MS);
    }, FLIP_DURATION_MS);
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

        <div className="rx-domains-subhead" data-reveal="">
          <span className="rx-eyebrow">✦ AREAS OF INVESTIGATION · TAP TO FLIP ✦</span>
          <h3>
            Competition <span>Domains</span>
          </h3>
        </div>

        <div className="rx-domains-grid">
          {ravenxDomains.map((domain, index) => {
            const isFlipped = flippedIndex === index;
            return (
              <button
                key={domain.number}
                type="button"
                className={`rx-domain-card ${isFlipped ? "is-flipped" : ""}`}
                onClick={() => toggleCard(index)}
                aria-pressed={isFlipped}
                data-reveal=""
                style={{ "--reveal-delay": `${index * 80}ms` }}
              >
                <div className="rx-domain-inner">
                  <div className="rx-domain-face rx-domain-front">
                    <div>
                      <span className="rx-domain-spell">{domain.spell}</span>
                      <h4 className="rx-domain-title">{domain.title}</h4>
                      <p className="rx-domain-summary">{domain.summary}</p>
                    </div>
                    <div className="rx-domain-foot">
                      <span>{domain.footer}</span>
                      <RotateCw size={14} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="rx-domain-face rx-domain-back">
                    <div>
                      <span className="rx-domain-spell">BRIEF · {domain.number}</span>
                      <h4 className="rx-domain-title">{domain.title}</h4>
                      <p className="rx-domain-summary">{domain.description}</p>
                    </div>
                    <div className="rx-domain-foot">
                      <span>RETURN</span>
                      <RotateCw size={14} aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
