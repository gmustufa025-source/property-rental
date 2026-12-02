import { useParams, useNavigate } from 'react-router-dom';

const localData = [
  { _id: '1', title: 'Modern Apartment in Clifton', location: 'Clifton, Karachi', price: 120000, bedrooms: 2, bathrooms: 2, area: '1200 sqft', type: 'Apartment', furnished: 'Furnished', description: 'Ye Clifton ka sab se premium apartment hai. Sea view balcony, 24/7 security, lift, backup generator aur gym ke saath.', amenities: ['WiFi','Gym','Parking','Lift','Security','Generator'], image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&q=80', owner: 'Ahmed Raza', phone: '0300-1234567' },
  { _id: '2', title: 'Luxury Villa in DHA', location: 'DHA Phase 6, Karachi', price: 350000, bedrooms: 4, bathrooms: 4, area: '2500 sqft', type: 'Villa', furnished: 'Fully Furnished', description: 'DHA Phase 6 ki luxury villa, swimming pool, lawn, aur modern kitchen ke saath.', amenities: ['Pool','Lawn','Parking','Security','Gym','WiFi'], image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=80', owner: 'Fatima Khan', phone: '0321-9876543' },
  { _id: '3', title: 'Cozy House in Gulshan', location: 'Gulshan-e-Iqbal, Karachi', price: 85000, bedrooms: 3, bathrooms: 2, area: '1500 sqft', type: 'House', furnished: 'Semi Furnished', description: 'Gulshan me family ke liye cozy house.', amenities: ['Parking','WiFi','Security','Generator'], image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1000&q=80', owner: 'Bilal Ahmed', phone: '0333-5556677' },
  { _id: '4', title: 'Sea View Flat', location: 'Sea View, Clifton', price: 180000, bedrooms: 3, bathrooms: 3, area: '1800 sqft', type: 'Flat', furnished: 'Furnished', description: 'Sea View ka khubsurat flat.', amenities: ['Sea View','Lift','Gym','Parking','WiFi'], image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1000&q=80', owner: 'Ayesha Siddiqui', phone: '0301-2345678' },
  { _id: '5', title: 'Family Home in North Nazimabad', location: 'North Nazimabad, Karachi', price: 95000, bedrooms: 4, bathrooms: 3, area: '2000 sqft', type: 'House', furnished: 'Unfurnished', description: 'Bari family ke liye best ghar.', amenities: ['Parking','Generator','Security','WiFi'], image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1000&q=80', owner: 'Usman Ali', phone: '0345-1122334' },
  { _id: '6', title: 'Studio in Bahria Town', location: 'Bahria Town, Karachi', price: 60000, bedrooms: 1, bathrooms: 1, area: '800 sqft', type: 'Studio', furnished: 'Furnished', description: 'Students ke liye perfect studio.', amenities: ['WiFi','Gym','Parking','Security'], image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1000&q=80', owner: 'Hira Shah', phone: '0312-9988776' }
];

export default function PropertyDetail(){
  const {id} = useParams();
  const navigate = useNavigate();
  const p = localData.find(x => x._id === id);
  if(!p) return <h2 style={{textAlign:'center', marginTop:100}}>Property Not Found - ID: {id}</h2>;
  return (
    <div style={{maxWidth:1100, margin:'20px auto', padding:'0 20px'}}>
      <button onClick={()=>navigate(-1)} style={{padding:'10px 18px', borderRadius:8, border:'1px solid #ddd', cursor:'pointer', background:'white'}}>← Back to Home</button>
      <div style={{display:'grid', gridTemplateColumns:'1.2fr .8fr', gap:30, marginTop:20, background:'white', borderRadius:18, overflow:'hidden', boxShadow:'0 10px 30px rgba(0,0,0,.1)'}}>
        <img src={p.image} style={{width:'100%', height:500, objectFit:'cover'}} alt=""/>
        <div style={{padding:25}}>
          <span style={{background:'#2563eb', color:'white', padding:'6px 12px', borderRadius:20, fontSize:13}}>{p.type} • {p.furnished}</span>
          <h1 style={{margin:'12px 0 5px'}}>{p.title}</h1>
          <p>📍 {p.location}</p>
          <h2 style={{color:'#2563eb'}}>Rs {p.price.toLocaleString()}/month</h2>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, margin:'20px 0'}}>
            <div style={{background:'#f1f5f9', padding:12, borderRadius:10}}>🛏️ {p.bedrooms} Bed</div>
            <div style={{background:'#f1f5f9', padding:12, borderRadius:10}}>🛁 {p.bathrooms} Bath</div>
            <div style={{background:'#f1f5f9', padding:12, borderRadius:10}}>📐 {p.area}</div>
            <div style={{background:'#f1f5f9', padding:12, borderRadius:10}}>🏠 {p.type}</div>
          </div>
          <p style={{lineHeight:1.6, color:'#444'}}>{p.description}</p>
          <h4>Amenities: {p.amenities.join(', ')}</h4>
          <div style={{background:'#0f172a', color:'white', padding:18, borderRadius:12, marginTop:20}}>
            <b>👤 Owner: {p.owner}</b><br/>📞 {p.phone}<br/>
            <button onClick={()=>alert('Booking Request Sent to ' + p.owner)} style={{marginTop:12, background:'#22c55e', border:'none', padding:'13px 20px', borderRadius:8, color:'white', fontWeight:700, cursor:'pointer', width:'100%', fontSize:16}}>Book Now - Contact Owner</button>
          </div>
        </div>
      </div>
    </div>
  )
}