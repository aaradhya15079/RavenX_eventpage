import {
  CalendarDays,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ravenxMeta, ravenxStats } from "../data/ravenxData";

export default function AboutSection() {
  return (
    <section id="about" className="rx-section" data-scene="2">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 01 · EVENT OVERVIEW ✦</span>
          <h2 className="rx-title">
            Where Women Turn Ideas <span>Into Innovation</span>
          </h2>
          <p className="rx-lead">
            For the first time ever, GLA University witnessed an all-girls hackathon—brought to life by Hack4Tech Club.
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

        <div className="rx-overview-bento">
          <article className="rx-panel-card rx-overview-story" data-reveal="">
            <div className="rx-overview-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>HACK4TECH · GLA UNIVERSITY</span>
            </div>

            <h3>Built for Fearless Collaboration</h3>
            <p>
              42 shortlisted teams from 257 registrations built prototypes at Block 11
              (CSED) across AI/ML, Cybersecurity, Cloud, and Web.
            </p>

            <blockquote className="rx-pull-quote">
              &ldquo;{ravenxMeta.mainTakeaway}&rdquo;
            </blockquote>
          </article>

          <article
            className="rx-panel-card rx-overview-details"
            data-reveal=""
            style={{ "--reveal-delay": "90ms" }}
          >
            <div className="rx-details-head">
              <h3>Event Snapshot</h3>
              <span>26 NOV 2026</span>
            </div>

            <ul className="rx-fact-list">
              <li className="rx-fact-item">
                <CalendarDays size={14} aria-hidden="true" />
                <div>
                  <span className="rx-fact-key">Schedule</span>
                  <strong>26 Nov · {ravenxMeta.timing}</strong>
                </div>
              </li>
              <li className="rx-fact-item">
                <Users size={14} aria-hidden="true" />
                <div>
                  <span className="rx-fact-key">Format</span>
                  <strong>{ravenxMeta.teamSize} · 42 Teams</strong>
                </div>
              </li>
              <li className="rx-fact-item">
                <ShieldCheck size={14} aria-hidden="true" />
                <div>
                  <span className="rx-fact-key">Portal</span>
                  <strong>{ravenxMeta.platform} · ₹99 / person</strong>
                </div>
              </li>
              <li className="rx-fact-item">
                <CheckCircle2 size={14} aria-hidden="true" />
                <div>
                  <span className="rx-fact-key">Mentors</span>
                  <strong>Dr. Praveen Mittal &amp; Dr. Shobhit Sachan</strong>
                </div>
              </li>
              <li className="rx-fact-item is-wide">
                <MapPin size={14} aria-hidden="true" />
                <div>
                  <span className="rx-fact-key">Venue</span>
                  <strong>Block 11 (CSED) · Udyamee Chaupal · Aarambh</strong>
                </div>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
