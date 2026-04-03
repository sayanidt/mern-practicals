// Exercise 1 (Sheet 2): Functional component with props & default prop values
// Demonstrates passing data via props and using default prop values.

function StudentCard({ name = "Unknown Student", branch = "Not Assigned", semester = 1, cgpa = "N/A" }) {
  const gradeColor =
    parseFloat(cgpa) >= 8.5
      ? "#4ade80"
      : parseFloat(cgpa) >= 6.5
      ? "#facc15"
      : "#f87171";

  return (
    <div className="student-card">
      <div className="student-card-avatar">
        {name.charAt(0).toUpperCase()}
      </div>
      <div className="student-card-body">
        <h3 className="student-card-name">{name}</h3>
        <p className="student-card-branch">{branch}</p>
        <div className="student-card-meta">
          <span className="meta-chip">Sem {semester}</span>
          <span className="meta-chip cgpa-chip" style={{ color: gradeColor, borderColor: gradeColor }}>
            CGPA: {cgpa}
          </span>
        </div>
      </div>
    </div>
  );
}

// Parent component that renders a list of StudentCard components
function PropsDemo() {
  const students = [
    { id: 1, name: "Sayan Dutta", branch: "Computer Science", semester: 6, cgpa: "9.1" },
    { id: 2, name: "Ananya Roy", branch: "Electronics", semester: 4, cgpa: "7.8" },
    { id: 3, name: "Rahul Sen", branch: "Mechanical", semester: 2, cgpa: "6.2" },
  ];

  return (
    <div className="card">
      <h2 className="card-title">🪪 Student Cards — Props Demo</h2>
      <p className="card-subtitle">
        Exercise 1 (Sheet 2) — Functional components with props &amp; default values
      </p>

      <div className="default-props-note">
        <strong>Default Props Showcase:</strong> The card below uses no props — all values fall back to defaults.
      </div>
      {/* Renders with ALL default prop values */}
      <StudentCard />

      <div className="divider" />

      <div className="student-cards-grid">
        {students.map((s) => (
          <StudentCard
            key={s.id}
            name={s.name}
            branch={s.branch}
            semester={s.semester}
            cgpa={s.cgpa}
          />
        ))}
      </div>
    </div>
  );
}

export default PropsDemo;
