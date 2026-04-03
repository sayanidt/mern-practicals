const OutPatient = () => {
  const services = [
    { icon: '📅', text: 'Flexible appointment scheduling (online & walk-in)' },
    { icon: '🩺', text: 'General and specialist consultations' },
    { icon: '💉', text: 'Vaccinations and preventive care' },
    { icon: '🔬', text: 'Quick diagnostic tests and lab work' },
    { icon: '💊', text: 'Prescription and pharmacy services on-site' },
    { icon: '🩻', text: 'Imaging: X-ray, MRI, CT Scan' },
    { icon: '🧘', text: 'Physiotherapy and rehabilitation sessions' },
    { icon: '👁️', text: 'Health screening programs' },
  ];

  return (
    <div>
      <div className="service-hero">
        <div className="service-icon-lg g-teal">🚶</div>
        <div>
          <h2 className="service-title">Out Patient Services</h2>
          <p className="service-desc">
            Expert consultations, diagnostics, and treatments for patients who don't require
            overnight stays — fast, convenient, and comprehensive same-day care.
          </p>
        </div>
      </div>

      <div className="stats-row" style={{ marginBottom: '1.5rem' }}>
        {[
          { value: '500+', label: 'Daily Visits' },
          { value: '30min', label: 'Avg Wait Time' },
          { value: '60+', label: 'Specialties' },
          { value: '4.8★', label: 'Patient Rating' },
        ].map((s) => (
          <div key={s.label} className="stat-box">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section-title" style={{ marginBottom: '1rem' }}>Available Services</div>
      <div className="features-list">
        {services.map((s, i) => (
          <div key={i} className="feature-item">
            <span className="feat-icon">{s.icon}</span>
            {s.text}
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '1.5rem', padding: '1.25rem', background: 'rgba(20,184,166,0.08)',
        border: '1px solid rgba(20,184,166,0.2)', borderRadius: '14px',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <span style={{ fontSize: '1.4rem' }}>🌐</span>
        <div>
          <div style={{ fontWeight: 700, marginBottom: '0.15rem' }}>Book Online</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Schedule your appointment at <strong style={{ color: 'var(--accent-teal)' }}>medicare.hospital/book</strong> — available 24/7
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutPatient;
