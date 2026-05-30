import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLoginContext } from '../contexts/LoginContext';
import '../css/AccountPage.css';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function getProviderLabel(providerId) {
  if (providerId === 'google.com') return 'Google';
  if (providerId === 'facebook.com') return 'Facebook';
  if (providerId === 'apple.com') return 'Apple';
  return providerId || '—';
}

function AccountPage() {
  const { currentUser, favoritePlayers, logout } = useLoginContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  if (!currentUser) {
    return null;
  }

  const provider = getProviderLabel(currentUser.providerData[0]?.providerId);
  const displayName = currentUser.displayName || 'MyPlayer user';
  const email = currentUser.email || '—';

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="account-page">
      <div className="account-shell">
        <header className="account-intro">
          <h1 className="account-title">Account</h1>
          <p className="account-subtitle">
            Manage your profile and saved players.
          </p>
        </header>

        <section className="account-card account-profile">
          {currentUser.photoURL ? (
            <img
              src={currentUser.photoURL}
              alt=""
              className="account-avatar"
            />
          ) : (
            <div className="account-avatar account-avatar--placeholder">
              {displayName.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="account-profile-info">
            <h2>{displayName}</h2>
            <p>{email}</p>
            <span className="account-provider-badge">Signed in with {provider}</span>
          </div>
        </section>

        <section className="account-card">
          <h3 className="account-section-title">Account details</h3>
          <dl className="account-details">
            <div className="account-detail-row">
              <dt>Email</dt>
              <dd>{email}</dd>
            </div>
            <div className="account-detail-row">
              <dt>Sign-in method</dt>
              <dd>{provider}</dd>
            </div>
            <div className="account-detail-row">
              <dt>Member since</dt>
              <dd>{formatDate(currentUser.metadata?.creationTime)}</dd>
            </div>
            <div className="account-detail-row">
              <dt>Last sign-in</dt>
              <dd>{formatDate(currentUser.metadata?.lastSignInTime)}</dd>
            </div>
            <div className="account-detail-row">
              <dt>Favorite players</dt>
              <dd>{favoritePlayers.length}</dd>
            </div>
          </dl>
        </section>

        <section className="account-card account-actions">
          <Link to="/favorites" className="account-btn account-btn--secondary">
            View favorites
          </Link>
          <button
            type="button"
            className="account-btn account-btn--danger"
            onClick={handleLogout}
          >
            Log out
          </button>
        </section>
      </div>
    </div>
  );
}

export default AccountPage;
