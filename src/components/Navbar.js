import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [location]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 2rem",
      background: "rgba(15,17,23,0.96)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
      zIndex: 1000
    }}>

      {/* Brand */}
      <div>
        <Link to="/" style={{
          fontSize: "1.2rem",
          fontWeight: "bold",
          textDecoration: "none",
          color: "white"
        }}>
          ✈ Wanderly
        </Link>
      </div>

      {/* Desktop Menu */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        "@media (max-width: 768px)": { display: "none" }
      }} className="desktop-menu">
        <Link to="/" style={{
          textDecoration: "none",
          color: isActive("/") ? "#5b8dee" : "#9aa0b8",
          fontSize: "0.9rem"
        }}>
          Home
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" style={{
              textDecoration: "none",
              color: isActive("/dashboard") ? "#5b8dee" : "#9aa0b8",
              fontSize: "0.9rem"
            }}>
              Dashboard
            </Link>
            <Link to="/trips" style={{
              textDecoration: "none",
              color: isActive("/trips") ? "#5b8dee" : "#9aa0b8",
              fontSize: "0.9rem"
            }}>
              My Trips
            </Link>
            <Link to="/profile" style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #5b8dee, #7c5df8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
              color: "white",
              fontWeight: "bold",
              fontSize: "0.9rem"
            }}>
              {user.name?.charAt(0).toUpperCase()}
            </Link>
            <button onClick={handleLogout} style={{
              background: "none",
              color: "#9aa0b8",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "6px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "0.85rem",
              transition: "all 0.2s"
            }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              textDecoration: "none",
              color: "#9aa0b8",
              fontSize: "0.9rem"
            }}>
              Login
            </Link>
            <Link to="/register" style={{
              textDecoration: "none",
              background: "linear-gradient(135deg, #5b8dee, #7c5df8)",
              color: "white",
              padding: "8px 18px",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: "500",
              whiteSpace: "nowrap"
            }}>
              Get Started
            </Link>
          </>
        )}
      </div>

      {/* Hamburger Button (mobile) */}
      <button
        className="hamburger-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "8px",
          color: "white",
          fontSize: "1.5rem",
          lineHeight: 1
        }}
      >
        {menuOpen ? "✕" : "⋮"}
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div style={{
          position: "absolute",
          top: "64px",
          left: 0,
          right: 0,
          background: "rgba(15,17,23,0.98)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "1rem 2rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          zIndex: 999
        }}>
        
            
          <Link to="/" style={{
            textDecoration: "none",
            color: isActive("/") ? "#5b8dee" : "#9aa0b8",
            padding: "10px 0",
            borderBottom: "1px solid rgba(255,255,255,0.05)"
          }}>
            🏠 Home
          </Link>

          {user ? (
            <>
              <Link to="/dashboard" style={{
                textDecoration: "none",
                color: isActive("/dashboard") ? "#5b8dee" : "#9aa0b8",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)"
              }}>
                📊 Dashboard
              </Link>
              <Link to="/trips" style={{
                textDecoration: "none",
                color: isActive("/trips") ? "#5b8dee" : "#9aa0b8",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)"
              }}>
                ✈ My Trips
              </Link>
              <Link to="/profile" style={{
                textDecoration: "none",
                color: isActive("/profile") ? "#5b8dee" : "#9aa0b8",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)"
              }}>
                👤 Profile
              </Link>
              <button onClick={handleLogout} style={{
                background: "rgba(239,68,68,0.1)",
                color: "#ef4444",
                border: "1px solid rgba(239,68,68,0.2)",
                padding: "10px 16px",
                borderRadius: "8px",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "0.9rem"
              }}>
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                textDecoration: "none",
                color: "#9aa0b8",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)"
              }}>
                🔑 Login
              </Link>
              <Link to="/register" style={{
                textDecoration: "none",
                background: "linear-gradient(135deg, #5b8dee, #7c5df8)",
                color: "white",
                padding: "10px 16px",
                borderRadius: "8px",
                textAlign: "center",
                fontWeight: "500"
              }}>
                🚀 Get Started
              </Link>
            </>
          )}
        </div>
      )}

      {/* CSS for responsive */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .hamburger-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;