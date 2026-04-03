import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <div className="brand-logo">✨</div>
        <span className="brand-name">SocialSphere</span>
      </NavLink>

      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">🏠</span> Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/friends" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">👥</span> Friends
          </NavLink>
        </li>
        <li>
          <NavLink to="/posts" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">📝</span> Posts
          </NavLink>
        </li>
        <li>
          <NavLink to="/chat" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">💬</span> Chat
          </NavLink>
        </li>
        <li>
          <NavLink to="/signup" className={({ isActive }) => `nav-cta ${isActive ? 'active' : ''}`}>
            Sign Up / Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
