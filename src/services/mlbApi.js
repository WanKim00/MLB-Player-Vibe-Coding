const BASE_URL = 'https://statsapi.mlb.com/api/v1';

/** Today's calendar date for MLB stats/standings queries */
export function getMlbDateContext(referenceDate = new Date()) {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  const date = `${year}-${month}-${day}`;

  return {
    season: year,
    date,
    shortLabel: referenceDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
  };
}

async function fetchStatLeaders({
  leaderCategories,
  statGroup,
  limit = 10,
  season,
  date,
}) {
  const ctx = getMlbDateContext();
  const seasonYear = season ?? ctx.season;
  const statsDate = date ?? ctx.date;

  const params = new URLSearchParams({
    leaderCategories,
    season: String(seasonYear),
    sportId: '1',
    limit: String(limit),
    date: statsDate,
  });

  if (statGroup) {
    params.set('statGroup', statGroup);
  }

  try {
    const res = await fetch(`${BASE_URL}/stats/leaders?${params}`);
    if (!res.ok) throw new Error('Failed to fetch stat leaders');
    return await res.json();
  } catch (error) {
    console.error(`Error fetching ${leaderCategories} leaders:`, error);
    return null;
  }
}

export async function getTeamById(teamId) {
  const res = await fetch(
    `https://statsapi.mlb.com/api/v1/teams/${teamId}?hydrate=venue,division`
  );
  if (!res.ok) throw new Error(`Team fetch failed: ${res.status}`);
  const data = await res.json();
  return data; // usually { teams: [ ... ] }
}

export async function fetchTeamGameSummaries(teamId) {
  const now = new Date();
  const url = `https://statsapi.mlb.com/api/v1/schedule?teamId=${teamId}&sportId=1&season=2025&hydrate=team,venue,linescore`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    const allGames = data.dates.flatMap((d) => d.games);

    const pastGames = allGames
      .filter(
        (game) =>
          new Date(game.gameDate) < now &&
          game.status.abstractGameState === 'Final'
      )
      .slice(-3);

    const futureGames = allGames
      .filter(
        (game) =>
          new Date(game.gameDate) >= now &&
          game.status.abstractGameState === 'Preview'
      )
      .slice(0, 3);

    return { pastGames, futureGames };
  } catch (err) {
    console.error('Error fetching game summaries:', err);
    return { pastGames: [], futureGames: [] };
  }
}

export async function fetchTeamRoster(teamId) {
  try {
    const res = await fetch(
      `https://statsapi.mlb.com/api/v1/teams/${teamId}/roster/Active?hydrate=person`
    );
    const data = await res.json();
    return data.roster || [];
  } catch (error) {
    console.error(`Failed to fetch roster for team ${teamId}:`, error);
    return [];
  }
}

export async function getPlayerLast3HittingGames(playerId) {
  const res = await fetch(
    `https://statsapi.mlb.com/api/v1/people/${playerId}/stats?stats=gameLog&group=hitting`
  );
  const data = await res.json();
  const games = data.stats?.[0]?.splits || [];

  return games.slice(-3).map((g) => ({
    date: g.date,
    opponent: g.opponent?.name || 'N/A',
    opponentId: g.opponent?.id ?? null,
    hits: g.stat.hits,
    atBats: g.stat.atBats,
    runs: g.stat.runs,
    homeRuns: g.stat.homeRuns,
    rbi: g.stat.rbi,
    strikeOuts: g.stat.strikeOuts,
    stolenBases: g.stat.stolenBases,
  }));
}

export async function getPlayerLast3PitchingGames(playerId) {
  const res = await fetch(
    `https://statsapi.mlb.com/api/v1/people/${playerId}/stats?stats=gameLog&group=pitching`
  );
  const data = await res.json();
  const games = data.stats?.[0]?.splits || [];

  return games.slice(-3).map((g) => ({
    date: g.date,
    opponent: g.opponent?.name || 'N/A',
    opponentId: g.opponent?.id ?? null,
    inningsPitched: g.stat.inningsPitched,
    earnedRuns: g.stat.earnedRuns,
    strikeOuts: g.stat.strikeOuts,
    hits: g.stat.hits,
    walks: g.stat.baseOnBalls,
    runs: g.stat.runs,
    decisions: g.stat.decision,
    baseOnBalls: g.stat.baseOnBalls,
    numberOfPitches: g.stat.numberOfPitches,
    era: g.stat.era,
  }));
}

export async function getPlayerById(playerId) {
  try {
    const response = await fetch(
      //뒤에 currentTeam 붙임으로써 팀 이름도 불러올수있음
      `${BASE_URL}/people/${playerId}?hydrate=currentTeam`
    );
    if (!response.ok) throw new Error('Failed to fetch player info');
    return await response.json();
  } catch (error) {
    console.error('Error fetching player info:', error);
    return null;
  }
}

export async function getPlayerHittingStats(playerId) {
  const res = await fetch(
    `https://statsapi.mlb.com/api/v1/people/${playerId}/stats?stats=yearByYear&group=hitting`
  );
  const data = await res.json();
  const stats = data.stats[0]?.splits || [];

  return stats.map((s) => ({
    season: s.season,
    teamId: s.team?.id || null,
    gamesPlayed: s.stat.gamesPlayed,
    atBats: s.stat.atBats,
    runs: s.stat.runs,
    hits: s.stat.hits,
    doubles: s.stat.doubles,
    triples: s.stat.triples,
    homeRuns: s.stat.homeRuns,
    rbi: s.stat.rbi,
    strikeOuts: s.stat.strikeOuts,
    stolenBases: s.stat.stolenBases,
    avg: s.stat.avg,
    ops: s.stat.ops,
    obp: s.stat.obp,
  }));
}

