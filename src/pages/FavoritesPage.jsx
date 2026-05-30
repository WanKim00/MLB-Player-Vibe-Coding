import TodayGames from '../components/TodayGames';
import { useLoginContext } from '../contexts/LoginContext';
import FavoritePlayer from '../components/FavoritePlayer.jsx';
import '../css/FavoritePlayer.css';

function FavoritesPage() {
  const { favoritePlayers } = useLoginContext();

  return (
    <div className="favorites-page">
      <TodayGames />
      <div className="favorite">
        {favoritePlayers.length === 0 ? (
          <p className="favorite-empty">No favorite players yet.</p>
        ) : (
          favoritePlayers.map((p) => (
            <FavoritePlayer key={p.id} id={p.id} />
          ))
        )}
      </div>
    </div>
  );
}

export default FavoritesPage;
