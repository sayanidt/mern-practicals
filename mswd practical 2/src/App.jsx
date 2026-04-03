import { useState } from "react";
import PassengerList from "./components/PassengerList";
import StudentAttendance from "./components/StudentAttendance";
import PropsDemo from "./components/PropsDemo";
import StateDemo from "./components/StateDemo";
import "./App.css";

// Sample seed data
const PASSENGERS = [
  { id: 1, name: "Amit Sharma", mobile: "9800001111", journeySource: "Delhi", journeyDestination: "Mumbai", dateOfJourney: "2026-04-10" },
  { id: 2, name: "Priya Das", mobile: "9800002222", journeySource: "Kolkata", journeyDestination: "Chennai", dateOfJourney: "2026-04-12" },
];

const STUDENTS = [
  { id: "CS101", name: "Sayan Dutta", branch: "Computer Science", isAbsent: false },
  { id: "CS102", name: "Ananya Roy", branch: "Computer Science", isAbsent: true },
  { id: "EC201", name: "Rahul Sen", branch: "Electronics", isAbsent: false },
  { id: "ME301", name: "Neha Gupta", branch: "Mechanical", isAbsent: false },
  { id: "CS103", name: "Souvik Paul", branch: "Computer Science", isAbsent: true },
];

const TABS = [
  { id: "passenger", label: "✈️ Passenger List", sheet: "Sheet 1 · Ex 1" },
  { id: "attendance", label: "🎓 Attendance", sheet: "Sheet 1 · Ex 2" },
  { id: "props", label: "🪪 Props Demo", sheet: "Sheet 2 · Ex 1" },
  { id: "state", label: "⚡ State Demo", sheet: "Sheet 2 · Ex 2" },
];

function App() {
  const [activeTab, setActiveTab] = useState("passenger");

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div>
            <h1 className="app-title">⚛️ React Lab Practicals</h1>
            <p className="app-subtitle">MERN Stack · In-Lab Exercises</p>
          </div>
          <div className="header-badge">4 Exercises</div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="tab-nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-label">{tab.label}</span>
            <span className="tab-sheet">{tab.sheet}</span>
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="main-content">
        {activeTab === "passenger" && <PassengerList initialPassengers={PASSENGERS} />}
        {activeTab === "attendance" && <StudentAttendance initialStudents={STUDENTS} />}
        {activeTab === "props" && <PropsDemo />}
        {activeTab === "state" && <StateDemo />}
      </main>

      <footer className="app-footer">
        React Lab Exercises · Props · State · Dynamic Rendering
      </footer>
    </div>
  );
}

export default App;
