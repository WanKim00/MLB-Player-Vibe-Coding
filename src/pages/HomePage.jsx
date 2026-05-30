import StandingsSection from '../components/StandingsSection';
import TodayGames from '../components/TodayGames';
import SearchBox from '../components/SearchBox';
import NewsSection from '../components/NewsSection';
import HomerunStanding from '../components/HomerunStanding';
import WinStanding from '../components/WinStanding';
import BattingAverageStanding from '../components/BattingAverageStanding';
import '../css/HomePage.css';

function HomePage() {
  return (
    <div className="homepage">
      <section
        className="dashboard-scores dashboard-scores--flush"
        aria-label="Today's games"
      >
        <TodayGames />
      </section>

      <div className="dashboard-intro">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          MLB scores, standings, player search, and league leaders in one place.
        </p>
      </div>

      <div className="dashboard-shell">
        <div className="dashboard-bento">
          <aside className="dashboard-bento__standings">
            <StandingsSection />
          </aside>

          <div className="dashboard-bento__main">
            <div className="dashboard-card">
              <SearchBox />
            </div>
            <div className="dashboard-card dashboard-card--news">
              <NewsSection />
            </div>
          </div>

          <aside className="dashboard-bento__leaders">
            <div className="dashboard-card dashboard-card--compact">
              <HomerunStanding />
            </div>
            <div className="dashboard-card dashboard-card--compact">
              <WinStanding />
            </div>
            <div className="dashboard-card dashboard-card--compact">
              <BattingAverageStanding />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
