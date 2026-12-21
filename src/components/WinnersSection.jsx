import { Award, UserCheck } from "lucide-react";
import { ravenxLeadership, ravenxWinners } from "../data/ravenxData";

const TIER_KEYS = ["gold", "silver", "bronze"];

export default function WinnersSection() {
  return (
    <section id="winners" className="rx-section" data-scene="4">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 03 · CHAMPIONS&apos; HALL ✦</span>
          <h2 className="rx-title">
            RAVENX 2026 <span>Winners</span>
          </h2>
          <p className="rx-lead">
            Three standout all-female teams crowned at the closing awards ceremony.
          </p>
        </div>

        <div className="rx-winners-row">
          {ravenxWinners.map((winner, idx) => {
            const tier = TIER_KEYS[idx] || "bronze";

            return (
              <article
                key={winner.team}
                className={`rx-trophy-card is-${tier}`}
                data-reveal=""
                style={{ "--reveal-delay": `${idx * 80}ms` }}
              >
                <div className="rx-trophy-frame">
                  <img
                    src={winner.photo}
                    alt={`${winner.team} — ${winner.rank}`}
                  />
                </div>

                <div className="rx-trophy-body">
                  <span className={`rx-trophy-rank is-${tier}`}>
                    <Award size={12} aria-hidden="true" />
                    <span>{winner.rank}</span>
                  </span>

                  <h3 className="rx-trophy-team">{winner.team}</h3>
                  <span className="rx-trophy-title">{winner.title}</span>

                  <p className="rx-trophy-members">
                    {winner.members.join(" · ")}
                  </p>

                  <div className="rx-trophy-reward">{winner.reward}</div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="rx-leadership-grid">
          <div className="rx-leadership-box" data-reveal="">
            <h4>Club Mentors</h4>
            <div className="rx-mentor-list">
              {ravenxLeadership.mentors.map((mentor) => (
                <div key={mentor.name} className="rx-mentor-item">
                  <strong>{mentor.name}</strong>
                  <span>{mentor.role}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rx-leadership-box"
            data-reveal=""
            style={{ "--reveal-delay": "80ms" }}
          >
            <h4>Evaluation Panel</h4>
            <div className="rx-judge-pills">
              {ravenxLeadership.judges.map((judge) => (
                <span key={judge} className="rx-judge-pill">
                  <UserCheck size={15} aria-hidden="true" />
                  {judge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
