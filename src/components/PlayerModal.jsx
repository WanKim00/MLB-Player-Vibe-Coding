import { useEffect, useState } from 'react';
import '../css/PlayerModal.css';
import {
  getPlayerHittingStats,
  getPlayerPitchingStats,
  getPlayerLast3PitchingGames,
  getPlayerLast3HittingGames,
} from '../services/mlbApi';
import HittingStats from './HittingStats';
import PitchingStats from './PitchingStats';
import Last3HittingGames from './Last3HittingGames';
import Last3PitchingGames from './Last3PitchingGames';
import { useLoginContext } from '../contexts/LoginContext';

const TEAM_NAME_MAP = {
  108: 'Los Angeles Angels',
  109: 'Arizona Diamondbacks',
  110: 'Baltimore Orioles',
  111: 'Boston Red Sox',
  112: 'Chicago Cubs',
  113: 'Cincinnati Reds',
  114: 'Cleveland Guardians',
  115: 'Colorado Rockies',
  116: 'Detroit Tigers',
  117: 'Houston Astros',
  118: 'Kansas City Royals',
  119: 'Los Angeles Dodgers',
  120: 'Washington Nationals',
  121: 'New York Mets',
  133: 'Oakland Athletics',
  134: 'Pittsburgh Pirates',
  135: 'San Diego Padres',
  136: 'Seattle Mariners',
  137: 'San Francisco Giants',
  138: 'St. Louis Cardinals',
  139: 'Tampa Bay Rays',
  140: 'Texas Rangers',
  141: 'Toronto Blue Jays',
  142: 'Minnesota Twins',
  143: 'Philadelphia Phillies',
  144: 'Atlanta Braves',
  145: 'Chicago White Sox',
  146: 'Miami Marlins',
  147: 'New York Yankees',
  158: 'Milwaukee Brewers',
};

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatBirthPlace(player) {
  const parts = [
    player.birthCity,
    player.birthStateProvince,
    player.birthCountry,
  ].filter(Boolean);
  return parts.length ? parts.join(', ') : '—';
}

function PlayerModal({ player, onClose }) {
  const [hittingStats, setHittingStats] = useState(null);
  const [pitchingStats, setPitchingStats] = useState(null);
  const [last3Hitting, setLast3Hitting] = useState([]);
  const [last3Pitching, setLast3Pitching] = useState([]);
  const [statsLoading, setStatsLoading] = useState(true);
  const { favoritePlayers, addPlayerInFavorites, deletePlayerInFavorites } =
    useLoginContext();

  const isFollowing = favoritePlayers.some((p) => p.id === player?.id);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!player) return;

    const fetchStats = async () => {
      setStatsLoading(true);
      setHittingStats(null);
      setPitchingStats(null);
      setLast3Hitting([]);
      setLast3Pitching([]);

      const isPitcher = player.primaryPosition?.type === 'Pitcher';
      const isHitter = player.primaryPosition?.type === 'Position Player';
      const isTwoWay = !isPitcher && !isHitter;

      try {
        if (isPitcher || isTwoWay) {
          const [pitching, pitchingGames] = await Promise.all([
            getPlayerPitchingStats(player.id),
            getPlayerLast3PitchingGames(player.id),
          ]);
          setPitchingStats(pitching);
          setLast3Pitching(pitchingGames);
        }

        if (isHitter || isTwoWay) {
          const [hitting, hittingGames] = await Promise.all([
            getPlayerHittingStats(player.id),
            getPlayerLast3HittingGames(player.id),
          ]);
          setHittingStats(hitting);
          setLast3Hitting(hittingGames);
        }
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStats();
  }, [player]);

  if (!player) return null;

  const teamName =
    TEAM_NAME_MAP[player.currentTeam?.id] || player.currentTeam?.name || '—';
  const reversedHitting = hittingStats ? [...hittingStats].reverse() : [];
  const reversedPitching = pitchingStats ? [...pitchingStats].reverse() : [];

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="player-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="player-modal-title"
      >
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>

        <header className="modal-hero">
          <img
            src={`https://img.mlbstatic.com/mlb-photos/image/upload/v1/people/${player.id}/headshot/67/current.png`}
            alt=""
            className="player-img"
          />

          <div className="modal-hero-side">
            <div className="modal-hero-top">
              <div className="modal-title-block">
                <div className="modal-title-row">
                  {player.currentTeam?.id && (
                    <img
                      src={`https://www.mlbstatic.com/team-logos/${player.currentTeam.id}.svg`}
                      alt=""
                      className="team-logo-small"
                    />
                  )}
                  <h1 id="player-modal-title">{player.fullName}</h1>
                  {player.primaryNumber != null && (
                    <span className="modal-jersey">#{player.primaryNumber}</span>
                  )}
                </div>
                <div className="modal-badges">
                  <span className="modal-badge">
                    {player.primaryPosition?.name}
                  </span>
                  <span className="modal-badge modal-badge--muted">
                    {teamName}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className={isFollowing ? 'following' : 'follow'}
                onClick={
                  isFollowing
                    ? () => deletePlayerInFavorites(player.id)
                    : () => addPlayerInFavorites(player)
                }
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>

            <dl className="modal-meta">
              <div className="modal-meta-item">
                <dt>Born</dt>
                <dd>
                  {formatDate(player.birthDate)}
                  <span className="modal-meta-sub">
                    {' '}
                    · {formatBirthPlace(player)}
                  </span>
                </dd>
              </div>
              <div className="modal-meta-item">
                <dt>MLB debut</dt>
                <dd>{formatDate(player.mlbDebutDate)}</dd>
              </div>
              <div className="modal-meta-item">
                <dt>Size</dt>
                <dd>
                  {player.height || '—'} /{' '}
                  {player.weight ? `${player.weight} lbs` : '—'}
                </dd>
              </div>
              <div className="modal-meta-item">
                <dt>Bats / throws</dt>
                <dd>
                  {player.batSide?.description || '—'} /{' '}
                  {player.pitchHand?.description || '—'}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="modal-body">
          {statsLoading && (
            <p className="modal-loading">Loading stats…</p>
          )}

          {!statsLoading && last3Hitting.length > 0 && (
            <section className="modal-section">
              <Last3HittingGames games={last3Hitting} />
            </section>
          )}

          {!statsLoading && last3Pitching.length > 0 && (
            <section className="modal-section">
              <Last3PitchingGames games={last3Pitching} />
            </section>
          )}

          {!statsLoading && reversedHitting.length > 0 && (
            <section className="modal-section">
              <HittingStats stats={reversedHitting} />
            </section>
          )}

          {!statsLoading && reversedPitching.length > 0 && (
            <section className="modal-section">
              <PitchingStats stats={reversedPitching} />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default PlayerModal;
