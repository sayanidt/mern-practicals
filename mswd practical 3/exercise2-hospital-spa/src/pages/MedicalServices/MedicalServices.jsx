import { NavLink, Outlet } from 'react-router-dom';

const services = [
  { to: 'ophthalmology', icon: '👁️', label: 'Ophthalmology' },
  { to: 'orthopedic', icon: '🦴', label: 'Orthopedic' },
  { to: 'neuro', icon: '🧠', label: 'Neurology' },
];

const MedicalServices = () => {
  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">🩺 Specialties</div>
        <h1 className="page-title">Medical <span className="gradient-text">Services</span></h1>
        <p className="page-subtitle">
          Cutting-edge specialty care across a wide range of medical disciplines,
          powered by advanced technology and compassionate professionals.
        </p>
      </div>

      <div className="nested-container">
        {/* Sub-route sidebar */}
        <div className="nested-sidebar">
          <div className="nested-sidebar-title">Departments</div>
          {services.map((s) => (
            <NavLink
              key={s.to}
              to={s.to}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {s.icon} {s.label}
            </NavLink>
          ))}
        </div>

        {/* Outlet for nested content */}
        <div className="nested-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MedicalServices;
