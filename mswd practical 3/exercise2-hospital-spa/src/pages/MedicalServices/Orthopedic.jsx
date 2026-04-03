const Orthopedic = () => {
  const treatments = [
    { icon: '🦴', text: 'Fracture management and bone healing' },
    { icon: '🦵', text: 'Knee & hip replacement surgery' },
    { icon: '💪', text: 'Shoulder arthroscopy and rotator cuff repair' },
    { icon: '🔩', text: 'Spinal surgery and disc treatment' },
    { icon: '🏃', text: 'Sports injury rehabilitation' },
    { icon: '🧘', text: 'Physiotherapy and occupational therapy' },
    { icon: '🔬', text: 'Joint injection and pain management' },
    { icon: '🩻', text: 'Advanced imaging: MRI, CT, X-ray diagnostics' },
  ];

  return (
    <div>
      <div className="service-hero">
        <div className="service-icon-lg g-teal">🦴</div>
        <div>
          <h2 className="service-title">Orthopedic</h2>
          <p className="service-desc">
            Comprehensive orthopedic care from acute injuries to chronic conditions.
            Restoring mobility and quality of life with minimally invasive techniques.
          </p>
        </div>
      </div>

      <div className="stats-row" style={{ marginBottom: '1.5rem' }}>
        {[
          { value: '5K+', label: 'Surgeries/yr' },
          { value: '95%', label: 'Patient Mobility' },
          { value: '20+', label: 'Surgeons' },
          { value: '1998', label: 'Est. Dept.' },
        ].map((s) => (
          <div key={s.label} className="stat-box">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section-title" style={{ marginBottom: '1rem' }}>Our Treatments</div>
      <div className="features-list">
        {treatments.map((t, i) => (
          <div key={i} className="feature-item">
            <span className="feat-icon">{t.icon}</span>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orthopedic;
