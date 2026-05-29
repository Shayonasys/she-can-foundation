import { Link } from "react-router-dom";
import logo from "../assets/shecan.png";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src={logo} alt="SheCan Logo" className="logo-image" />
        <h1 className="navbar-text">SheCanFoundation</h1>
      </div>

      <div className="nav-actions">
        <a
          className="nav-item"
          href="https://shecanfoundation.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          About
        </a>
        {user ? (
          <>
            <Link className="nav-item" to="/admin">
              Admin Panel
            </Link>
            <button type="button" className="nav-btn" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link className="nav-item" to="/admin/login">
            Admin Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
