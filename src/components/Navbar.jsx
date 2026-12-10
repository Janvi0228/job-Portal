import React from 'react';

export default function Navbar({
  activeTab,
  setActiveTab,
  isLoggedIn,
  user,
  savedJobsCount,
  applicationsCount,
  onOpenAuth,
  onLogout,
  onOpenPostJob
}) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-2">
      <div className="container-fluid px-3 px-lg-4">
        {/* Brand Logo */}
        <a 
          className="navbar-brand d-flex align-items-center fw-bold fs-4 text-white" 
          href="#home"
          onClick={(e) => { e.preventDefault(); setActiveTab('jobs'); }}
        >
          <div 
            className="rounded-3 d-flex align-items-center justify-content-center me-2"
            style={{
              width: '38px',
              height: '38px',
              background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              color: '#ffffff',
              boxShadow: '0 4px 10px rgba(99,102,241,0.4)'
            }}
          >
            <i className="bi bi-briefcase-fill fs-5"></i>
          </div>
          <span>Career<span className="text-primary" style={{ color: '#818cf8' }}>Pulse</span></span>
        </a>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links & Controls */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-lg-1">
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 text-start ${activeTab === 'jobs' ? 'active fw-bold text-white border-bottom border-primary border-2' : 'text-secondary'}`}
                onClick={() => setActiveTab('jobs')}
              >
                <i className="bi bi-search me-1"></i> Find Jobs
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 text-start position-relative ${activeTab === 'applications' ? 'active fw-bold text-white border-bottom border-primary border-2' : 'text-secondary'}`}
                onClick={() => setActiveTab('applications')}
              >
                <i className="bi bi-journal-check me-1"></i> My Applications
                {applicationsCount > 0 && (
                  <span className="badge rounded-pill bg-primary ms-2 fs-7" style={{ fontSize: '0.7rem' }}>
                    {applicationsCount}
                  </span>
                )}
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 text-start ${activeTab === 'profile' ? 'active fw-bold text-white border-bottom border-primary border-2' : 'text-secondary'}`}
                onClick={() => setActiveTab('profile')}
              >
                <i className="bi bi-person-circle me-1"></i> Profile & Resume
              </button>
            </li>
          </ul>

          {/* Right Utilities */}
          <div className="d-flex align-items-center gap-2 mt-2 mt-lg-0">
            {/* Post Job Button (For Employers/Recruiters) */}
            <button
              type="button"
              className="btn btn-outline-light rounded-pill btn-sm px-3 d-flex align-items-center gap-1"
              onClick={onOpenPostJob}
            >
              <i className="bi bi-plus-circle-fill text-primary"></i> Post a Job
            </button>

            {/* Saved Jobs Indicator */}
            <button
              type="button"
              className="btn btn-dark text-secondary position-relative border-0 rounded-circle p-2 d-flex align-items-center justify-content-center"
              style={{ width: '40px', height: '40px' }}
              title="Saved Jobs"
              onClick={() => setActiveTab('jobs')}
            >
              <i className="bi bi-bookmark-heart fs-5 text-light"></i>
              {savedJobsCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                  {savedJobsCount}
                </span>
              )}
            </button>

            {/* Auth Button or User Menu */}
            {isLoggedIn ? (
              <div className="dropdown ms-2">
                <button
                  className="btn btn-dark dropdown-toggle d-flex align-items-center gap-2 border-0 bg-transparent text-white p-1"
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                    style={{
                      width: '36px',
                      height: '36px',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      fontSize: '0.9rem'
                    }}
                  >
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="d-none d-md-block text-start lh-1">
                    <span className="d-block fw-semibold text-white fs-7">{user?.name || 'User'}</span>
                    <span className="d-block text-muted fs-8" style={{ fontSize: '0.75rem' }}>{user?.role || 'Candidate'}</span>
                  </div>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2" aria-labelledby="userDropdown">
                  <li className="px-3 py-2 border-bottom">
                    <p className="mb-0 fw-bold text-dark fs-7">{user?.name}</p>
                    <p className="mb-0 text-muted fs-8">{user?.email}</p>
                  </li>
                  <li>
                    <button className="dropdown-menu-item dropdown-item py-2" onClick={() => setActiveTab('profile')}>
                      <i className="bi bi-person me-2 text-primary"></i> Edit Profile
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-menu-item dropdown-item py-2" onClick={() => setActiveTab('applications')}>
                      <i className="bi bi-file-earmark-text me-2 text-info"></i> Track Applications
                    </button>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-menu-item dropdown-item text-danger py-2" onClick={onLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i> Log Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary rounded-pill btn-sm px-4 fw-semibold ms-2"
                onClick={onOpenAuth}
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
