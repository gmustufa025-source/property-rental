const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const properties = [
  { _id: '1', title: 'Modern Apartment in Clifton', location: 'Clifton, Karachi', price: 120000, bedrooms: 2, bathrooms: 2, area: '1200 sqft', type: 'Apartment', furnished: 'Furnished', description: 'Ye Clifton ka sab se premium apartment hai. Sea view balcony, 24/7 security, lift, backup generator aur gym ke saath.', amenities: ['WiFi','Gym','Parking','Lift','Security','Generator'], image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&q=80', owner: 'Ahmed Raza', phone: '0300-1234567' },
  { _id: '2', title: 'Luxury Villa in DHA', location: 'DHA Phase 6, Karachi', price: 350000, bedrooms: 4, bathrooms: 4, area: '2500 sqft', type: 'Villa', furnished: 'Fully Furnished', description: 'DHA Phase 6 ki luxury villa, swimming pool, lawn, aur modern kitchen ke saath. Family ke liye best location.', amenities: ['Pool','Lawn','Parking','Security','Gym','WiFi'], image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=80', owner: 'Fatima Khan', phone: '0321-9876543' },
  { _id: '3', title: 'Cozy House in Gulshan', location: 'Gulshan-e-Iqbal, Karachi', price: 85000, bedrooms: 3, bathrooms: 2, area: '1500 sqft', type: 'House', furnished: 'Semi Furnished', description: 'Gulshan me family ke liye cozy house, school aur market ke bilkul paas. Shant mahol.', amenities: ['Parking','WiFi','Security','Generator'], image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1000&q=80', owner: 'Bilal Ahmed', phone: '0333-5556677' },
  { _id: '4', title: 'Sea View Flat', location: 'Sea View, Clifton', price: 180000, bedrooms: 3, bathrooms: 3, area: '1800 sqft', type: 'Flat', furnished: 'Furnished', description: 'Sea View ka khubsurat flat, har room se samandar nazar aata hai. Sunset view ke saath.', amenities: ['Sea View','Lift','Gym','Parking','WiFi'], image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1000&q=80', owner: 'Ayesha Siddiqui', phone: '0301-2345678' },
  { _id: '5', title: 'Family Home in North Nazimabad', location: 'North Nazimabad, Karachi', price: 95000, bedrooms: 4, bathrooms: 3, area: '2000 sqft', type: 'House', furnished: 'Unfurnished', description: 'Bari family ke liye best ghar, 4 kamre, bara sehan, aur masjid ke paas.', amenities: ['Parking','Generator','Security','WiFi'], image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1000&q=80', owner: 'Usman Ali', phone: '0345-1122334' },
  { _id: '6', title: 'Studio in Bahria Town', location: 'Bahria Town, Karachi', price: 60000, bedrooms: 1, bathrooms: 1, area: '800 sqft', type: 'Studio', furnished: 'Furnished', description: 'Students aur single persons ke liye perfect studio, Bahria ki tamam facilities ke saath.', amenities: ['WiFi','Gym','Parking','Security'], image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1000&q=80', owner: 'Hira Shah', phone: '0312-9988776' }
];

app.get('/api/properties', (req, res) => res.json(properties));
app.get('/api/properties/:id', (req, res) => {
  const p = properties.find(x => x._id === req.params.id);
  if(!p) return res.status(404).json({message: 'Not Found'});
  res.json(p);
});
app.listen(5000, () => console.log('Backend chal raha hai port 5000 pe'));