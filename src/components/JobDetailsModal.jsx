import React from 'react';

export default function JobDetailsModal({
  job,
  onClose,
  hasApplied,
  isSaved,
  onToggleSave,
  onApply
}) {
  if (!job) return null;

  const formatSalary = (min, max, period) => {
    if (!min && !max) return 'Competitive Compensation';
    if (period === 'hr') return `$${min} - $${max} / hr`;
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k / year`;
  };

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(5px)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          
          {/* Header Banner */}
          <div 
            className="modal-header border-0 text-white p-4 d-block position-relative"
            style={{ background: job.companyLogoBg || 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 100%)' }}
          >
            <button
              type="button"
              className="btn-close btn-close-white position-absolute top-0 end-0 m-3 shadow-none"
              onClick={onClose}
              aria-label="Close"
            ></button>

            <div className="d-flex align-items-start gap-3 me-4">
              <div 
                className="company-avatar flex-shrink-0 shadow"
                style={{ width: '56px', height: '56px', fontSize: '1.4rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
              >
                {job.company ? job.company.charAt(0).toUpperCase() : 'C'}
              </div>
              <div>
                <span className="badge bg-white text-dark rounded-pill fw-semibold px-3 py-1 mb-2 fs-8">
                  {job.category}
                </span>
                <h3 className="modal-title fw-bold text-white mb-1">{job.title}</h3>
                <div className="d-flex flex-wrap align-items-center gap-3 text-white-50 fs-7">
                  <span><i className="bi bi-building me-1 text-white"></i> {job.company}</span>
                  <span><i className="bi bi-geo-alt me-1 text-white"></i> {job.location}</span>
                  <span><i className="bi bi-calendar3 me-1 text-white"></i> Posted {job.postedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="modal-body p-4 bg-white">
            
            {/* Quick Stats Grid */}
            <div className="row g-3 p-3 bg-light rounded-3 mb-4 text-center">
              <div className="col-4 border-end">
                <span className="d-block text-muted fs-8">Job Type</span>
                <span className="fw-bold text-dark fs-7"><i className="bi bi-clock me-1 text-primary"></i> {job.type}</span>
              </div>
              <div className="col-4 border-end">
                <span className="d-block text-muted fs-8">Experience</span>
                <span className="fw-bold text-dark fs-7"><i className="bi bi-bar-chart me-1 text-info"></i> {job.experience}</span>
              </div>
              <div className="col-4">
                <span className="d-block text-muted fs-8">Salary Range</span>
                <span className="fw-bold text-success fs-7"><i className="bi bi-currency-dollar me-1"></i> {formatSalary(job.salaryMin, job.salaryMax, job.salaryPeriod)}</span>
              </div>
            </div>

            {/* Role Overview */}
            <div className="mb-4">
              <h6 className="fw-bold text-dark mb-2">Role Overview</h6>
              <p className="text-secondary fs-7 lh-lg mb-0">{job.description}</p>
            </div>

            {/* Key Responsibilities */}
            {job.responsibilities && job.responsibilities.length > 0 && (
              <div className="mb-4">
                <h6 className="fw-bold text-dark mb-2"><i className="bi bi-check2-square text-primary me-2"></i> Key Responsibilities</h6>
                <ul className="list-group list-group-flush fs-7 text-secondary">
                  {job.responsibilities.map((resp, idx) => (
                    <li key={idx} className="list-group-item bg-transparent px-0 py-1.5 border-0 d-flex align-items-start gap-2">
                      <i className="bi bi-arrow-right-short text-primary fs-5 lh-1"></i>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Qualifications & Requirements */}
            {job.requirements && job.requirements.length > 0 && (
              <div className="mb-4">
                <h6 className="fw-bold text-dark mb-2"><i className="bi bi-patch-check text-success me-2"></i> Requirements & Skills</h6>
                <ul className="list-group list-group-flush fs-7 text-secondary">
                  {job.requirements.map((req, idx) => (
                    <li key={idx} className="list-group-item bg-transparent px-0 py-1.5 border-0 d-flex align-items-start gap-2">
                      <i className="bi bi-dot text-dark fs-4 lh-1"></i>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Benefits & Perks */}
            {job.benefits && job.benefits.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-bold text-dark mb-2"><i className="bi bi-gift text-danger me-2"></i> Benefits & Compensation Perks</h6>
                <div className="d-flex flex-wrap gap-2">
                  {job.benefits.map((benefit, idx) => (
                    <span key={idx} className="badge bg-light text-dark border px-3 py-2 rounded-pill fs-8">
                      <i className="bi bi-check-circle-fill text-success me-1"></i> {benefit}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Modal Footer */}
          <div className="modal-footer border-top bg-light p-3 d-flex align-items-center justify-content-between">
            <button
              className={`btn btn-outline-secondary btn-sm rounded-pill px-3 ${isSaved ? 'active text-danger border-danger' : ''}`}
              onClick={() => onToggleSave(job.id)}
            >
              <i className={`bi ${isSaved ? 'bi-bookmark-fill' : 'bi-bookmark'} me-1`}></i>
              {isSaved ? 'Saved' : 'Save Job'}
            </button>

            <div className="d-flex gap-2">
              <button type="button" className="btn btn-secondary btn-sm rounded-pill px-3" onClick={onClose}>
                Close
              </button>
              
              {hasApplied ? (
                <button className="btn btn-success rounded-pill px-4 btn-sm fw-bold disabled">
                  <i className="bi bi-check-lg me-1"></i> Application Submitted
                </button>
              ) : (
                <button 
                  className="btn btn-primary rounded-pill px-4 btn-sm fw-bold shadow-sm"
                  onClick={() => { onClose(); onApply(job); }}
                >
                  Apply For This Position <i className="bi bi-send-fill ms-1"></i>
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
