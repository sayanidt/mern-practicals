import React from 'react';
import ProfileData from './components/ProfileData';
import AddStudent from './components/AddStudent';

function App() {
  return (
    <div className="app-wrapper">
      <header className="app-header glass-effect">
        <h1>MSWD Practical 6</h1>
        <p>React Components & Axios Integration</p>
      </header>
      
      <main className="main-content">
        <AddStudent />
        <ProfileData />
      </main>
      
      <footer className="app-footer">
        <p>&copy; 2026 Student Portal System</p>
      </footer>
    </div>
  );
}

export default App;
