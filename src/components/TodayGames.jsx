import React, { useState, useEffect } from 'react';
import ScoreBox from './ScoreBox';
import { getTodayGame } from '../services/mlbApi';
import '../css/ScoreBox.css';

const monthNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const now = new Date();
const monthStr = monthNames[now.getMonth()];
const day = now.getDate() - 1;

function TodayGames() {
  const [todayGames, setTodayGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const todayGame = await getTodayGame();
      setTodayGames(todayGame.dates[0].games);
      setLoading(false);
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="score-board score-board--compact">
        <p className="loading">Loading games…</p>
      </div>
    );
  }

  return (
    <div className="score-board score-board--compact">
      <div className="matches">
        <div className="matches-date" aria-label={`Games for ${monthStr} ${day}`}>
          <span className="matches-date__month">{monthStr}</span>
          <span className="matches-date__day">{day}</span>
        </div>

        {todayGames.length > 0 ? (
          todayGames.map((g) => (
            <ScoreBox
              key={g.gamePk}
              away={g.teams.away}
              home={g.teams.home}
            />
          ))
        ) : (
          <p className="matches-empty">No games today</p>
        )}
      </div>
    </div>
  );
}

export default TodayGames;
