import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/authContextValue";
import "./Navbar.css";
import somoneLogo from "../assets/Somone_logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <img src={somoneLogo} alt="Somone logo" />
      </Link>

      {/* HAMBURGER BUTTON */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        ☰
      </button>

      {/* MENU */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Accueil
        </Link>

        <Link to="/places" onClick={() => setMenuOpen(false)}>
          Découvrir
        </Link>

        <Link to="/stories" onClick={() => setMenuOpen(false)}>
          Histoires
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)}>
          À propos
        </Link>

        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

        {isAdmin && (
          <Link
            to="/admin/places"
            className="nav-admin-link"
            onClick={() => setMenuOpen(false)}
          >
            Admin
          </Link>
        )}

        {isAuthenticated ? (
          <div className="nav-auth-group">
            <span className="nav-user-badge" title={user.email}>
              {user.name}
            </span>
            <button
              type="button"
              className="nav-auth-btn nav-logout-btn"
              onClick={handleLogout}
            >
              Déconnexion
            </button>
          </div>
        ) : (
          <div className="nav-auth-group">
            <Link
              to="/login"
              className="nav-auth-link"
              onClick={() => setMenuOpen(false)}
            >
              Connexion
            </Link>
            <Link
              to="/register"
              className="nav-auth-cta"
              onClick={() => setMenuOpen(false)}
            >
              Inscription
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;