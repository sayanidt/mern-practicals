import React, { useState } from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { FiMapPin, FiClock, FiDollarSign, FiBookmark, FiExternalLink } from 'react-icons/fi';

function JobCard({ job }) {
  const [saved, setSaved] = useState(false);

  const typeColors = {
    'Full-time': 'success',
    'Part-time': 'warning',
    'Remote': 'info',
    'Contract': 'secondary',
  };

  const daysAgo = (dateStr) => {
    const posted = new Date(dateStr);
    const today = new Date();
    const diff = Math.floor((today - posted) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return '1 day ago';
    return `${diff} days ago`;
  };

  return (
    <Card className={`job-card h-100 ${job.featured ? 'job-card-featured' : ''}`}>
      {job.featured && (
        <div className="featured-ribbon">⭐ Featured</div>
      )}

      <Card.Body className="d-flex flex-column p-4">
        {/* Header */}
        <div className="d-flex align-items-start justify-content-between mb-3">
          <div className="job-logo">{job.logo}</div>
          <Button
            variant="link"
            className={`save-btn p-0 ${saved ? 'saved' : ''}`}
            onClick={() => setSaved(!saved)}
            title={saved ? 'Unsave' : 'Save job'}
          >
            <FiBookmark size={20} fill={saved ? '#6c63ff' : 'none'} />
          </Button>
        </div>

        {/* Title & Company */}
        <Card.Title className="job-title mb-1">{job.title}</Card.Title>
        <p className="company-name mb-2">{job.company}</p>

        {/* Badges */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Badge className={`type-badge type-${job.type.replace('-', '').toLowerCase()}`}>
            {job.type}
          </Badge>
          <Badge className="category-badge">{job.category}</Badge>
        </div>

        {/* Meta info */}
        <div className="job-meta mb-3">
          <span className="meta-item">
            <FiMapPin size={13} className="meta-icon" /> {job.location}
          </span>
          <span className="meta-item">
            <FiDollarSign size={13} className="meta-icon" /> {job.salaryDisplay}
          </span>
          <span className="meta-item">
            <FiClock size={13} className="meta-icon" /> {daysAgo(job.posted)}
          </span>
        </div>

        {/* Description */}
        <p className="job-description mb-3">{job.description}</p>

        {/* Tags */}
        <div className="d-flex flex-wrap gap-1 mb-4">
          {job.tags.map((tag, i) => (
            <span key={i} className="skill-tag">{tag}</span>
          ))}
        </div>

        {/* Footer Button */}
        <div className="mt-auto">
          <Button className="apply-btn w-100">
            Apply Now <FiExternalLink size={14} className="ms-1" />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default JobCard;
