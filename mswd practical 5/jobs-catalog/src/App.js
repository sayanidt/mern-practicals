import React, { useState, useMemo } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavBar from './components/NavBar';
import JobCard from './components/JobCard';
import FilterSort from './components/FilterSort';
import jobs from './data/jobs';

const DEFAULT_FILTERS = {
  sort: 'newest',
  types: [],
  categories: [],
  locations: [],
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q) ||
          j.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Type filter
    if (filters.types.length > 0) {
      result = result.filter((j) => filters.types.includes(j.type));
    }

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter((j) => filters.categories.includes(j.category));
    }

    // Location filter
    if (filters.locations.length > 0) {
      result = result.filter((j) => filters.locations.includes(j.location));
    }

    // Sort
    switch (filters.sort) {
      case 'newest':
        result.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.posted) - new Date(b.posted));
        break;
      case 'salary-high':
        result.sort((a, b) => b.salary - a.salary);
        break;
      case 'salary-low':
        result.sort((a, b) => a.salary - b.salary);
        break;
      default:
        break;
    }

    return result;
  }, [searchTerm, filters]);

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchTerm('');
  };

  return (
    <div className="app-wrapper">
      <NavBar onSearch={setSearchTerm} />

      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <div className="hero-content text-center">
            <p className="hero-eyebrow">🚀 Over 12,000+ Jobs Available</p>
            <h1 className="hero-title">
              Find Your <span className="hero-highlight">Dream Job</span> Today
            </h1>
            <p className="hero-subtitle">
              Explore top companies, filter by your preferences, and land the perfect role.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <strong>500+</strong>
                <span>Companies</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <strong>12K+</strong>
                <span>Open Roles</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <strong>98%</strong>
                <span>Satisfaction</span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Content */}
      <Container fluid className="main-container px-4 px-lg-5">
        <Row className="g-4">
          {/* Sidebar */}
          <Col lg={3} xl={2} className="d-none d-lg-block">
            <FilterSort
              filters={filters}
              onFilterChange={setFilters}
              onReset={handleReset}
              totalCount={jobs.length}
              filteredCount={filteredJobs.length}
            />
          </Col>

          {/* Job Grid */}
          <Col lg={9} xl={10}>
            {/* Mobile Filter Bar */}
            <div className="d-lg-none mb-3">
              <FilterSort
                filters={filters}
                onFilterChange={setFilters}
                onReset={handleReset}
                totalCount={jobs.length}
                filteredCount={filteredJobs.length}
              />
            </div>

            {/* Section heading */}
            <div className="section-header mb-4">
              <h2 className="section-title">Latest Job Openings</h2>
              <p className="section-sub">
                {filteredJobs.length > 0
                  ? `${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''} found`
                  : 'No jobs match your filters'}
              </p>
            </div>

            {filteredJobs.length > 0 ? (
              <Row className="g-4">
                {filteredJobs.map((job) => (
                  <Col key={job.id} sm={6} xl={4}>
                    <JobCard job={job} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h4>No Jobs Found</h4>
                <p>Try adjusting your filters or search term.</p>
                <button className="reset-all-btn" onClick={handleReset}>
                  Reset All Filters
                </button>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <footer className="app-footer mt-5">
        <Container>
          <div className="footer-content">
            <span className="footer-brand">JobSphere</span>
            <span className="footer-copy">© 2026 JobSphere. All rights reserved.</span>
          </div>
        </Container>
      </footer>
    </div>
  );
}

export default App;
