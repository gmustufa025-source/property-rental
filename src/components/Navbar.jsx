import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handle = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);

  return (
    <nav style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 16px", background:"#0f172a", position:"sticky", top:0, zIndex:999, width:"100%", boxSizing:"border-box", flexWrap:"wrap" }}>
      <Link to="/" style={{ fontSize:"22px", fontWeight:"800", textDecoration:"none", color:"#facc15", whiteSpace:"nowrap" }}>🏠 PropertyFinder</Link>

      {/* Laptop pe ye dikhega */}
      {!isMobile && (
        <div style={{ display:"flex", gap:"20px", alignItems:"center" }}>
          <Link to="/" style={{ textDecoration:"none", color:"white" }}>Home</Link>
          <Link to="/about" style={{ textDecoration:"none", color:"white" }}>About</Link>
          <Link to="/contact" style={{ textDecoration:"none", color:"white" }}>Contact</Link>
          <Link to="/login" style={{ background:"white", color:"black", padding:"8px 16px", borderRadius:"8px", textDecoration:"none", fontWeight:"600" }}>Login</Link>
        </div>
      )}

      {/* Mobile pe ye dikhega - SAFED button */}
      {isMobile && (
        <div onClick={() => setOpen(!open)} style={{ fontSize:"30px", cursor:"pointer", color:"white", background:"white", padding:"2px 10px", borderRadius:"6px", lineHeight:"1", color:"black", fontWeight:"900" }}>
          {open ? "✕" : "☰"}
        </div>
      )}

      {isMobile && open && (
        <div style={{ width:"100%", background:"#1e293b", display:"flex", flexDirection:"column", padding:"20px", gap:"18px", marginTop:"12px", borderRadius:"12px" }}>
          <Link to="/" onClick={()=>setOpen(false)} style={{ color:"white", textDecoration:"none", fontSize:"18px" }}>Home</Link>
          <Link to="/about" onClick={()=>setOpen(false)} style={{ color:"white", textDecoration:"none", fontSize:"18px" }}>About</Link>
          <Link to="/contact" onClick={()=>setOpen(false)} style={{ color:"white", textDecoration:"none", fontSize:"18px" }}>Contact</Link>
          <Link to="/login" onClick={()=>setOpen(false)} style={{ background:"white", color:"black", padding:"12px", borderRadius:"8px", textAlign:"center", textDecoration:"none", fontWeight:"700" }}>Login</Link>
          <Link to="/register" onClick={()=>setOpen(false)} style={{ background:"#2563eb", color:"white", padding:"12px", borderRadius:"8px", textAlign:"center", textDecoration:"none", fontWeight:"700" }}>Register</Link>
        </div>
      )}
    </nav>
  );
}
