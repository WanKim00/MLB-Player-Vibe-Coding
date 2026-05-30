import { useEffect, useState } from 'react';
import { fetchTeamGameSummaries } from '../services/mlbApi';

function formatDateParts(dateStr) {
  const d = new Date(dateStr);
  return {
    weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
    monthDay: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    time: d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
  };
}

function GameRow({ game, teamId }) {
  const isHome = game.teams.home.team.id === teamId;
  const opponent = isHome ? game.teams.away.team : game.teams.home.team;
  const teamScore = isHome ? game.teams.home.score : game.teams.away.score;
  const oppScore = isHome ? game.teams.away.score : game.teams.home.score;
  const isFinal = game.status.abstractGameState === 'Final';
  const { weekday, monthDay, time } = formatDateParts(game.gameDate);

  return (
    <article className="schedule-card">
      <div className="schedule-card-date">
        <span className="schedule-weekday">{weekday}</span>
        <span className="schedule-month-day">{monthDay}</span>
      </div>

      <div className="schedule-card-main">
        <div className="schedule-matchup">
          <img
            src={`https://www.mlbstatic.com/team-logos/${opponent.id}.svg`}
            alt=""
            className="schedule-logo"
          />
          <div className="schedule-opponent-wrap">
            <span className="schedule-prefix">{isHome ? 'vs' : '@'}</span>
            <span className="schedule-opponent">{opponent.name}</span>
          </div>
        </div>
        {!isFinal && game.venue?.name && (
          <span className="schedule-venue">{game.venue.name}</span>
        )}
      </div>

      <div className="schedule-card-result">
        {isFinal ? (
          <>
            <span className="schedule-score">
              {teamScore}–{oppScore}
            </span>
            <span className="schedule-pill schedule-pill--final">Final</span>
          </>
        ) : (
          <>
            <span className="schedule-time">{time}</span>
            <span className="schedule-pill schedule-pill--upcoming">Upcoming</span>
          </>
        )}
      </div>
    </article>
  );
}

function TeamGameSummary({ teamId }) {
  const [combinedGames, setCombinedGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { pastGames, futureGames } = await fetchTeamGameSummaries(teamId);
      const merged = [...futureGames, ...pastGames].sort(
        (a, b) => new Date(b.gameDate) - new Date(a.gameDate)
      );
      setCombinedGames(merged);
      setLoading(false);
    };
    if (teamId) load();
  }, [teamId]);

  return (
    <div className="team-game-summary">
      <div className="team-section-head">
        <h3>Team schedule</h3>
        {!loading && combinedGames.length > 0 && (
          <span className="team-section-count">{combinedGames.length} games</span>
        )}
      </div>

      {loading ? (
        <p className="team-empty-state">Loading schedule…</p>
      ) : combinedGames.length > 0 ? (
        <div className="schedule-list">
          {combinedGames.map((game) => (
            <GameRow key={game.gamePk} game={game} teamId={teamId} />
          ))}
        </div>
      ) : (
        <p className="team-empty-state">No schedule available.</p>
      )}
    </div>
  );
}

export default TeamGameSummary;
