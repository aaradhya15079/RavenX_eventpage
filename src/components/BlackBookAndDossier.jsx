import { useEffect, useState } from "react";
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { blackBookChapters, ravenxMeta } from "../data/ravenxData";

export default function BlackBookAndDossier() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(true);

  useEffect(() => {
    if (
      manualLock ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveChapter((prev) => (prev + 1) % blackBookChapters.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [manualLock]);

  const current = blackBookChapters[activeChapter];

  return (
    <section id="archives" className="rx-section" data-scene="3">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 03 · NEVERMORE CODEX ✦</span>
          <h2 className="rx-title">
            Wednesday&apos;s Little <span>Black Book</span>
          </h2>
          <p className="rx-lead">
            Four midnight mandates &amp; the verified post-event dossier.
          </p>
        </div>

        <div className="rx-archives-layout">
          <article className="rx-blackbook" data-reveal="">
            <div className="rx-blackbook-header">
              <span>NEVERMORE ARCHIVE · 2026</span>
              <span>
                <BookOpen size={14} style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
                {current.chapter} / 04
              </span>
            </div>

            <h3 className="rx-blackbook-title">
              The Four <span>Mandates</span>
            </h3>

            <div className="rx-blackbook-tabs" role="tablist" aria-label="Black Book chapters">
              {blackBookChapters.map((item, idx) => (
                <button
                  key={item.chapter}
                  type="button"
                  role="tab"
                  aria-selected={activeChapter === idx}
                  className={`rx-chapter-tab ${activeChapter === idx ? "is-active" : ""}`}
                  onClick={() => {
                    setManualLock(true);
                    setActiveChapter(idx);
                  }}
                >
                  <span>{item.chapter}</span>
                  <span>{item.title}</span>
                </button>
              ))}
            </div>

            <div className="rx-blackbook-page" key={current.chapter} aria-live="polite">
              <span className="rx-page-mandate">{current.mandate}</span>
              <h4>{current.title}</h4>
              <p>{current.body}</p>
              <div className="rx-page-deliverable">{current.deliverable}</div>
            </div>
          </article>

          <aside
            className={`rx-dossier-card ${dossierOpen ? "is-open" : ""}`}
            data-reveal=""
            style={{ "--reveal-delay": "90ms" }}
          >
            <div className="rx-dossier-top">
              <div className="rx-wax-seal" aria-hidden="true">
                R
              </div>
              <span className="rx-classified-stamp">CASE NO. 026</span>
            </div>

            <h3>Mission File</h3>
            <p className="rx-dossier-sub">HACK4TECH · GLA UNIVERSITY</p>

            <button
              type="button"
              className="rx-dossier-toggle"
              aria-expanded={dossierOpen}
              onClick={() => setDossierOpen((open) => !open)}
            >
              <span>{dossierOpen ? "Seal Dossier" : "Unseal Dossier"}</span>
              {dossierOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            <div className="rx-dossier-body">
              <div className="rx-dossier-body-inner">
                <div className="rx-dossier-grid">
                  <div className="rx-dossier-cell">
                    <span>DATE</span>
                    <strong>{ravenxMeta.date}</strong>
                  </div>
                  <div className="rx-dossier-cell">
                    <span>TIMING</span>
                    <strong>{ravenxMeta.timing}</strong>
                  </div>
                  <div className="rx-dossier-cell">
                    <span>VENUE</span>
                    <strong>Block 11 (CSED) · Udyamee Chaupal</strong>
                  </div>
                  <div className="rx-dossier-cell">
                    <span>TEAMS</span>
                    <strong>42 of 87 Shortlisted</strong>
                  </div>
                  <div className="rx-dossier-cell">
                    <span>ATTENDEES</span>
                    <strong>135 Female Innovators</strong>
                  </div>
                  <div className="rx-dossier-cell">
                    <span>PROTOCOL</span>
                    <strong>2–4 Members · ₹99 / Head</strong>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
