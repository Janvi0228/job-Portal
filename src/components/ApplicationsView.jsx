import React, { useState } from 'react';

export default function ApplicationsView({ applications, onWithdrawApplication, onNavigateJobs }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedApp, setSelectedApp] = useState(null);

  // Compute metrics
  const total = applications.length;
  const appliedCount = applications.filter(a => a.status === 'Applied').length;
  const reviewCount = applications.filter(a => a.status === 'Under Review').length;
  const interviewCount = applications.filter(a => a.status === 'Interview Scheduled').length;
  const offerCount = applications.filter(a => a.status === 'Offer Extended').length;

  // Filtered applications
  const filteredApps = statusFilter === 'All'
    ? applications
    : applications.filter(a => a.status === statusFilter);

  // Status badge styling helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Applied':
        return <span className="badge badge-soft-primary px-3 py-1.5 rounded-pill"><i className="bi bi-send me-1"></i> Applied</span>;
      case 'Under Review':
        return <span className="badge badge-soft-info px-3 py-1.5 rounded-pill"><i className="bi bi-eye me-1"></i> Under Review</span>;
      case 'Interview Scheduled':
        return <span className="badge badge-soft-warning px-3 py-1.5 rounded-pill"><i className="bi bi-calendar-event me-1"></i> Interview</span>;
      case 'Offer Extended':
        return <span className="badge badge-soft-success px-3 py-1.5 rounded-pill"><i className="bi bi-trophy me-1"></i> Offer</span>;
      case 'Rejected':
        return <span className="badge badge-soft-danger px-3 py-1.5 rounded-pill"><i className="bi bi-x-circle me-1"></i> Closed</span>;
      default:
        return <span className="badge bg-secondary px-3 py-1.5 rounded-pill">{status}</span>;
    }
  };

  return (
    <div className="container py-4 fade-in">
      
      {/* Top Banner */}
      <div className="card glass-card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-4 bg-dark text-white position-relative overflow-hidden">
        <div className="row align-items-center">
          <div className="col-12 col-md-8">
            <span className="badge bg-primary text-white rounded-pill px-3 py-1 fw-bold fs-8 mb-2">
              Application Tracker
            </span>
            <h2 className="fw-bold mb-2 text-white">Track Your Job Applications</h2>
            <p className="text-white-50 mb-0 fs-7">
              Monitor response statuses, upcoming interviews, and manage your active applications in real time.
            </p>
          </div>
          <div className="col-12 col-md-4 text-md-end mt-3 mt-md-0">
            <button className="btn btn-primary rounded-pill px-4 fw-bold shadow" onClick={onNavigateJobs}>
              <i className="bi bi-search me-1"></i> Explore More Jobs
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="card glass-card border-0 shadow-sm rounded-4 p-3 text-center">
            <span className="d-block text-muted fs-8">Total Applications</span>
            <span className="fw-bold text-dark fs-3 mb-0">{total}</span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="card glass-card border-0 shadow-sm rounded-4 p-3 text-center">
            <span className="d-block text-muted fs-8">In Review</span>
            <span className="fw-bold text-info fs-3 mb-0">{reviewCount}</span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="card glass-card border-0 shadow-sm rounded-4 p-3 text-center">
            <span className="d-block text-muted fs-8">Interviews</span>
            <span className="fw-bold text-warning fs-3 mb-0">{interviewCount}</span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="card glass-card border-0 shadow-sm rounded-4 p-3 text-center">
            <span className="d-block text-muted fs-8">Job Offers</span>
            <span className="fw-bold text-success fs-3 mb-0">{offerCount}</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
        <span className="fw-semibold text-dark fs-7 me-2">Status:</span>
        {['All', 'Applied', 'Under Review', 'Interview Scheduled', 'Offer Extended'].map((status) => (
          <button
            key={status}
            className={`btn btn-sm rounded-pill px-3 fw-semibold ${statusFilter === status ? 'btn-primary' : 'btn-light text-secondary border'}`}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Applications List */}
      {filteredApps.length === 0 ? (
        <div className="card glass-card border-0 shadow-sm rounded-4 p-5 text-center my-4">
          <div className="text-muted mb-3">
            <i className="bi bi-inbox fs-1 text-primary opacity-50"></i>
          </div>
          <h5 className="fw-bold text-dark mb-1">No Applications Found</h5>
          <p className="text-secondary fs-7 mb-4">
            {applications.length === 0 
              ? "You haven't submitted any job applications yet. Start exploring available listings!" 
              : "No applications match the selected status filter."}
          </p>
          <div>
            <button className="btn btn-primary rounded-pill px-4 fw-bold" onClick={onNavigateJobs}>
              Find Jobs Now
            </button>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {filteredApps.map((app) => (
            <div key={app.jobId} className="col-12">
              <div className="card glass-card border-0 shadow-sm rounded-4 p-4 job-card-hover">
                <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                  
                  {/* Left info */}
                  <div className="d-flex align-items-start gap-3">
                    <div 
                      className="company-avatar flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
                    >
                      {app.company ? app.company.charAt(0).toUpperCase() : 'C'}
                    </div>
                    <div>
                      <h5 className="fw-bold text-dark mb-1">{app.jobTitle}</h5>
                      <div className="d-flex flex-wrap align-items-center gap-3 text-muted fs-8">
                        <span><i className="bi bi-building me-1"></i> {app.company}</span>
                        <span><i className="bi bi-calendar-check me-1"></i> Submitted {app.appliedDate}</span>
                        <span><i className="bi bi-file-earmark-pdf me-1 text-danger"></i> {app.resumeName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Status & Actions */}
                  <div className="d-flex align-items-center justify-content-between justify-content-md-end gap-3 border-top border-top-md-0 pt-3 pt-md-0">
                    <div>
                      {getStatusBadge(app.status)}
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-outline-secondary btn-sm rounded-3 px-3"
                        onClick={() => setSelectedApp(app)}
                      >
                        Details
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm rounded-3 px-3"
                        onClick={() => onWithdrawApplication(app.jobId)}
                        title="Withdraw Application"
                      >
                        Withdraw
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Application Detail Modal */}
      {selectedApp && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header bg-dark text-white p-4">
                <h5 className="modal-title fw-bold text-white">Application Record</h5>
                <button type="button" className="btn-close btn-close-white shadow-none" onClick={() => setSelectedApp(null)}></button>
              </div>
              <div className="modal-body p-4">
                <h6 className="fw-bold text-dark">{selectedApp.jobTitle}</h6>
                <p className="text-muted fs-7 mb-3">{selectedApp.company}</p>

                <div className="p-3 bg-light rounded-3 mb-3">
                  <div className="row g-2 fs-7 text-secondary">
                    <div className="col-6"><strong>Applicant:</strong> {selectedApp.applicantName}</div>
                    <div className="col-6"><strong>Date:</strong> {selectedApp.appliedDate}</div>
                    <div className="col-6"><strong>Email:</strong> {selectedApp.applicantEmail}</div>
                    <div className="col-6"><strong>Status:</strong> {selectedApp.status}</div>
                  </div>
                </div>

                <h6 className="fw-semibold text-dark fs-7">Submitted Cover Pitch:</h6>
                <p className="p-3 bg-light rounded-3 fs-7 text-secondary mb-0">
                  {selectedApp.coverNote || "No cover note attached."}
                </p>
              </div>
              <div className="modal-footer bg-light p-3">
                <button className="btn btn-secondary btn-sm rounded-pill px-4" onClick={() => setSelectedApp(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
