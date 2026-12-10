import React from 'react';

export default function JobCard({
  job,
  isSaved,
  hasApplied,
  onToggleSave,
  onViewDetails,
  onQuickApply
}) {
  // Format salary
  const formatSalary = (min, max, period) => {
    if (!min && !max) return 'Competitive';
    if (period === 'hr') return `$${min} - $${max}/hr`;
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k/yr`;
  };

  // Extract initials for company logo
  const getInitials = (name) => {
    if (!name) return 'C';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className="card glass-card job-card-hover h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative">
      
      {/* Featured / Urgent Badges */}
      {(job.isFeatured || job.isUrgent) && (
        <div className="position-absolute top-0 end-0 m-3 d-flex gap-1 z-1">
          {job.isFeatured && (
            <span className="badge bg-warning text-dark fw-bold rounded-pill px-2.5 py-1 fs-8 shadow-sm">
              <i className="bi bi-star-fill me-1"></i> Featured
            </span>
          )}
          {job.isUrgent && (
            <span className="badge bg-danger text-white fw-bold rounded-pill px-2.5 py-1 fs-8 shadow-sm">
              <i className="bi bi-lightning-fill me-1"></i> Urgent
            </span>
          )}
        </div>
      )}

      <div className="card-body p-4 d-flex flex-column justify-content-between">
        
        {/* Top Header: Company Avatar & Bookmark */}
        <div>
          <div className="d-flex align-items-start justify-content-between mb-3">
            <div className="d-flex align-items-center gap-3">
              <div
                className="company-avatar flex-shrink-0"
                style={{ background: job.companyLogoBg || 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
              >
                {getInitials(job.company)}
              </div>
              <div>
                <h6 className="text-secondary fw-semibold mb-0 fs-7">{job.company}</h6>
                <div className="d-flex align-items-center gap-1 text-muted fs-8">
                  <i className="bi bi-geo-alt-fill text-danger fs-8"></i>
                  <span>{job.location}</span>
                </div>
              </div>
            </div>

            {/* Bookmark Toggle Button */}
            <button
              className={`btn btn-sm rounded-circle p-2 border-0 d-flex align-items-center justify-content-center ${isSaved ? 'btn-danger text-white' : 'btn-light text-secondary'}`}
              style={{ width: '36px', height: '36px' }}
              onClick={(e) => { e.stopPropagation(); onToggleSave(job.id); }}
              title={isSaved ? 'Remove from Saved' : 'Save Job'}
            >
              <i className={`bi ${isSaved ? 'bi-bookmark-fill' : 'bi-bookmark'}`}></i>
            </button>
          </div>

          {/* Job Title */}
          <h5 
            className="card-title fw-bold text-dark mb-2 me-4 role-title-hover" 
            style={{ cursor: 'pointer', lineHeight: '1.3' }}
            onClick={() => onViewDetails(job)}
          >
            {job.title}
          </h5>

          {/* Category & Tags */}
          <div className="d-flex flex-wrap align-items-center gap-2 my-3">
            <span className="badge badge-soft-primary px-3 py-1.5 rounded-pill fs-8 fw-semibold">
              <i className="bi bi-briefcase me-1"></i> {job.type}
            </span>
            <span className="badge badge-soft-info px-3 py-1.5 rounded-pill fs-8 fw-semibold">
              <i className="bi bi-bar-chart me-1"></i> {job.experience}
            </span>
            <span className="badge badge-soft-warning px-3 py-1.5 rounded-pill fs-8 fw-semibold">
              <i className="bi bi-tag me-1"></i> {job.category}
            </span>
          </div>

          {/* Job Description Preview */}
          <p className="card-text text-secondary fs-7 mb-3 line-clamp-2" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {job.description}
          </p>
        </div>

        {/* Footer: Salary & Action Buttons */}
        <div className="pt-3 border-top d-flex align-items-center justify-content-between mt-2">
          <div>
            <span className="d-block text-muted fs-8 fw-medium">Est. Compensation</span>
            <span className="fw-bold text-dark fs-6">
              {formatSalary(job.salaryMin, job.salaryMax, job.salaryPeriod)}
            </span>
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-primary btn-sm rounded-3 px-3 fw-semibold"
              onClick={() => onViewDetails(job)}
            >
              Details
            </button>
            
            {hasApplied ? (
              <span className="btn btn-success btn-sm rounded-3 px-3 fw-semibold disabled">
                <i className="bi bi-check-lg me-1"></i> Applied
              </span>
            ) : (
              <button
                className="btn btn-primary btn-sm rounded-3 px-3 fw-semibold"
                onClick={() => onQuickApply(job)}
              >
                Apply
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
