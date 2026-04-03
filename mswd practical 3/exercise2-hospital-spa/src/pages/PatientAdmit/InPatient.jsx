const InPatient = () => {
  const procedures = [
    { icon: '📋', text: 'Complete medical evaluation on admission' },
    { icon: '🛏️', text: 'Private & shared ward accommodations available' },
    { icon: '💊', text: 'Around-the-clock medication administration' },
    { icon: '👩‍⚕️', text: 'Dedicated nursing staff assigned per patient' },
    { icon: '🍽️', text: 'Dietitian-approved meals & special diets' },
    { icon: '🔬', text: 'On-site lab and diagnostic testing' },
    { icon: '👨‍👩‍👦', text: 'Family consultation and support services' },
    { icon: '📱', text: 'Patient portal for real-time health updates' },
  ];

  return (
    <div>
      <div className="service-hero">
        <div className="service-icon-lg g-blue">🏥</div>
        <div>
          <h2 className="service-title">In Patient Services</h2>
          <p className="service-desc">
            Comprehensive inpatient care for patients requiring extended medical treatment,
            surgery recovery, or continuous monitoring with 24/7 nursing support.
          </p>
        </div>
      </div>

      <div className="stats-row" style={{ marginBottom: '1.5rem' }}>
        {[
          { value: '200+', label: 'Beds Available' },
          { value: '24/7', label: 'Nursing Care' },
          { value: '98%', label: 'Recovery Rate' },
          { value: '4.9★', label: 'Patient Rating' },
        ].map((s) => (
          <div key={s.label} className="stat-box">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section-title" style={{ marginBottom: '1rem' }}>What We Provide</div>
      <div className="features-list">
        {procedures.map((p, i) => (
          <div key={i} className="feature-item">
            <span className="feat-icon">{p.icon}</span>
            {p.text}
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '1.5rem', padding: '1.25rem', background: 'rgba(14,165,233,0.08)',
        border: '1px solid rgba(14,165,233,0.2)', borderRadius: '14px',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <span style={{ fontSize: '1.4rem' }}>📞</span>
        <div>
          <div style={{ fontWeight: 700, marginBottom: '0.15rem' }}>Admission Helpline</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Call us at <strong style={{ color: 'var(--accent-blue)' }}>+1-800-MEDICARE</strong> for assisted admission process
          </div>
        </div>
      </div>
    </div>
  );
};

export default InPatient;
