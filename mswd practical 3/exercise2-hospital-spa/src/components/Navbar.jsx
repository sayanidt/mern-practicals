import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <div className="brand-icon">🏥</div>
        <div className="brand-text">
          <span className="brand-name">MediCare Hospital</span>
          <span className="brand-tagline">Excellence in Healthcare</span>
        </div>
      </NavLink>

      <ul className="nav-links">
        <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>🏠 Home</NavLink></li>
        <li>
          <NavLink to="/patient-admit" className={({ isActive }) => isActive ? 'active' : ''}>
            🛏️ Patient Admit
          </NavLink>
        </li>
        <li><NavLink to="/doctors" className={({ isActive }) => isActive ? 'active' : ''}>👨‍⚕️ Doctors</NavLink></li>
        <li>
          <NavLink to="/medical-services" className={({ isActive }) => isActive ? 'active' : ''}>
            🩺 Medical Services
          </NavLink>
        </li>
        <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>📞 Contact Us</NavLink></li>
        <li><a href="tel:emergency" className="emergency-btn">🚨 Emergency</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
