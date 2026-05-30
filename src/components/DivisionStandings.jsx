import '../css/DivisionStandings.css';
import { useState } from 'react';
import TeamModal from './TeamModal';

const DIVISION_NAMES = {
    200: "AL West",
    201: "AL East",
    202: "AL Central",
    203: "NL West",
    204: "NL East",
    205: "NL Central",
};

const TEAM_NAME_ABBREVIATION = {
    108: "LAA", // Los Angeles Angels
    109: "ARI", // Arizona Diamondbacks
    110: "BAL", // Baltimore Orioles
    111: "BOS", // Boston Red Sox
    112: "CHC", // Chicago Cubs
    113: "CIN", // Cincinnati Reds
    114: "CLE", // Cleveland Guardians
    115: "COL", // Colorado Rockies
    116: "DET", // Detroit Tigers
    117: "HOU", // Houston Astros
    118: "KC",  // Kansas City Royals
    119: "LAD", // Los Angeles Dodgers
    120: "WSH", // Washington Nationals
    121: "NYM", // New York Mets
    133: "OAK", // Oakland Athletics
    134: "PIT", // Pittsburgh Pirates
    135: "SD",  // San Diego Padres
    136: "SEA", // Seattle Mariners
    137: "SF",  // San Francisco Giants
    138: "STL", // St. Louis Cardinals
    139: "TB",  // Tampa Bay Rays
    140: "TEX", // Texas Rangers
    141: "TOR", // Toronto Blue Jays
    142: "MIN", // Minnesota Twins
    143: "PHI", // Philadelphia Phillies
    144: "ATL", // Atlanta Braves
    145: "CWS", // Chicago White Sox
    146: "MIA", // Miami Marlins
    147: "NYY", // New York Yankees
    158: "MIL"  // Milwaukee Brewers
};

function DivisionStandings({ division }) {
  
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);

  const handleTeamClick = async (teamId) => {
    try {
      const res = await fetch(`https://statsapi.mlb.com/api/v1/teams/${teamId}`);
      const data = await res.json();
      setSelectedTeam(data.teams[0]);
      setIsTeamModalOpen(true);
    } catch (error) {
      console.error('Failed to fetch team data:', error);
    }
  };

  const closeTeamModal = () => setIsTeamModalOpen(false);

  const formatWinPct = (pct) => {
    const n = parseFloat(pct);
    if (Number.isNaN(n)) return pct ?? '—';
    return n.toFixed(3);
  };

  const formatGamesBack = (gb) => {
    if (gb === '-' || gb === '0.0' || gb === 0) return '—';
    return gb;
  };

  return (
    <div className="division-container">
      <h3 className="division-title">{DIVISION_NAMES[division.division?.id]}</h3>
      <div className="standings-table">
        <div className="standings-header">
          <span className="col-team">Team</span>
          <span className="col-stat">W</span>
          <span className="col-stat">L</span>
          <span className="col-stat">Pct</span>
          <span className="col-stat">GB</span>
        </div>
        {division.teamRecords.map((team) => (
          <div className="team-row" key={team.team.id}>
            <div
              className="col-team team-info"
              onClick={() => handleTeamClick(team.team.id)}
            >
              <img
                src={`https://www.mlbstatic.com/team-logos/${team.team.id}.svg`}
                alt={team.team.name}
                className="team-logo"
              />
              <span>{TEAM_NAME_ABBREVIATION[team.team.id]}</span>
            </div>
            <span className="col-stat">{team.wins}</span>
            <span className="col-stat">{team.losses}</span>
            <span className="col-stat">{formatWinPct(team.winningPercentage)}</span>
            <span className="col-stat">{formatGamesBack(team.gamesBack)}</span>
          </div>
        ))}
      </div>

      {isTeamModalOpen && (
        <TeamModal team={selectedTeam} onClose={closeTeamModal} />
      )}
      
    </div>
  );
}

export default DivisionStandings;
