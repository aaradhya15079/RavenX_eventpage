import { useMemo, useState } from "react";
import { ChevronDown, Crown, Medal, Search, Sparkles, TrendingUp, Trophy } from "lucide-react";
import { ravenxTeamScores } from "../data/ravenxData";

const RANKED_TEAMS = [...ravenxTeamScores]
  .sort((a, b) => b.score - a.score)
  .map((team, idx) => ({
    ...team,
    rank: idx + 1,
  }));

const MAX_SCORE = RANKED_TEAMS[0]?.score || 1;

const PODIUM_SLOTS = [
  {
    rankIndex: 1,
    roleLabel: "Runner Up",
    tierClass: "is-silver",
    Icon: Medal,
    iconSize: 20,
    delay: "420ms",
  },
  {
    rankIndex: 0,
    roleLabel: "Champion",
    tierClass: "is-gold",
    Icon: Crown,
    iconSize: 24,
    delay: "300ms",
  },
  {
    rankIndex: 2,
    roleLabel: "2nd Runner Up",
    tierClass: "is-bronze",
    Icon: Medal,
    iconSize: 20,
    delay: "540ms",
  },
];

export default function LeaderboardSection() {
  const [query, setQuery] = useState("");
  const [showAllTeams, setShowAllTeams] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();

  const displayedTeams = useMemo(() => {
    if (normalizedQuery) {
      return RANKED_TEAMS.filter((team) =>
        team.name.toLowerCase().includes(normalizedQuery)
      );
    }
    return showAllTeams ? RANKED_TEAMS.slice(3) : RANKED_TEAMS.slice(3, 10);
  }, [normalizedQuery, showAllTeams]);

  const remainingCount = Math.max(RANKED_TEAMS.length - 10, 0);

  const resultSubtitle = normalizedQuery
    ? `${displayedTeams.length} ${displayedTeams.length === 1 ? "result" : "results"} for "${query.trim()}"`
    : showAllTeams
      ? "Showing all participating teams · Sorted by score"
      : "Top 10 shown · Expand below for remaining teams";

  return (
    <section id="standings" className="rx-section rx-lb-section" data-scene="5">
      <div className="rx-lb-orbs" aria-hidden="true">
        <div className="rx-lb-orb rx-lb-orb-top" />
        <div className="rx-lb-orb rx-lb-orb-bottom" />
        <div className="rx-lb-orb rx-lb-orb-left" />
      </div>

      <div className="rx-container rx-lb-container">
        <div className="rx-lb-head" data-reveal="">
          <div className="rx-lb-pill">
            <Sparkles size={13} aria-hidden="true" />
            <span>RAVENX 2026 · Final Standings</span>
          </div>

          <h2 className="rx-lb-title">
            LEADER<span>BOARD</span>
          </h2>

          <p className="rx-lb-lead">
            Every challenge counts. Every point matters. Here are the teams that made their mark at RAVENX.
          </p>

          <div className="rx-lb-divider" aria-hidden="true" />
        </div>

        <div className="rx-lb-podium-wrap">
          <div className="rx-lb-podium-head">
            <Trophy size={19} className="rx-lb-trophy-icon" aria-hidden="true" />
            <h3>Top Performers</h3>
          </div>

          <div className="rx-lb-podium-grid">
            {PODIUM_SLOTS.map(({ rankIndex, roleLabel, tierClass, Icon, iconSize, delay }) => {
              const team = RANKED_TEAMS[rankIndex];
              if (!team) return null;
              return (
                <article
                  key={team.name}
                  className={`rx-lb-podium-card ${tierClass}`}
                  data-reveal=""
                  style={{ "--reveal-delay": delay }}
                >
                  <div className="rx-lb-card-sheen" aria-hidden="true" />
                  <div className="rx-lb-podium-badge" aria-hidden="true">
                    <Icon size={iconSize} />
                  </div>
                  <span className="rx-lb-podium-role">{roleLabel}</span>
                  <h4 className="rx-lb-podium-name">{team.name}</h4>
                  <div className="rx-lb-podium-score">{team.score}</div>
                  <span className="rx-lb-podium-unit">Points</span>
                </article>
              );
            })}
          </div>
        </div>

        <div className="rx-lb-table-card" data-reveal="">
          <div className="rx-lb-toolbar">
            <div className="rx-lb-toolbar-title">
              <h3>
                <TrendingUp size={18} className="rx-lb-trend-icon" aria-hidden="true" />
                <span>Complete Rankings</span>
              </h3>
              <p>{resultSubtitle}</p>
            </div>

            <label className="rx-lb-search" aria-label="Search team name">
              <Search size={14} className="rx-lb-search-icon" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search team…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>

          <div className="rx-lb-col-head">
            <span>Rank</span>
            <span>Team Name</span>
            <span className="is-right">Score</span>
          </div>

          {displayedTeams.length === 0 ? (
            <div className="rx-lb-empty">
              No teams matching &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            <>
              <div className="rx-lb-rows">
                {displayedTeams.map((team) => {
                  const pct = (team.score / MAX_SCORE) * 100;
                  return (
                    <div key={team.name} className="rx-lb-row">
                      <div
                        className="rx-lb-row-bar"
                        style={{ width: `${pct}%` }}
                        aria-hidden="true"
                      />
                      <span className="rx-lb-row-rank">
                        {String(team.rank).padStart(2, "0")}
                      </span>
                      <span className="rx-lb-row-name">{team.name}</span>
                      <span className="rx-lb-row-score">{team.score}</span>
                    </div>
                  );
                })}
              </div>

              {!normalizedQuery && remainingCount > 0 && (
                <div className="rx-lb-expand-wrap">
                  <button
                    type="button"
                    className={`rx-lb-expand-btn ${showAllTeams ? "is-open" : ""}`}
                    aria-expanded={showAllTeams}
                    onClick={() => setShowAllTeams((open) => !open)}
                  >
                    <span>
                      {showAllTeams
                        ? `Hide Other ${remainingCount} Teams`
                        : `View Other ${remainingCount} Teams (#11 – #${RANKED_TEAMS.length})`}
                    </span>
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <p className="rx-lb-footnote">
          RAVENX 2026 · Her Power. Her Code. Her Future.
        </p>
      </div>
    </section>
  );
}
