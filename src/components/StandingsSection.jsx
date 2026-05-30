
import { useEffect, useState } from 'react';
import { getStandings, getMlbDateContext } from '../services/mlbApi';
import DivisionStandings from './DivisionStandings';

function StandingsSection() {
  const [divisions, setDivisions] = useState(null);
  const { shortLabel: asOfDate } = getMlbDateContext();

  useEffect(() => {
    async function fetchData() {
      const data = await getStandings();
      if (data?.records) {
        setDivisions(data.records);
      }
    }

    fetchData();
  }, []);

  if (!divisions) {
    return <p className="dashboard-loading">Loading standings…</p>;
  }

  return (
    <section className="standings-section">
      <div className="dashboard-section-head">
        <h2 className="dashboard-section-title">Division Standings</h2>
        <span className="dashboard-section-badge">As of {asOfDate}</span>
      </div>
      {divisions.map((division) => (
        <DivisionStandings key={division.division.id} division={division} />
      ))}
    </section>
  );
}

export default StandingsSection;
