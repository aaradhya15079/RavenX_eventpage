import { useState } from "react";
import { ravenxSponsors } from "../data/ravenxData";

const FILTERS = [
  { key: "all", label: "All (20)" },
  { key: "flagship", label: "Flagship" },
  { key: "tools", label: "Tools & AI" },
  { key: "learning", label: "Learning" },
  { key: "career", label: "Vouchers & Career" },
];

export default function SponsorsSection() {
  const [filter, setFilter] = useState("all");

  const visibleSponsors =
    filter === "all"
      ? ravenxSponsors
      : ravenxSponsors.filter((item) => item.category === filter);

  return (
    <section id="sponsors" className="rx-section" data-scene="6">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 06 · 20 SPONSORS &amp; PARTNERS ✦</span>
          <h2 className="rx-title">
            Industry <span>Allies</span>
          </h2>
          <p className="rx-lead">
            Powered by Unstop · Title Sponsor n8n · Backed by 20 tech &amp; campus partners.
          </p>
        </div>

        <div className="rx-sponsor-filters" role="tablist" aria-label="Filter sponsors by category">
          {FILTERS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={filter === item.key}
              className={`rx-filter-btn ${filter === item.key ? "is-active" : ""}`}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rx-sponsors-grid">
          {visibleSponsors.map((sponsor) => {
            const isFeatured =
              sponsor.role === "Powered By" ||
              sponsor.role === "Title Sponsor" ||
              sponsor.role === "Community Partner";

            return (
              <article
                key={sponsor.id}
                className={`rx-sponsor-card ${isFeatured ? "is-featured" : ""}`}
              >
                <div>
                  <span className="rx-sponsor-role">
                    #{String(sponsor.id).padStart(2, "0")} · {sponsor.role}
                  </span>
                  <h3>{sponsor.name}</h3>
                </div>
                <p>{sponsor.offering}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
