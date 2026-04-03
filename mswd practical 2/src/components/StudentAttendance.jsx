import { useState } from "react";

// Exercise 2 (Sheet 1): StudentAttendance component
// Receives an array of students as props.
// Each student has: id, name, branch, isAbsent (boolean)
// Renders students as a list with checkboxes to mark/unmark absent status.

function StudentAttendance({ initialStudents = [] }) {
  const [students, setStudents] = useState(initialStudents);

  const toggleAbsent = (id) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isAbsent: !s.isAbsent } : s))
    );
  };

  const presentCount = students.filter((s) => !s.isAbsent).length;
  const absentCount = students.filter((s) => s.isAbsent).length;

  return (
    <div className="card">
      <h2 className="card-title">🎓 Student Attendance</h2>
      <p className="card-subtitle">Exercise 2 — State Management &amp; Checkbox Toggle</p>

      <div className="attendance-stats">
        <span className="stat present">✅ Present: {presentCount}</span>
        <span className="stat absent">❌ Absent: {absentCount}</span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">No students to display.</div>
      ) : (
        <ul className="student-list">
          {students.map((student) => (
            <li
              key={student.id}
              className={`student-item ${student.isAbsent ? "is-absent" : "is-present"}`}
            >
              <label className="student-label" htmlFor={`student-${student.id}`}>
                <input
                  id={`student-${student.id}`}
                  type="checkbox"
                  checked={student.isAbsent}
                  onChange={() => toggleAbsent(student.id)}
                  className="student-checkbox"
                />
                <div className="student-info">
                  <span className="student-name">{student.name}</span>
                  <span className="student-meta">
                    ID: {student.id} &bull; Branch: {student.branch}
                  </span>
                </div>
                <span className={`status-badge ${student.isAbsent ? "badge-absent" : "badge-present"}`}>
                  {student.isAbsent ? "Absent" : "Present"}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentAttendance;
