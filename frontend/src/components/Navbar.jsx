import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "✈ Flight", path: "/flights" },
  { label: "🏨 Hotel", path: "#" },
  { label: "🛂 Visa", path: "#" },
  { label: "🌴 Holidays", path: "#" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const userId = localStorage.getItem("user_id");
  const userName = localStorage.getItem("user_name");

  function handleLogout() {
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_name");
    navigate("/register");
  }

  return (
    <nav style={{
      background: "#fff",
      padding: "0 2.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "64px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      {/* Logo */}
      <Link to="/flights" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div style={{
          background: "linear-gradient(135deg, #00b4d8, #0077b6)",
          borderRadius: "10px",
          width: "36px", height: "36px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.1rem",
        }}>✈</div>
        <span style={{ fontWeight: "800", fontSize: "1.2rem", color: "#0077b6", letterSpacing: "-0.5px" }}>
          FlightBook
        </span>
      </Link>

      {/* Nav Links */}
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: "600",
              color: location.pathname === item.path ? "#0077b6" : "#555",
              background: location.pathname === item.path ? "#e8f4fd" : "transparent",
              transition: "all 0.2s",
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Auth */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {userId ? (
          <>
            <Link to="/my-bookings" style={{
              fontSize: "0.9rem", fontWeight: "600", color: "#555",
            }}>
              My Bookings
            </Link>
            <div style={{ fontSize: "0.875rem", color: "#0077b6", fontWeight: "600" }}>
              Hi, {userName?.split(" ")[0]}
            </div>
            <button onClick={handleLogout} style={{
              padding: "8px 20px",
              background: "#f0f4f8",
              color: "#333",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "0.875rem",
            }}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/register" style={{
            padding: "8px 20px",
            background: "linear-gradient(135deg, #00b4d8, #0077b6)",
            color: "#fff",
            borderRadius: "8px",
            fontWeight: "700",
            fontSize: "0.875rem",
          }}>
            Login / Signup
          </Link>
        )}
      </div>
    </nav>
  );
}
