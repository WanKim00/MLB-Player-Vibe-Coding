import { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import '../css/Login.css';
import { useLoginContext } from '../contexts/LoginContext.jsx';

function Login({ close }) {
  const [errorMsg, setErrorMsg] = useState('');
  const { loginWithGoogle, currentUser } = useLoginContext();

  useEffect(() => {
    if (currentUser) close();
  }, [currentUser, close]);

  useEffect(() => {
    if (errorMsg) {
      const timer = setTimeout(() => setErrorMsg(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [errorMsg]);

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch {
      setErrorMsg('Google sign-in failed. Please try again.');
    }
  };

  return (
    <>
      {errorMsg && <div className="Login-error-banner">{errorMsg}</div>}
      <div className="Login-modal">
        <div className="Login-container">
          <button className="Login-close" onClick={close} type="button">
            &times;
          </button>
          <h1 className="Login-header">Sign in</h1>
          <p className="Login-subtitle">
            Use your Google account to save favorite players.
          </p>

          <button
            type="button"
            className="Login-google-button"
            onClick={handleGoogleLogin}
          >
            <FcGoogle className="Login-google-icon" aria-hidden />
            Continue with Google
          </button>
        </div>
      </div>
    </>
  );
}

export default Login;
