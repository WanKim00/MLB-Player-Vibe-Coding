import { useEffect, useState } from 'react';
import { fetchTeamRoster } from '../services/mlbApi';

function TeamRoster({ teamId }) {
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRoster() {
      setLoading(true);
      const data = await fetchTeamRoster(teamId);
      setRoster(data);
      setLoading(false);
    };

    if (teamId) loadRoster();
  }, [teamId]);

  return (
    <div className="team-roster-container">
      <div className="team-section-head">
        <h3 className="team-roster-title">Team roster</h3>
        {!loading && roster.length > 0 && (
          <span className="team-section-count">{roster.length} players</span>
        )}
      </div>

      {loading ? (
        <p className="team-empty-state">Loading roster…</p>
      ) : !roster.length ? (
        <p className="team-empty-state">No roster found.</p>
      ) : (
        <ul className="roster-list">
          {roster.map(({ person, jerseyNumber, position }) => {
            const imgUrl = `https://img.mlbstatic.com/mlb-photos/image/upload/w_80,q_auto/v1/people/${person.id}/headshot/67/current`;
            return (
              <li key={person.id} className="roster-row">
                <div className="roster-player">
                  <img src={imgUrl} alt="" className="roster-avatar" />
                  <div className="roster-player-text">
                    <span className="roster-name">{person.fullName}</span>
                    <span className="roster-meta">
                      {position?.abbreviation && (
                        <span className="roster-pos">{position.abbreviation}</span>
                      )}
                      {jerseyNumber && (
                        <span className="roster-num">#{jerseyNumber}</span>
                      )}
                    </span>
                  </div>
                </div>
                <div className="roster-stats">
                  <span className="roster-stat">
                    <em>B/T</em>
                    {person.batSide?.code}/{person.pitchHand?.code}
                  </span>
                  <span className="roster-stat">
                    <em>Ht</em>
                    {person.height || '—'}
                  </span>
                  <span className="roster-stat">
                    <em>Wt</em>
                    {person.weight || '—'}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default TeamRoster;
