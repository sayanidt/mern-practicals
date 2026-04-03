import { NavLink, Outlet } from 'react-router-dom';

const PatientAdmit = () => {
  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">🛏️ Admissions</div>
        <h1 className="page-title">Patient <span className="gradient-text">Admission</span></h1>
        <p className="page-subtitle">
          Streamlined admission process for both in-patients and out-patients,
          with dedicated care for every individual.
        </p>
      </div>

      <div className="nested-container">
        {/* Sidebar with sub-routes */}
        <div className="nested-sidebar">
          <div className="nested-sidebar-title">Admission Type</div>
          <NavLink
            to="in-patient"
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            🏥 In Patient
          </NavLink>
          <NavLink
            to="out-patient"
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            🚶 Out Patient
          </NavLink>
        </div>

        {/* Nested route content */}
        <div className="nested-content">
          <Outlet context={{ from: 'patient-admit' }} />
          {/* Default message when no child selected */}
        </div>
      </div>
    </div>
  );
};

export default PatientAdmit;
