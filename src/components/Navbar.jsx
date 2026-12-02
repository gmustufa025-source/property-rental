import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px 16px",
      background: "#0f172a",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      width: "100%",
      boxSizing: "border-box",
    }}>
      <Link to="/" style={{ fontSize: "20px", fontWeight: "800", color: "#facc15", textDecoration: "none" }}>
        🏠 PropertyFinder
      </Link>

      {/* Hamburger - Mobile only */}
      <div onClick={() => setOpen(!open)} style={{
        fontSize: "26px",
        color: "white",
        cursor: "pointer",
        padding: "4px 8px",
        userSelect: "none"
      }}>
        {open ? "✕" : "☰"}
      </div>

      {/* DROPDOWN MENU - AB FULL SCREEN AAYEGA */}
      {open && (
        <div style={{
          position: "absolute",
          top: "60px",
          left: "0",
          right: "0",
          background: "#0f172a",
          display: "flex",
          flexDirection: "column",
          padding: "20px",
          gap: "20px",
          borderTop: "1px solid #1e293b",
          boxShadow: "0 10px 20px rgba(0,0,0,0.5)",
        }}>
          <Link to="/" onClick={() => setOpen(false)} style={linkStyle}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)} style={linkStyle}>About</Link>
          <Link to="/contact" onClick={() => setOpen(false)} style={linkStyle}>Contact</Link>
          <Link to="/login" onClick={() => setOpen(false)} style={{ ...linkStyle, background: "white", color: "black", padding: "12px", borderRadius: "8px", textAlign: "center", fontWeight: "700" }}>Login</Link>
          <Link to="/register" onClick={() => setOpen(false)} style={{ ...linkStyle, background: "#2563eb", color: "white", padding: "12px", borderRadius: "8px", textAlign: "center", fontWeight: "700" }}>Register</Link>
        </div>
      )}
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
  fontWeight: "500"
};
