const doctors = [
  { name: 'Dr. Sarah Williams', spec: 'Ophthalmology', exp: '18 years', emoji: '👩‍⚕️', grad: 'g-blue', avail: 'Mon-Fri' },
  { name: 'Dr. James Chen', spec: 'Orthopedic Surgery', exp: '22 years', emoji: '👨‍⚕️', grad: 'g-teal', avail: 'Mon-Sat' },
  { name: 'Dr. Priya Nair', spec: 'Neurology', exp: '15 years', emoji: '👩‍⚕️', grad: 'g-indigo', avail: 'Tue-Sat' },
  { name: 'Dr. Michael Torres', spec: 'Cardiology', exp: '20 years', emoji: '👨‍⚕️', grad: 'g-rose', avail: 'Mon-Fri' },
  { name: 'Dr. Aisha Patel', spec: 'Dermatology', exp: '12 years', emoji: '👩‍⚕️', grad: 'g-green', avail: 'Mon-Thu' },
  { name: 'Dr. Robert Kim', spec: 'General Surgery', exp: '25 years', emoji: '👨‍⚕️', grad: 'g-amber', avail: 'Mon-Sat' },
  { name: 'Dr. Elena Russo', spec: 'Pediatrics', exp: '14 years', emoji: '👩‍⚕️', grad: 'g-pink', avail: 'Mon-Fri' },
  { name: 'Dr. David Singh', spec: 'Radiology', exp: '19 years', emoji: '👨‍⚕️', grad: 'g-blue', avail: 'Mon-Fri' },
];

const Doctors = () => {
  const book = (name) => alert(`Appointment requested with ${name}! Our team will confirm shortly. 📅`);

  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">👨‍⚕️ Medical Team</div>
        <h1 className="page-title">Meet Our <span className="gradient-text">Expert Doctors</span></h1>
        <p className="page-subtitle">
          Our team of over 150 board-certified specialists is dedicated to delivering
          personalized, evidence-based care.
        </p>
      </div>

      <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
        {doctors.map((d) => (
          <div key={d.name} className="doctor-card">
            <div className={`doctor-avatar ${d.grad}`}>{d.emoji}</div>
            <div className="doctor-name">{d.name}</div>
            <div className="doctor-spec">{d.spec}</div>
            <div className="doctor-exp">{d.exp} experience · {d.avail}</div>
            <div>
              <span className="tag">Available</span>
            </div>
            <button className="book-btn" onClick={() => book(d.name)}>
              📅 Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;
