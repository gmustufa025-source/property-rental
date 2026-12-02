export default function PropertyCard({ property }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 10, overflow: "hidden" }}>
      <img src={property.image || "https://via.placeholder.com/400"} alt={property.title} style={{ width: "100%", height: 180, objectFit: "cover" }} />
      <div style={{ padding: 12 }}>
        <h3>{property.title}</h3>
        <p>{property.location} - Rs {property.price}</p>
        <p>{property.beds} Beds | {property.baths} Baths | {property.area} sqft</p>
      </div>
    </div>
  );
}