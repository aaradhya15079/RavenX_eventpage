import { ravenxTimeline } from "../data/ravenxData";

export default function TimelineSection() {
  return (
    <section id="timeline" className="rx-section" data-scene="4">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 04 · 26 NOVEMBER 2026 ✦</span>
          <h2 className="rx-title">
            Event <span>Timeline</span>
          </h2>
          <p className="rx-lead">
            From 9:00 AM check-in at Block 11 (CSED) to the 5:30 PM awards ceremony.
          </p>
        </div>

        <div className="rx-timeline-rail">
          {ravenxTimeline.map((item, idx) => (
            <article
              key={item.time}
              className="rx-timeline-row"
              data-reveal=""
              style={{ "--reveal-delay": `${(idx % 4) * 65}ms` }}
            >
              <div className="rx-timeline-time">{item.time}</div>
              <div className="rx-timeline-node" aria-hidden="true" />
              <div className="rx-timeline-card">
                <span className="rx-timeline-phase">{item.phase}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
