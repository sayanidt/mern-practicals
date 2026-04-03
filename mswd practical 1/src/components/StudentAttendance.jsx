import { useState } from "react";
import "./StudentAttendance.css";

const initialStudents = [
  { id: "CS001", name: "Aarav Sharma", branch: "CSE", absent: false },
  { id: "CS002", name: "Diya Patel", branch: "CSE", absent: true },
  { id: "EC003", name: "Rohan Mehta", branch: "ECE", absent: false },
  { id: "ME004", name: "Sneha Gupta", branch: "MECH", absent: true },
  { id: "IT005", name: "Arjun Nair", branch: "IT", absent: false },
];

function StudentRow({ student, onToggle }) {
  return (
    <li className={`student-row ${student.absent ? "absent" : "present"}`}>
      <label className="student-label">
        <input
          type="checkbox"
          className="attendance-checkbox"
          checked={student.absent}
          onChange={() => onToggle(student.id)}
        />
        <div className="student-avatar">{student.name.charAt(0)}</div>
        <div className="student-data">
          <span className="student-name">{student.name}</span>
          <span className="student-meta">
            ID: {student.id} &nbsp;|&nbsp; Branch: {student.branch}
          </span>
        </div>
        <span className={`status-badge ${student.absent ? "badge-absent" : "badge-present"}`}>
          {student.absent ? "Absent" : "Present"}
        </span>
      </label>
    </li>
  );
}

export default function StudentAttendance() {
  const [students, setStudents] = useState(initialStudents);

  const toggleAttendance = (id) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, absent: !s.absent } : s))
    );
  };

  const presentCount = students.filter((s) => !s.absent).length;
  const absentCount = students.filter((s) => s.absent).length;

  return (
    <div className="sa-container">
      <div className="sa-header">
        <div>
          <h1 className="sa-title">📋 Student Attendance</h1>
          <p className="sa-subtitle">Toggle a checkbox to mark/unmark absence</p>
        </div>
        <div className="attendance-stats">
          <div className="stat present-stat">
            <span className="stat-number">{presentCount}</span>
            <span className="stat-label">Present</span>
          </div>
          <div className="stat absent-stat">
            <span className="stat-number">{absentCount}</span>
            <span className="stat-label">Absent</span>
          </div>
        </div>
      </div>

      <div className="legend">
        <span className="legend-item">
          <input type="checkbox" readOnly checked className="legend-cb" />
          <span>= Absent</span>
        </span>
        <span className="legend-item">
          <input type="checkbox" readOnly className="legend-cb" />
          <span>= Present</span>
        </span>
      </div>

      <ul className="student-list">
        {students.map((student) => (
          <StudentRow key={student.id} student={student} onToggle={toggleAttendance} />
        ))}
      </ul>
    </div>
  );
}
