import { useState, useEffect } from 'react';
import axios from 'axios';
import { User, BookOpen, UserCircle, Database } from 'lucide-react';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterGrade, setFilterGrade] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [order, setOrder] = useState('asc');

  const fetchStudents = async () => {
    setLoading(true);
    try {
      let url = `http://localhost:5000/api/students?sortBy=${sortBy}&order=${order}`;
      if (filterGrade) {
        url += `&grade=${filterGrade}`;
      }
      const response = await axios.get(url);
      setStudents(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch connections. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [filterGrade, sortBy, order]);

  const handleSeedData = async () => {
    try {
      await axios.post('http://localhost:5000/api/seed');
      fetchStudents();
    } catch (err) {
      alert('Failed to seed data. Make sure backend is running.');
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Student Database</h1>
        <p>MSWD Practical 9 - Atlas Connectivity & Operations</p>
      </header>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="filter">Filter Grade:</label>
          <select id="filter" value={filterGrade} onChange={(e) => setFilterGrade(e.target.value)}>
            <option value="">All Grades</option>
            <option value="A">Grade A</option>
            <option value="B">Grade B</option>
            <option value="C">Grade C</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="sort">Sort By:</label>
          <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="age">Age</option>
            <option value="createdAt">Date Added</option>
          </select>

          <button onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')} title="Toggle Order">
            {order === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </button>
        </div>

        <button className="btn-primary seed-btn" onClick={handleSeedData}>
          <Database size={18} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }}/>
          Seed Sample Data
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading student data...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <div className="students-grid">
          {students.length === 0 ? (
            <div className="empty-state">
              <h3>No students found.</h3>
              <p>Try seeding data or adjusting your filters.</p>
            </div>
          ) : (
            students.map((student, index) => (
              <div 
                className="student-card" 
                key={student._id || index}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="student-header">
                  <div className="student-name">{student.name}</div>
                  <div className="student-grade">Grade {student.grade}</div>
                </div>
                <div className="student-info">
                  <p><User size={16} /> Age: {student.age}</p>
                  <p><BookOpen size={16} /> {student.details}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
