import { CalendarDays, CheckCircle2, Compass, MapPin, ShieldCheck, Users } from "lucide-react";
import { ravenxMeta, ravenxStats } from "../data/ravenxData";

export default function AboutSection() {
  return (
    <section id="about" className="rx-section" data-scene="1">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 01 · EVENT OVERVIEW ✦</span>
          <h2 className="rx-title">
            Where Women Turn Ideas <span>Into Innovation</span>
          </h2>
          <p className="rx-lead">
            An all-girls hackathon by Hack4Tech Club, GLA University — built for fearless collaboration.
          </p>
        </div>

        <div className="rx-stats-grid">
          {ravenxStats.map((stat, idx) => (
            <article
              key={stat.label}
              className="rx-stat-card"
              data-reveal=""
              style={{ "--reveal-delay": `${idx * 70}ms` }}
            >
              <span className="rx-stat-value">{stat.value}</span>
              <span className="rx-stat-label">{stat.label}</span>
              <span className="rx-stat-sublabel">{stat.sublabel}</span>
            </article>
          ))}
        </div>

        <div className="rx-about-grid">
          <article className="rx-panel-card rx-emblem-card" data-reveal="">
            <div className="rx-crest-ring" aria-hidden="true">
              <Compass size={32} />
            </div>
            <h3>Nevermore Society</h3>
            <p className="rx-emblem-quote">&ldquo;{ravenxMeta.mainTakeaway}&rdquo;</p>
          </article>

          <article
            className="rx-panel-card rx-story-card"
            data-reveal=""
            style={{ "--reveal-delay": "80ms" }}
          >
            <h3>The Programme</h3>
            <p>
              From 9:00 AM entry at Academic Block 11 (CSED) to the 5:30 PM finale, 42 shortlisted
              teams built solutions across AI &amp; ML, Cybersecurity, Cloud, and Web Development.
            </p>
            <blockquote className="rx-pull-quote">
              &ldquo;A celebration of young women building confidence and finding their place in innovation.&rdquo;
            </blockquote>
          </article>

          <article
            className="rx-panel-card rx-blueprint-card"
            data-reveal=""
            style={{ "--reveal-delay": "160ms" }}
          >
            <h3>Key Details</h3>
            <ul className="rx-fact-list">
              <li className="rx-fact-item">
                <CalendarDays size={16} aria-hidden="true" />
                <span>
                  <strong>Date:</strong> {ravenxMeta.date}
                </span>
              </li>
              <li className="rx-fact-item">
                <MapPin size={16} aria-hidden="true" />
                <span>
                  <strong>Venues:</strong> {ravenxMeta.venue}
                </span>
              </li>
              <li className="rx-fact-item">
                <Users size={16} aria-hidden="true" />
                <span>
                  <strong>Format:</strong> {ravenxMeta.teamSize}
                </span>
              </li>
              <li className="rx-fact-item">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>
                  <strong>Portal:</strong> {ravenxMeta.platform} · {ravenxMeta.feeNote}
                </span>
              </li>
              <li className="rx-fact-item">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>
                  <strong>Mentors:</strong> Dr. Praveen Mittal &amp; Dr. Shobhit Sachan
                </span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
