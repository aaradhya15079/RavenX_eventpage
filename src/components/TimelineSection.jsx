import {
  Award,
  Coffee,
  Presentation,
  Rocket,
  Sparkles,
  Trophy,
  UserCheck,
  Users,
} from "lucide-react";
import { ravenxTimeline } from "../data/ravenxData";

const TIMELINE_ICONS = {
  "CHECK-IN": UserCheck,
  KICKOFF: Rocket,
  INAUGURATION: Sparkles,
  DEADLINE: Presentation,
  BREAK: Coffee,
  PARTNER: Users,
  EVALUATION: Award,
  FINALE: Trophy,
};

export default function TimelineSection() {
  return (
    <section id="timeline" className="rx-section rx-tl-section" data-scene="4">
      <div className="rx-container rx-tl-container">
        <div className="rx-tl-head" data-reveal="">
          <div className="rx-tl-pill">
            <span className="rx-tl-pill-dot" aria-hidden="true" />
            <span>OFFICIAL SCHEDULE</span>
          </div>

          <h2 className="rx-tl-title">Event Timeline</h2>

          <p className="rx-tl-lead">
            The 8.5-hour roadmap for RAVENX 2026 at GLA University (Block 11, CSED).
            Follow each milestone from 9:00 AM check-in to the 5:30 PM awards ceremony.
          </p>

          <div className="rx-tl-divider" aria-hidden="true">
            <span className="rx-tl-divider-line is-left" />
            <span className="rx-tl-divider-diamond" />
            <span className="rx-tl-divider-line is-right" />
          </div>
        </div>

        <div className="rx-tl-rail-wrap">
          <div className="rx-tl-center-line" aria-hidden="true" />

          <div className="rx-tl-list">
            {ravenxTimeline.map((item, idx) => {
              const Icon = TIMELINE_ICONS[item.phase] || Sparkles;
              const isCardLeft = idx % 2 === 0;

              return (
                <article
                  key={item.time}
                  className={`rx-tl-row ${isCardLeft ? "is-card-left" : "is-card-right"}`}
                  data-reveal=""
                  style={{ "--reveal-delay": `${(idx % 4) * 65}ms` }}
                >
                  <div className="rx-tl-node" aria-hidden="true">
                    <Icon className="rx-tl-node-icon" size={20} />
                  </div>

                  <div className="rx-tl-col rx-tl-col-card">
                    <div className="rx-tl-mobile-time">{item.time}</div>
                    <div className="rx-tl-card">
                      <span className="rx-tl-phase">{item.phase}</span>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </div>

                  <div className="rx-tl-col rx-tl-col-time">
                    <span className="rx-tl-time">{item.time}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
