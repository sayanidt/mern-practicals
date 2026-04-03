import { useState } from "react";
import "./PassengerList.css";

const initialPassengers = [
  {
    id: 1,
    name: "Aarav Sharma",
    mobile: "9876543210",
    source: "Mumbai",
    destination: "Delhi",
    date: "2026-04-10",
  },
  {
    id: 2,
    name: "Priya Patel",
    mobile: "9123456789",
    source: "Kolkata",
    destination: "Chennai",
    date: "2026-04-12",
  },
];

function PassengerCard({ passenger }) {
  return (
    <div className="passenger-card">
      <div className="passenger-avatar">
        {passenger.name.charAt(0).toUpperCase()}
      </div>
      <div className="passenger-info">
        <h3 className="passenger-name">{passenger.name}</h3>
        <div className="passenger-details">
          <span className="detail-tag">📱 {passenger.mobile}</span>
          <span className="detail-tag">🛫 {passenger.source}</span>
          <span className="detail-tag">🛬 {passenger.destination}</span>
          <span className="detail-tag">📅 {passenger.date}</span>
        </div>
      </div>
    </div>
  );
}

export default function PassengerList() {
  const [passengers, setPassengers] = useState(initialPassengers);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    source: "",
    destination: "",
    date: "",
  });
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!/^\d{10}$/.test(form.mobile)) newErrors.mobile = "Enter valid 10-digit mobile";
    if (!form.source.trim()) newErrors.source = "Source is required";
    if (!form.destination.trim()) newErrors.destination = "Destination is required";
    if (!form.date) newErrors.date = "Date is required";
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const newPassenger = { id: Date.now(), ...form };
    setPassengers([...passengers, newPassenger]);
    setForm({ name: "", mobile: "", source: "", destination: "", date: "" });
    setShowForm(false);
  };

  return (
    <div className="pl-container">
      <div className="pl-header">
        <div>
          <h1 className="pl-title">✈️ Passenger List</h1>
          <p className="pl-subtitle">
            {passengers.length} passenger{passengers.length !== 1 ? "s" : ""} registered
          </p>
        </div>
        <button className="btn-add" onClick={() => setShowForm(!showForm)}>
          {showForm ? "✕ Cancel" : "+ Add Passenger"}
        </button>
      </div>

      {showForm && (
        <form className="passenger-form" onSubmit={handleAdd}>
          <h2 className="form-title">New Passenger</h2>
          <div className="form-grid">
            {[
              { label: "Full Name", name: "name", type: "text", placeholder: "e.g. Ravi Kumar" },
              { label: "Mobile Number", name: "mobile", type: "tel", placeholder: "10-digit number" },
              { label: "Journey Source", name: "source", type: "text", placeholder: "e.g. Mumbai" },
              { label: "Journey Destination", name: "destination", type: "text", placeholder: "e.g. Delhi" },
              { label: "Date of Journey", name: "date", type: "date", placeholder: "" },
            ].map(({ label, name, type, placeholder }) => (
              <div className="form-field" key={name}>
                <label className="form-label">{label}</label>
                <input
                  className={`form-input ${errors[name] ? "input-error" : ""}`}
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                />
                {errors[name] && <span className="error-msg">{errors[name]}</span>}
              </div>
            ))}
          </div>
          <button type="submit" className="btn-submit">
            Add to List
          </button>
        </form>
      )}

      <div className="passenger-list">
        {passengers.map((p) => (
          <PassengerCard key={p.id} passenger={p} />
        ))}
      </div>
    </div>
  );
}
