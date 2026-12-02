import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const loc = useLocation();
  const active = (p) => loc.pathname === p ? { color: '#2563eb', fontWeight: 700 } : {};

  return (
    <div style={{background:'white', borderBottom:'1px solid #eee', padding:'12px 25px', display:'flex', justifyContent:'space-between', alignItems:'center', position:'sticky', top:0, zIndex:10}}>
      <Link to="/" style={{textDecoration:'none', fontWeight:800, fontSize:22, color:'#0f172a'}}>🏠 PropertyFinder</Link>
      <div style={{display:'flex', gap:20, alignItems:'center'}}>
        <Link to="/" style={{textDecoration:'none', color:'#333', ...active('/')}}>Home</Link>
        <Link to="/about" style={{textDecoration:'none', color:'#333', ...active('/about')}}>About</Link>
        <Link to="/contact" style={{textDecoration:'none', color:'#333', ...active('/contact')}}>Contact</Link>
        <Link to="/contact" style={{background:'#0f172a', color:'white', padding:'8px 16px', borderRadius:8, textDecoration:'none'}}>Login</Link>
      </div>
    </div>
  );
}