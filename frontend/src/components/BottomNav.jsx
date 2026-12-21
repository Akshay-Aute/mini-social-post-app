const BottomNav = ({ activeTab, onTabChange }) => {
  return (
    <nav className="bottom-nav">
      <button
        type="button"
        className={`nav-item ${activeTab === "feed" ? "active" : ""}`}
        onClick={() => onTabChange("feed")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
        </svg>
        <span>Feed</span>
      </button>

      <button
        type="button"
        className={`nav-item create-nav-btn ${activeTab === "create" ? "active" : ""}`}
        onClick={() => onTabChange("create")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <path d="M12 8v8M8 12h8" />
        </svg>
        <span>Create</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
        onClick={() => onTabChange("profile")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
        <span>Profile</span>
      </button>
    </nav>
  );
};

export default BottomNav;