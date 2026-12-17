import { Award, UserCheck } from "lucide-react";
import { ravenxLeadership, ravenxWinners } from "../data/ravenxData";

export default function WinnersSection() {
  return (
    <section id="winners" className="rx-section" data-scene="5">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 05 · CHAMPIONS&apos; HALL ✦</span>
          <h2 className="rx-title">
            RAVENX 2026 <span>Winners</span>
          </h2>
          <p className="rx-lead">
            Three standout all-female teams crowned at the 5:30 PM closing ceremony.
          </p>
        </div>

        <div className="rx-winners-grid">
          {ravenxWinners.map((winner, idx) => (
            <article
              key={winner.team}
              className={`rx-winner-card ${idx === 0 ? "is-champion" : ""}`}
              data-reveal=""
              style={{ "--reveal-delay": `${idx * 80}ms` }}
            >
              {winner.photo && (
                <div className="rx-winner-photo">
                  <img src={winner.photo} alt={`${winner.team} — ${winner.rank}`} />
                </div>
              )}

              <div className="rx-winner-top">
                <span className="rx-winner-badge">
                  <Award size={13} aria-hidden="true" />
                  {winner.rank}
                </span>
                <span className="rx-winner-sigil" aria-hidden="true">
                  {winner.sigil}
                </span>
              </div>

              <span className="rx-winner-title">{winner.title}</span>
              <h3 className="rx-winner-team">{winner.team}</h3>

              <ul className="rx-winner-members" aria-label={`${winner.team} members`}>
                {winner.members.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>

              <div className="rx-winner-reward">{winner.reward}</div>
            </article>
          ))}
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
