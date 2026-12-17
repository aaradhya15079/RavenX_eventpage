import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import { ravenxTeamScores } from "../data/ravenxData";

const MAX_SCORE = Math.max(...ravenxTeamScores.map((team) => team.score));

const RANKED_TEAMS = [...ravenxTeamScores]
  .sort((a, b) => b.score - a.score)
  .map((team, idx, sorted) => ({
    ...team,
    rank: sorted.findIndex((item) => item.score === team.score) + 1,
  }));

export default function LeaderboardSection() {
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");
  const [showAll, setShowAll] = useState(false);

  const displayedTeams = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? RANKED_TEAMS.filter((team) =>
          team.name.toLowerCase().includes(normalized)
        )
      : RANKED_TEAMS;

    const ordered =
      sortOrder === "asc" ? [...filtered].reverse() : filtered;

    if (normalized || showAll) {
      return ordered;
    }
    return ordered.slice(0, 12);
  }, [query, showAll, sortOrder]);

  return (
    <section id="standings" className="rx-section" data-scene="6">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ ON-SITE LEADERBOARD · 42 FINALISTS ✦</span>
          <h2 className="rx-title">
            Finalist <span>Team Scores</span>
          </h2>
          <p className="rx-lead">
            Venue evaluation scores across the 42 shortlisted teams after the online PPT round.
          </p>
        </div>

        <div className="rx-scores-toolbar">
          <label className="rx-scores-search" aria-label="Search team name">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search team name..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <div className="rx-scores-actions">
            <button
              type="button"
              className="rx-filter-btn"
              onClick={() =>
                setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))
              }
            >
              <ArrowUpDown
                size={13}
                style={{ display: "inline", verticalAlign: "-2px", marginRight: "6px" }}
                aria-hidden="true"
              />
              {sortOrder === "desc" ? "Highest First" : "Lowest First"}
            </button>

            {!query.trim() && (
              <button
                type="button"
                className={`rx-filter-btn ${showAll ? "is-active" : ""}`}
                onClick={() => setShowAll((prev) => !prev)}
              >
                {showAll ? "Show Top 12" : `Show All (${ravenxTeamScores.length})`}
              </button>
            )}
          </div>
        </div>

        {displayedTeams.length === 0 ? (
          <div className="rx-scores-empty">
            No teams matching &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="rx-scores-grid">
            {displayedTeams.map((team) => {
              const isTopThree = team.rank <= 3;
              const pct = Math.round((team.score / MAX_SCORE) * 100);
              return (
                <article
                  key={team.name}
                  className={`rx-score-card ${isTopThree ? "is-podium" : ""}`}
                >
                  <div className="rx-score-row">
                    <span className="rx-score-rank">
                      #{String(team.rank).padStart(2, "0")}
                    </span>
                    <h3 className="rx-score-name">{team.name}</h3>
                    <span className="rx-score-val">{team.score}</span>
                  </div>
                  <div className="rx-score-bar" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
