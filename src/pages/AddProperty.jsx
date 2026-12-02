import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AddProperty() {
  const [form, setForm] = useState({ title: "", location: "", price: "", beds: "", baths: "", area: "", image: "", description: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/properties", form);
      navigate("/");
    } catch (err) {
      alert("Failed to add property");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 500, margin: "40px auto", display: "flex", flexDirection: "column", gap: 10 }}>
      <h2>Add Property</h2>
      {Object.keys(form).map(key => (
        <input key={key} placeholder={key} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} required={key !== "image" && key !== "description"} />
      ))}
      <button type="submit">Add Property</button>
    </form>
  );
}