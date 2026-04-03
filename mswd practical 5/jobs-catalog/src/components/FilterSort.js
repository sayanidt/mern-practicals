import React from 'react';
import { Card, Form, Button, Badge } from 'react-bootstrap';
import { FiFilter, FiRefreshCw } from 'react-icons/fi';

const JOB_TYPES = ['Full-time', 'Part-time', 'Remote', 'Contract'];
const CATEGORIES = ['Technology', 'Design', 'Marketing', 'Finance', 'Human Resources'];
const LOCATIONS = ['Bangalore, India', 'Mumbai, India', 'Delhi, India', 'Hyderabad, India', 'Pune, India', 'Chennai, India', 'Remote'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'salary-high', label: 'Salary: High to Low' },
  { value: 'salary-low', label: 'Salary: Low to High' },
];

function FilterSort({ filters, onFilterChange, onReset, totalCount, filteredCount }) {
  const activeFilterCount =
    filters.types.length + filters.categories.length + filters.locations.length;

  const handleCheckbox = (group, value) => {
    const current = filters[group];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFilterChange({ ...filters, [group]: updated });
  };

  return (
    <Card className="filter-card sticky-sidebar">
      <Card.Body className="p-4">
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h5 className="filter-heading mb-0">
            <FiFilter size={18} className="me-2" />
            Filters
            {activeFilterCount > 0 && (
              <Badge className="filter-count-badge ms-2">{activeFilterCount}</Badge>
            )}
          </h5>
          {activeFilterCount > 0 && (
            <Button variant="link" className="reset-btn p-0" onClick={onReset}>
              <FiRefreshCw size={14} className="me-1" /> Reset
            </Button>
          )}
        </div>

        {/* Results Count */}
        <div className="results-count mb-4">
          Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong> jobs
        </div>

        {/* Sort */}
        <div className="filter-section">
          <p className="filter-label">Sort By</p>
          <Form.Select
            value={filters.sort}
            onChange={(e) => onFilterChange({ ...filters, sort: e.target.value })}
            className="custom-select"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </Form.Select>
        </div>

        {/* Job Type */}
        <div className="filter-section">
          <p className="filter-label">Job Type</p>
          {JOB_TYPES.map((type) => (
            <Form.Check
              key={type}
              type="checkbox"
              id={`type-${type}`}
              label={type}
              checked={filters.types.includes(type)}
              onChange={() => handleCheckbox('types', type)}
              className="custom-check mb-2"
            />
          ))}
        </div>

        {/* Category */}
        <div className="filter-section">
          <p className="filter-label">Category</p>
          {CATEGORIES.map((cat) => (
            <Form.Check
              key={cat}
              type="checkbox"
              id={`cat-${cat}`}
              label={cat}
              checked={filters.categories.includes(cat)}
              onChange={() => handleCheckbox('categories', cat)}
              className="custom-check mb-2"
            />
          ))}
        </div>

        {/* Location */}
        <div className="filter-section">
          <p className="filter-label">Location</p>
          {LOCATIONS.map((loc) => (
            <Form.Check
              key={loc}
              type="checkbox"
              id={`loc-${loc}`}
              label={loc}
              checked={filters.locations.includes(loc)}
              onChange={() => handleCheckbox('locations', loc)}
              className="custom-check mb-2"
            />
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}

export default FilterSort;
