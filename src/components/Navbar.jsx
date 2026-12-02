import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 16px",
        background: "white",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        width: "100%",
        boxSizing: "border-box",
        flexWrap: "wrap",
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          fontSize: "22px",
          fontWeight: "800",
          textDecoration: "none",
          color: "black",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          whiteSpace: "nowrap",
        }}
      >
        🏠 PropertyFinder
      </Link>

      {/* Desktop Menu */}
      <div
        className="desktop-menu"
        style={{ display: "flex", gap: "20px", alignItems: "center" }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "#2563eb", fontWeight: "600" }}>Home</Link>
        <Link to="/about" style={{ textDecoration: "none", color: "black" }}>About</Link>
        <Link to="/contact" style={{ textDecoration: "none", color: "black" }}>Contact</Link>
        <Link
          to="/login"
          style={{
            background: "black",
            color: "white",
            padding: "8px 18px",
            borderRadius: "8px",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Login
        </Link>
      </div>

      {/* Mobile Hamburger Button */}
      <div
        className="mobile-btn"
        onClick={() => setOpen(!open)}
        style={{
          display: "none",
          fontSize: "28px",
          cursor: "pointer",
          padding: "0 5px",
        }}
      >
        ☰
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div
          style={{
            width: "100%",
            background: "white",
            display: "flex",
            flexDirection: "column",
            padding: "15px 0 5px 0",
            gap: "15px",
          }}
        >
          <Link to="/" onClick={() => setOpen(false)} style={{ textDecoration: "none", color: "#2563eb", fontWeight: "600" }}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)} style={{ textDecoration: "none", color: "black" }}>About</Link>
          <Link to="/contact" onClick={() => setOpen(false)} style={{ textDecoration: "none", color: "black" }}>Contact</Link>
          <Link
            to="/login"
            onClick={() => setOpen(false)}
            style={{ background: "black", color: "white", padding: "10px", borderRadius: "8px", textAlign: "center", textDecoration: "none" }}
          >
            Login
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
