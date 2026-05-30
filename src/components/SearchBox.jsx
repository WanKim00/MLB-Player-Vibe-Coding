import React, { useState, useEffect, useMemo } from 'react';
import { FiSearch } from 'react-icons/fi';
import { getPlayer } from '../services/mlbApi';
import SearchPlayer from './SearchPlayer';
import '../css/SearchBox.css';
import PlayerModal from './PlayerModal';

const FEATURED_PLAYER_IDS = [
  808982, // Jung Hoo Lee
  673490, // Ha-Seong Kim
  808975, // Hyeseong Kim
  678225, // Jihwan Bae
  808967, // Yoshinobu Yamamoto
  808963, // Roki Sasaki
  506433, // Darvish
  673548, // suzuki seiya
  673513, // Matsui
  579328, // Kikuchi
  592450, // Aaron Judge (Yankees)
  660271, // Shohei Ohtani (Dodgers)
  660670, // Ronald Acuña Jr. (Braves)
  608369, // Paul Goldschmidt (Cardinals)
  547180, // Bryce Harper (Phillies)
  547989, // José Abreu (White Sox)
  518692, // Freddie Freeman (Dodgers)
  605141, // Mookie Betts (Dodgers)
  545361, // Mike Trout (Angels)
  608336, // Juan Soto (Yankees)
  664056, // Corey Seager (Rangers)
  663586, // Yordan Alvarez (Astros)
];

function SearchBox() {
  const [allPlayers, setAllPlayers] = useState([]);
  const [tmpInput, setTmpInput] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const player = await getPlayer();
      setAllPlayers(player.people ?? []);
    }
    fetchData();
  }, []);

  const players = useMemo(() => {
    const query = tmpInput.trim().toLowerCase();

    if (!query) {
      return allPlayers.filter((p) => FEATURED_PLAYER_IDS.includes(p.id));
    }

    return allPlayers.filter((p) =>
      p.fullName.toLowerCase().includes(query)
    );
  }, [allPlayers, tmpInput]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handlePlayerClick = (player) => {
    setSelectedPlayer(player);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="search-box">
        <div className="search-header">
          <h2>Search &amp; follow players</h2>
        </div>
        <form className="search" onSubmit={handleSubmit}>
          <input
            className="search-input"
            type="text"
            value={tmpInput}
            onChange={(e) => setTmpInput(e.target.value)}
            placeholder="Search Player"
          />
          <button className="search-btn" type="submit" aria-label="Search">
            <FiSearch />
          </button>
        </form>
        <div className="Searched-Player">
          {players.map((p) => (
            <div key={p.id} onClick={() => handlePlayerClick(p)}>
              <SearchPlayer
                id={p.id}
                firstName={p.firstName}
                lastName={p.lastName}
              />
            </div>
          ))}
        </div>

        {isModalOpen && (
          <PlayerModal player={selectedPlayer} onClose={closeModal} />
        )}
      </div>
    </>
  );
}

export default SearchBox;
