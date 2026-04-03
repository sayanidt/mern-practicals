import { useState } from "react";
import PassengerList from "./components/PassengerList";
import StudentAttendance from "./components/StudentAttendance";
import "./App.css";

const tabs = [
  { id: "passenger", label: "✈️ Exercise 1 — Passenger List" },
  { id: "attendance", label: "📋 Exercise 2 — Student Attendance" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("passenger");

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-icon">🎓</span>
            <div>
              <h1 className="brand-title">MERN Stack Lab</h1>
              <p className="brand-sub">Practical 1 &mdash; React Props &amp; State</p>
            </div>
          </div>
          <nav className="tab-nav">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? "tab-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="app-main">
        {activeTab === "passenger" ? <PassengerList /> : <StudentAttendance />}
      </main>
    </div>
  );
}
