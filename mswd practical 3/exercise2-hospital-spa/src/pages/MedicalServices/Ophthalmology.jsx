const Ophthalmology = () => {
  const treatments = [
    { icon: '🔍', text: 'Comprehensive eye exams and vision testing' },
    { icon: '👓', text: 'Prescription glasses & contact lens fitting' },
    { icon: '⚡', text: 'LASIK and laser refractive surgery' },
    { icon: '👁️', text: 'Cataract surgery with premium IOL implants' },
    { icon: '🩺', text: 'Glaucoma diagnosis and management' },
    { icon: '🔬', text: 'Retinal disease treatment & vitreoretinal surgery' },
    { icon: '🌟', text: 'Pediatric ophthalmology and squint correction' },
    { icon: '💧', text: 'Dry eye therapy and corneal treatments' },
  ];

  return (
    <div>
      <div className="service-hero">
        <div className="service-icon-lg g-blue">👁️</div>
        <div>
          <h2 className="service-title">Ophthalmology</h2>
          <p className="service-desc">
            Advanced eye care from routine exams to complex surgical procedures.
            Our ophthalmologists use state-of-the-art technology to protect and restore your vision.
          </p>
        </div>
      </div>

      <div className="stats-row" style={{ marginBottom: '1.5rem' }}>
        {[
          { value: '8K+', label: 'Eye Surgeries/yr' },
          { value: '99%', label: 'LASIK Success' },
          { value: '12', label: 'Specialists' },
          { value: '2003', label: 'Est. Dept.' },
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

export default Ophthalmology;
