import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../css/NavBar.css';
import { FaRegUserCircle } from 'react-icons/fa';
import { useState } from 'react';
import Login from './Login.jsx';
import { useLoginContext } from '../contexts/LoginContext.jsx';
import MyPlayerLogo from './MyPlayerLogo.jsx';

function NavBar() {
  const [isModalOpen, setisModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { currentUser, logout } = useLoginContext();
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isFavorites = location.pathname === '/favorites';

  const clickSignIn = () => {
    setisModalOpen(true);
  };

  const closeModal = () => {
    setisModalOpen(false);
  };

  const toggleUserMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleAccountSettings = () => {
    setIsMenuOpen(false);
    navigate('/account');
  };

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      <div className="navbar">
        <div className="navbar-menu">
          <MyPlayerLogo />
          <div className="nav-links">
            <Link to="/" className={`link${isHome ? ' link--active' : ''}`}>
              Home
            </Link>
            {currentUser ? (
              <Link
                to="/favorites"
                className={`link${isFavorites ? ' link--active' : ''}`}
              >
                Favorites
              </Link>
            ) : (
              <p className="link" onClick={clickSignIn}>
                Favorites
              </p>
            )}
          </div>
        </div>
        <div className="profile">
          {!currentUser && (
            <p className="link" onClick={() => clickSignIn()}>
              Sign In
            </p>
          )}

          {currentUser && (
            <div className="profile">
              <FaRegUserCircle className="user-icon" onClick={toggleUserMenu} />
            </div>
          )}

          {currentUser && isMenuOpen && (
            <div className="user-dropdown-menu">
              <p onClick={handleAccountSettings}>Account Settings</p>
              <p onClick={handleLogout}>Log out</p>
            </div>
          )}
        </div>
      </div>

      <div>
        {isModalOpen && (
          <>
            <Login close={closeModal} />
          </>
        )}
      </div>
    </>
  );
}

export default NavBar;
