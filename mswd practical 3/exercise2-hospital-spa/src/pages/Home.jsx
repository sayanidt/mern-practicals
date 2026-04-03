import { Link } from 'react-router-dom';

const navItems = [
  { to: '/patient-admit/in-patient', icon: '🛏️', label: 'In Patient', sub: 'Admitted care', grad: 'g-blue' },
  { to: '/patient-admit/out-patient', icon: '🚶', label: 'Out Patient', sub: 'Day visits', grad: 'g-teal' },
  { to: '/doctors', icon: '👨‍⚕️', label: 'Our Doctors', sub: 'Expert team', grad: 'g-green' },
  { to: '/medical-services', icon: '🩺', label: 'Medical Services', sub: 'Specialties', grad: 'g-rose' },
  { to: '/contact', icon: '📞', label: 'Contact Us', sub: 'Get in touch', grad: 'g-indigo' },
];

const Home = () => {
  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">🏥 Healthcare Excellence</div>
        <h1 className="page-title">
          Welcome to <span className="teal-text">MediCare</span><br />
          <span className="gradient-text">Hospital & Medical Center</span>
        </h1>
        <p className="page-subtitle">
          Providing world-class healthcare with compassion and expertise. Your health is our highest priority.
        </p>
      </div>

      <div className="stats-row">
        {[
          { value: '25+', label: 'Years Experience' },
          { value: '150+', label: 'Specialist Doctors' },
          { value: '50K+', label: 'Patients Treated' },
          { value: '24/7', label: 'Emergency Care' },
        ].map((s) => (
          <div key={s.label} className="stat-box">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section-header">
        <div className="section-title">Quick Access</div>
        <div className="section-sub">Navigate to any department or service</div>
      </div>

      <div className="quick-grid">
        {navItems.map((item) => (
          <Link key={item.to} to={item.to} className="quick-card">
            <div className={`quick-icon ${item.grad}`}>{item.icon}</div>
            <div className="quick-label">{item.label}</div>
            <div className="quick-sub">{item.sub}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
