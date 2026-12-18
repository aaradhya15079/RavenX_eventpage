import { ravenxSponsorTiers } from "../data/ravenxData";

export default function SponsorsSection() {
  const { mainSponsor, titleSponsor, communityPartner, sponsors } =
    ravenxSponsorTiers;

  return (
    <section id="sponsors" className="rx-section" data-scene="6">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 06 · SPONSORS &amp; PARTNERS ✦</span>
          <h2 className="rx-title">
            Backed by <span>Allies</span>
          </h2>
        </div>

        <div className="rx-sponsor-tiers">
          {/* Main Sponsor */}
          <div className="rx-tier-block" data-reveal="">
            <span className="rx-tier-label">Main Sponsor</span>
            <div
              className="rx-tier-logo-card is-main"
              style={{ background: mainSponsor.bg }}
            >
              <img src={mainSponsor.logo} alt={mainSponsor.name} />
            </div>
          </div>

          {/* Title Sponsor */}
          <div
            className="rx-tier-block"
            data-reveal=""
            style={{ "--reveal-delay": "60ms" }}
          >
            <span className="rx-tier-label">Title Sponsor</span>
            <div
              className="rx-tier-logo-card is-title"
              style={{ background: titleSponsor.bg }}
            >
              <img src={titleSponsor.logo} alt={titleSponsor.name} />
            </div>
          </div>

          {/* Community Partner */}
          <div
            className="rx-tier-block"
            data-reveal=""
            style={{ "--reveal-delay": "120ms" }}
          >
            <span className="rx-tier-label">Community Partner</span>
            <div
              className="rx-tier-logo-card is-community"
              style={{ background: communityPartner.bg }}
            >
              <img src={communityPartner.logo} alt={communityPartner.name} />
            </div>
          </div>
        </div>
      </div>

      {/* Right-to-Left Sponsors Marquee */}
      <div className="rx-sponsors-marquee-wrap" data-reveal="">
        <div className="rx-container">
          <span className="rx-tier-label rx-marquee-label">Sponsors</span>
        </div>

        <div className="rx-marquee" aria-label="Event Sponsors">
          <div className="rx-marquee-track">
            <div className="rx-marquee-group">
              {sponsors.map((sponsor) => (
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
              {sponsors.map((sponsor) => (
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
