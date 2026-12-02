import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const localData = [
  { _id: '1', title: 'Modern Apartment in Clifton', location: 'Clifton, Karachi', price: 120000, bedrooms: 2, bathrooms: 2, area: '1200 sqft', type: 'Apartment', furnished: 'Furnished', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&q=80' },
  { _id: '2', title: 'Luxury Villa in DHA', location: 'DHA Phase 6, Karachi', price: 350000, bedrooms: 4, bathrooms: 4, area: '2500 sqft', type: 'Villa', furnished: 'Fully Furnished', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=80' },
  { _id: '3', title: 'Cozy House in Gulshan', location: 'Gulshan-e-Iqbal, Karachi', price: 85000, bedrooms: 3, bathrooms: 2, area: '1500 sqft', type: 'House', furnished: 'Semi Furnished', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1000&q=80' },
  { _id: '4', title: 'Sea View Flat', location: 'Sea View, Clifton', price: 180000, bedrooms: 3, bathrooms: 3, area: '1800 sqft', type: 'Flat', furnished: 'Furnished', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1000&q=80' },
  { _id: '5', title: 'Family Home in North Nazimabad', location: 'North Nazimabad, Karachi', price: 95000, bedrooms: 4, bathrooms: 3, area: '2000 sqft', type: 'House', furnished: 'Unfurnished', image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1000&q=80' },
  { _id: '6', title: 'Studio in Bahria Town', location: 'Bahria Town, Karachi', price: 60000, bedrooms: 1, bathrooms: 1, area: '800 sqft', type: 'Studio', furnished: 'Furnished', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1000&q=80' }
];

function Home() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(400000);
  const [favs, setFavs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/properties')
      .then(r => r.json())
      .then(d => { setProperties(d.length ? d : localData); setLoading(false); })
      .catch(() => { setProperties(localData); setLoading(false); });
  }, []);

  const toggleFav = (id) => {
    setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  };

  const filtered = properties
    .filter(p => (type === 'All' || p.type === type))
    .filter(p => p.price <= maxPrice)
    .filter(p => (p.title + p.location).toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="loader">🏠 Loading Properties...</div>;

  return (
    <div className="home-page">
      <header className="hero">
        <div className="hero-content">
          <span className="badge">✨ Karachi #1 Rental Portal</span>
          <h1>Find Your Dream Home <span>🏠</span></h1>
          <p>Verified Properties • Best Price • No Broker Fee</p>
          <div className="search-box">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search Clifton, DHA, Gulshan..." />
            <select value={type} onChange={e => setType(e.target.value)}>
              <option value="All">All Types</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>House</option>
              <option>Flat</option>
              <option>Studio</option>
            </select>
            <button>Search</button>
          </div>
          <div className="stats">
            <div><b>{properties.length}+</b><span>Properties</span></div>
            <div><b>10k+</b><span>Happy Users</span></div>
            <div><b>500+</b><span>Verified Owners</span></div>
            <div><b>4.9⭐</b><span>Rating</span></div>
          </div>
        </div>
      </header>

      <div className="filter-bar">
        <h2>Available Properties - {filtered.length} {favs.length > 0 && `❤️ Favourites: ${favs.length}`}</h2>
        <label>Max Price: <b>Rs {maxPrice.toLocaleString()}</b>
          <input type="range" min="50000" max="400000" step="10000" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
        </label>
      </div>

      <div className="grid">
        {filtered.map((p, i) => (
          <div key={p._id} className="card" style={{ animationDelay: `${i * 0.08}s` }}>
            <div className="img-box" onClick={() => navigate(`/property/${p._id}`)}>
              <img src={p.image} alt={p.title} />
              <span className="type-tag">{p.type}</span>
              <button className={favs.includes(p._id) ? 'fav-btn active' : 'fav-btn'} onClick={(e) => { e.stopPropagation(); toggleFav(p._id); }}>{favs.includes(p._id) ? '❤️' : '🤍'}</button>
              <span className="price-tag">Rs {p.price.toLocaleString()}/mo</span>
            </div>
            <div className="card-body">
              <h3>{p.title}</h3>
              <p className="loc">📍 {p.location}</p>
              <div className="features"><span>🛏️ {p.bedrooms} Bed</span><span>🛁 {p.bathrooms} Bath</span><span>📐 {p.area}</span></div>
              <div className="card-footer">
                <span className="furnished">{p.furnished}</span>
                <button className="details-btn" onClick={() => navigate(`/property/${p._id}`)}>View Details →</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="no-result">Koi property nahi mili 😔 Filter change karo</p>}

      <div style={{background:'white', padding:'60px 20px', marginTop:40}}>
        <h2 style={{textAlign:'center', fontSize:36}}>How It Works - 3 Easy Steps</h2>
        <div style={{maxWidth:1100, margin:'30px auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:25}}>
          <div style={{textAlign:'center', padding:25, border:'1px solid #eee', borderRadius:16}}><div style={{fontSize:50}}>🔍</div><h3>1. Search Property</h3><p>Clifton, DHA, Gulshan me search karo</p></div>
          <div style={{textAlign:'center', padding:25, border:'1px solid #eee', borderRadius:16}}><div style={{fontSize:50}}>📞</div><h3>2. Contact Owner</h3><p>Direct owner se baat karo, no broker</p></div>
          <div style={{textAlign:'center', padding:25, border:'1px solid #eee', borderRadius:16}}><div style={{fontSize:50}}>🔑</div><h3>3. Move In</h3><p>Pasand aaye to turant shift ho jao</p></div>
        </div>
      </div>

      <div style={{padding:'60px 20px', background:'#f1f5f9'}}>
        <h2 style={{textAlign:'center', fontSize:36}}>What Our Users Say</h2>
        <div style={{maxWidth:1100, margin:'30px auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:20}}>
          <div style={{background:'white', padding:20, borderRadius:14}}><p>⭐⭐⭐⭐⭐</p><p>"Best rental website in Karachi! 2 din me ghar mil gaya."</p><b>- Ali, Clifton</b></div>
          <div style={{background:'white', padding:20, borderRadius:14}}><p>⭐⭐⭐⭐⭐</p><p>"Owner verified hai, fraud nahi. Highly recommended."</p><b>- Sara, DHA</b></div>
          <div style={{background:'white', padding:20, borderRadius:14}}><p>⭐⭐⭐⭐⭐</p><p>"UI bohat professional hai, AirBnB jaisa lagta hai."</p><b>- Hamza, Bahria</b></div>
        </div>
      </div>

      <footer className="footer">
        <h3>Why PropertyFinder?</h3>
        <p>⭐ Trusted by 10,000+ users | 🔒 Safe & Verified | 📞 24/7 Support</p>
        <p>Frontend: React + CSS Animation | Backend: Node.js + Express API | Database: MongoDB Ready</p>
      </footer>
    </div>
  );
}
export default Home;