export async function getPlayerPitchingStats(playerId) {
  const res = await fetch(
    `https://statsapi.mlb.com/api/v1/people/${playerId}/stats?stats=yearByYear&group=pitching`
  );
  const data = await res.json();
  const stats = data.stats[0]?.splits || [];

  return stats.map((s) => ({
    season: s.season,
    teamId: s.team?.id || null,
    wins: s.stat.wins,
    losses: s.stat.losses,
    era: s.stat.era,
    gamesPlayed: s.stat.gamesPlayed,
    gamesStarted: s.stat.gamesStarted,
    holds: s.stat.holds,
    saves: s.stat.saves,
    inningsPitched: s.stat.inningsPitched,
    strikeOuts: s.stat.strikeOuts,
    whip: s.stat.whip,
    baseOnBalls: s.stat.baseOnBalls,
  }));
}

export async function getBattingAverageStanding() {
  return fetchStatLeaders({
    leaderCategories: 'battingAverage',
    statGroup: 'hitting',
  });
}

export async function getWinStanding() {
  return fetchStatLeaders({
    leaderCategories: 'wins',
    statGroup: 'pitching',
  });
}

export async function getHomerunStanding() {
  return fetchStatLeaders({
    leaderCategories: 'homeRuns',
    statGroup: 'hitting',
  });
}

export async function getStandings() {
  const { season, date } = getMlbDateContext();

  try {
    const res = await fetch(
      `${BASE_URL}/standings?leagueId=103,104&season=${season}&date=${date}`
    );
    if (!res.ok) throw new Error('Failed to fetch standings');
    return await res.json();
  } catch (error) {
    console.error('Error fetching standings:', error);
    return null;
  }
}

export async function getTodayGame() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate() - 1;
  const monthStr = String(month).padStart(2, '0');
  const dayStr = String(day).padStart(2, '0');

  try {
    const res = await fetch(
      `${BASE_URL}/schedule?sportId=1&date=${year}-${monthStr}-${dayStr}`
    );
    if (!res.ok) throw new Error('Failed to fetch standings');
    return await res.json();
  } catch (error) {
    console.error('Error fetching standings:', error);
    return null;
  }
}

export async function getPlayer() {
  try {
    const res = await fetch(`${BASE_URL}/sports/1/players`);
    if (!res.ok) throw new Error('Failed to fetch boxscore');
    return await res.json();
  } catch (error) {
    console.error('Error fetching players:', error);
    return null;
  }
}

export async function getHittingStats() {
  const res = await fetch(
    'https://statsapi.mlb.com/api/v1/stats?stats=season&group=hitting&gameType=R&limit=1000'
  );
  const data = await res.json();
  return data.stats[0].splits; // 모든 선수 스탯
}

export async function getPlayerRankings(playerId) {
  const splits = await getHittingStats();

  const sortedByOPS = [...splits].sort(
    (a, b) => parseFloat(b.stat.ops) - parseFloat(a.stat.ops)
  );
  const sortedByHR = [...splits].sort(
    (a, b) => b.stat.homeRuns - a.stat.homeRuns
  );
  const sortedByRBI = [...splits].sort((a, b) => b.stat.rbi - a.stat.rbi);

  const sortedByAVG = [...splits].sort((a, b) => b.stat.avg - a.stat.avg);

  const findRank = (list) =>
    list.findIndex((p) => p.player.id === playerId) + 1;

  return {
    OPS: {
      rank: findRank(sortedByOPS),
      value: splits.find((p) => p.player.id === playerId)?.stat.ops || 'N/A',
    },
    HR: {
      rank: findRank(sortedByHR),
      value:
        splits.find((p) => p.player.id === playerId)?.stat.homeRuns || 'N/A',
    },
    RBI: {
      rank: findRank(sortedByRBI),
      value: splits.find((p) => p.player.id === playerId)?.stat.rbi || 'N/A',
    },

    AVG: {
      rank: findRank(sortedByAVG),
      value: splits.find((p) => p.player.id === playerId)?.stat.avg || 'N/A',
    },
  };
}

export async function getPitchingStats() {
  const res = await fetch(
    'https://statsapi.mlb.com/api/v1/stats?stats=season&group=pitching&gameType=R&limit=1000'
  );
  const data = await res.json();
  return data.stats[0].splits; // 모든 선수 스탯
}

export async function getPitcherRankings(playerId) {
  const splits = await getPitchingStats(); // 투수 전체 스탯 불러오기

  const sortedByERA = [...splits].sort(
    (a, b) => parseFloat(a.stat.era) - parseFloat(b.stat.era) // ERA는 낮을수록 좋음
  );
  const sortedByW = [...splits].sort((a, b) => b.stat.wins - a.stat.wins);
  const sortedBySO = [...splits].sort(
    (a, b) => b.stat.strikeOuts - a.stat.strikeOuts
  );
  const sortedBySV = [...splits].sort((a, b) => b.stat.saves - a.stat.saves);

  const findRank = (list) =>
    list.findIndex((p) => p.player.id === playerId) + 1;

  return {
    ERA: {
      rank: findRank(sortedByERA),
      value: splits.find((p) => p.player.id === playerId)?.stat.era || 'N/A',
    },
    W: {
      rank: findRank(sortedByW),
      value: splits.find((p) => p.player.id === playerId)?.stat.wins || 'N/A',
    },
    SO: {
      rank: findRank(sortedBySO),
      value:
        splits.find((p) => p.player.id === playerId)?.stat.strikeOuts || 'N/A',
    },
    SV: {
      rank: findRank(sortedBySV),
      value: splits.find((p) => p.player.id === playerId)?.stat.saves || 'N/A',
    },
  };
}
