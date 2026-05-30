function MyPlayerLogo() {
  return (
    <div className="myplayer-logo" aria-label="MyPlayer">
      <svg
        className="myplayer-logo-mark"
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill="rgba(255, 255, 255, 0.08)"
          stroke="rgba(255, 255, 255, 0.14)"
          strokeWidth="1"
        />
        <circle cx="18" cy="18" r="12.5" fill="#F8FAFC" />
        <circle
          cx="18"
          cy="18"
          r="12.5"
          stroke="rgba(15, 23, 42, 0.1)"
          strokeWidth="0.75"
        />
        <path
          d="M18 6.5C13.2 8.6 11 12.4 11 18C11 23.6 13.2 27.4 18 29.5"
          stroke="#60A5FA"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M18 6.5C22.8 8.6 25 12.4 25 18C25 23.6 22.8 27.4 18 29.5"
          stroke="#60A5FA"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M14.2 10.2L12.4 12.6M14.8 14.4L12.6 16.2M15 18.2L12.5 18.2M14.8 21.8L12.6 19.8M14.2 25.8L12.4 23.4"
          stroke="#93C5FD"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M21.8 10.2L23.6 12.6M21.2 14.4L23.4 16.2M21 18.2L23.5 18.2M21.2 21.8L23.4 19.8M21.8 25.8L23.6 23.4"
          stroke="#93C5FD"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
      <span className="myplayer-logo-name">MyPlayer</span>
    </div>
  );
}

export default MyPlayerLogo;
