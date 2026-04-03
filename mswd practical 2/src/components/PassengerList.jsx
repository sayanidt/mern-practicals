import { useState } from "react";

// Exercise 1 (Sheet 1): PassengerList component
// Receives an array of passengers as props and renders a list.
// Each passenger has: name, mobile, journeySource, journeyDestination, dateOfJourney
// Includes a form to add a new passenger to the list.

function PassengerList({ initialPassengers = [] }) {
  const [passengers, setPassengers] = useState(initialPassengers);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    journeySource: "",
    journeyDestination: "",
    dateOfJourney: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleAdd = () => {
    const { name, mobile, journeySource, journeyDestination, dateOfJourney } = form;
    if (!name || !mobile || !journeySource || !journeyDestination || !dateOfJourney) {
      setError("Please fill in all fields before adding.");
      return;
    }
    setPassengers([...passengers, { ...form, id: Date.now() }]);
    setForm({ name: "", mobile: "", journeySource: "", journeyDestination: "", dateOfJourney: "" });
  };

  return (
    <div className="card">
      <h2 className="card-title">✈️ Passenger List</h2>
      <p className="card-subtitle">Exercise 1 — Props &amp; Dynamic List Rendering</p>

      {/* Add Passenger Form */}
      <div className="form-grid">
        <div className="form-group">
          <label>Passenger Name</label>
          <input
            id="passenger-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Sayan Dutta"
          />
        </div>
        <div className="form-group">
          <label>Mobile Number</label>
          <input
            id="passenger-mobile"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="e.g. 9876543210"
            maxLength={10}
          />
        </div>
        <div className="form-group">
          <label>Journey Source</label>
          <input
            id="passenger-source"
            name="journeySource"
            value={form.journeySource}
            onChange={handleChange}
            placeholder="e.g. Kolkata"
          />
        </div>
        <div className="form-group">
          <label>Journey Destination</label>
          <input
            id="passenger-destination"
            name="journeyDestination"
            value={form.journeyDestination}
            onChange={handleChange}
            placeholder="e.g. Mumbai"
          />
        </div>
        <div className="form-group">
          <label>Date of Journey</label>
          <input
            id="passenger-date"
            name="dateOfJourney"
            type="date"
            value={form.dateOfJourney}
            onChange={handleChange}
          />
        </div>
        <div className="form-group form-action">
          <button id="add-passenger-btn" className="btn-primary" onClick={handleAdd}>
            + Add Passenger
          </button>
        </div>
      </div>

      {error && <p className="error-msg">{error}</p>}

      {/* Passenger Table */}
      {passengers.length === 0 ? (
        <div className="empty-state">No passengers added yet. Use the form above to add one.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Date of Journey</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map((p, idx) => (
                <tr key={p.id || idx}>
                  <td>{idx + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.mobile}</td>
                  <td>{p.journeySource}</td>
                  <td>{p.journeyDestination}</td>
                  <td>{p.dateOfJourney}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="count-badge">Total Passengers: {passengers.length}</div>
    </div>
  );
}

export default PassengerList;
