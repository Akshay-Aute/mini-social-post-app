import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">S</span>
          <span>SocialFeed</span>
        </Link>

        <div className="navbar-links">
          {user ? (
            <>
              <div className="navbar-user-chip">
                <span className="navbar-avatar">
                  {getInitials(user.fullName)}
                </span>
                <span className="navbar-user">
                  {user.fullName?.split(" ")[0]}
                </span>
              </div>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Log in
              </Link>
              <Link to="/signup" className="btn-primary-sm">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
