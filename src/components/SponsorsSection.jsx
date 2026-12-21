import { ravenxSponsors } from "../data/ravenxData";

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="rx-section" data-scene="1">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <h2 className="rx-title">
            Our <span>Sponsors</span>
          </h2>
          <p className="rx-lead">
            Backed by the platforms, tools, and communities that helped bring RAVENX 2026 to life.
          </p>
        </div>
      </div>

      <div className="rx-sponsors-marquee-wrap" data-reveal="">
        <div className="rx-marquee" aria-label="Our Sponsors">
          <div className="rx-marquee-track">
            <div className="rx-marquee-group">
              {ravenxSponsors.map((sponsor) => (
                <div
                  key={sponsor.id}
                  className="rx-marquee-card"
                  style={{ background: sponsor.bg }}
                >
                  <img src={sponsor.logo} alt={sponsor.name} />
                </div>
              ))}
            </div>
            <div className="rx-marquee-group" aria-hidden="true">
              {ravenxSponsors.map((sponsor) => (
                <div
                  key={`${sponsor.id}-dup`}
                  className="rx-marquee-card"
                  style={{ background: sponsor.bg }}
                >
                  <img src={sponsor.logo} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
