const Neuro = () => {
  const treatments = [
    { icon: '🧠', text: 'Stroke diagnosis, treatment and recovery' },
    { icon: '⚡', text: 'Epilepsy monitoring and seizure management' },
    { icon: '🔬', text: 'Brain tumor diagnosis and neurosurgery' },
    { icon: '💆', text: 'Migraine and chronic headache therapies' },
    { icon: '🧘', text: 'Parkinson\'s disease and movement disorder care' },
    { icon: '🔩', text: 'Multiple sclerosis management programs' },
    { icon: '🩺', text: 'Neuroradiology: MRI, fMRI, CT angiography' },
    { icon: '🌙', text: 'Sleep disorder and neuromuscular disease treatment' },
  ];

  return (
    <div>
      <div className="service-hero">
        <div className="service-icon-lg g-indigo">🧠</div>
        <div>
          <h2 className="service-title">Neurology</h2>
          <p className="service-desc">
            Cutting-edge diagnostic and therapeutic services for neurological disorders.
            Our neurology team combines expertise with compassion for every patient's journey.
          </p>
        </div>
      </div>

      <div className="stats-row" style={{ marginBottom: '1.5rem' }}>
        {[
          { value: '3K+', label: 'Neuro Cases/yr' },
          { value: '97%', label: 'Diagnosis Accuracy' },
          { value: '15', label: 'Neurologists' },
          { value: '2001', label: 'Est. Dept.' },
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

export default Neuro;
