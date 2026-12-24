import { ravenxLeadership } from "../data/ravenxData";

export default function EvaluationPanelSection() {
  return (
    <section id="panel" className="rx-section" data-scene="4">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 03 · EVALUATION PANEL ✦</span>
          <h2 className="rx-title">
            Evaluation <span>Panel</span>
          </h2>
          <p className="rx-lead">
            The judges who evaluated the finalist builds and guided RAVENX 2026.
          </p>
        </div>

        <div className="rx-judges-grid">
          {ravenxLeadership.judges.map((judge, idx) => (
            <article
              key={judge.name}
              className="rx-judge-card"
              data-reveal=""
              style={{ "--reveal-delay": `${idx * 70}ms` }}
            >
              <div className="rx-judge-frame">
                <img
                  src={judge.photo}
                  alt={`${judge.name} — Evaluation Panel`}
                  decoding="async"
                />
              </div>

              <div className="rx-judge-body">
                <h3 className="rx-judge-name">{judge.name}</h3>
                <span className="rx-judge-role">Judge</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
