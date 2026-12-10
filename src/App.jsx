import React, { useState, useMemo } from 'react';
import { INITIAL_JOBS } from './data/initialJobs';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import JobCard from './components/JobCard';
import JobDetailsModal from './components/JobDetailsModal';
import ApplyModal from './components/ApplyModal';
import FilterSidebar from './components/FilterSidebar';
import ProfileView from './components/ProfileView';
import ApplicationsView from './components/ApplicationsView';
import PostJobModal from './components/PostJobModal';
import ToastNotification from './components/ToastNotification';

export default function App() {
  // Master State
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [savedJobIds, setSavedJobIds] = useState(['job-1', 'job-5']);
  const [applications, setApplications] = useState([
    {
      jobId: 'job-1',
      jobTitle: 'Senior Full Stack Engineer (React & Node.js)',
      company: 'TechFlow Systems',
      applicantName: 'Alex Morgan',
      applicantEmail: 'alex.morgan@example.com',
      applicantPhone: '555-019-2831',
      coverNote: 'Excited about building scalable cloud microservices with React & Node.',
      resumeName: 'Alex_Morgan_Resume_2026.pdf',
      appliedDate: '2026-08-30',
      status: 'Under Review'
    }
  ]);

  // Auth & User Session State
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [user, setUser] = useState({
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    phone: '555-019-2831',
    role: 'Candidate',
    title: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    bio: 'Passionate software developer with 4+ years of experience building modern React web applications, intuitive user interfaces, and responsive Bootstrap design systems.',
    resumeName: 'Alex_Morgan_Resume_2026.pdf'
  });

  // UI Navigation & Views
  const [activeTab, setActiveTab] = useState('jobs'); // 'jobs', 'applications', 'profile'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [onlySaved, setOnlySaved] = useState(false);

  // Modals & Triggers
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [selectedJobDetail, setSelectedJobDetail] = useState(null);
  const [selectedJobApply, setSelectedJobApply] = useState(null);

  // Toast Alerts
  const [toast, setToast] = useState({ show: false, message: '', type: 'success', icon: '' });

  const triggerToast = (message, type = 'success', icon = 'bi-check-circle-fill') => {
    setToast({ show: true, message, type, icon });
    setTimeout(() => setToast({ show: false, message: '', type: 'success', icon: '' }), 3500);
  };

  // Filter State
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    category: 'All',
    types: [],
    experiences: [],
    minSalary: 0,
    sortBy: 'newest'
  });

  const categories = useMemo(() => {
    return Array.from(new Set(jobs.map(j => j.category)));
  }, [jobs]);

  // Filter & Search Logic
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Saved Only Filter Toggle
      if (onlySaved && !savedJobIds.includes(job.id)) return false;

      // Keyword Search (title, company, description, requirements)
      if (filters.search.trim()) {
        const query = filters.search.toLowerCase();
        const inTitle = job.title.toLowerCase().includes(query);
        const inCompany = job.company.toLowerCase().includes(query);
        const inDesc = job.description.toLowerCase().includes(query);
        const inReqs = job.requirements ? job.requirements.some(r => r.toLowerCase().includes(query)) : false;
        if (!inTitle && !inCompany && !inDesc && !inReqs) return false;
      }

      // Location Search
      if (filters.location.trim()) {
        const locQuery = filters.location.toLowerCase();
        if (!job.location.toLowerCase().includes(locQuery)) return false;
      }

      // Category Filter
      if (filters.category !== 'All' && job.category !== filters.category) {
        return false;
      }

      // Job Types Filter
      if (filters.types.length > 0 && !filters.types.includes(job.type)) {
        return false;
      }

      // Experience Levels Filter
      if (filters.experiences.length > 0 && !filters.experiences.includes(job.experience)) {
        return false;
      }

      // Salary Filter
      if (filters.minSalary > 0 && (job.salaryMax < filters.minSalary)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'salary-high') {
        return (b.salaryMax || 0) - (a.salaryMax || 0);
      }
      if (filters.sortBy === 'title-asc') {
        return a.title.localeCompare(b.title);
      }
      // Default: newest
      return new Date(b.postedDate) - new Date(a.postedDate);
    });
  }, [jobs, filters, onlySaved, savedJobIds]);

  // Handlers
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      location: '',
      category: 'All',
      types: [],
      experiences: [],
      minSalary: 0,
      sortBy: 'newest'
    });
    setOnlySaved(false);
    triggerToast('Filters reset to default', 'info', 'bi-sliders');
  };

  const handleToggleSaveJob = (jobId) => {
    if (savedJobIds.includes(jobId)) {
      setSavedJobIds(prev => prev.filter(id => id !== jobId));
      triggerToast('Removed from saved jobs', 'warning', 'bi-bookmark-dash-fill');
    } else {
      setSavedJobIds(prev => [...prev, jobId]);
      triggerToast('Saved to your bookmarks!', 'success', 'bi-bookmark-check-fill');
    }
  };

  const handleLoginSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(prev => ({ ...prev, ...userData }));
    triggerToast(`Welcome back, ${userData.name}!`, 'success', 'bi-person-check-fill');
  };

  const handleRegisterSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    triggerToast(`Account created successfully! Welcome, ${userData.name}`, 'success', 'bi-check-circle-fill');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    triggerToast('Logged out of session', 'info', 'bi-box-arrow-right');
  };

  const handleSubmitApplication = (appData) => {
    setApplications(prev => [appData, ...prev]);
    triggerToast(`Application submitted for ${appData.jobTitle}!`, 'success', 'bi-send-fill');
  };

  const handleWithdrawApplication = (jobId) => {
    setApplications(prev => prev.filter(a => a.jobId !== jobId));
    triggerToast('Application withdrawn.', 'warning', 'bi-trash-fill');
  };

  const handleAddJob = (newJob) => {
    setJobs(prev => [newJob, ...prev]);
    triggerToast(`Job "${newJob.title}" posted successfully!`, 'success', 'bi-briefcase-fill');
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLoggedIn={isLoggedIn}
        user={user}
        savedJobsCount={savedJobIds.length}
        applicationsCount={applications.length}
        onOpenAuth={() => setShowAuthModal(true)}
        onLogout={handleLogout}
        onOpenPostJob={() => setShowPostJobModal(true)}
      />

      {/* Main Content Area */}
      <main className="flex-grow-1">
        {activeTab === 'jobs' && (
          <div>
            {/* Hero Section Banner */}
            <section className="hero-gradient text-white py-5 px-3 mb-4">
              <div className="container py-3">
                <div className="row align-items-center">
                  <div className="col-12 col-lg-8">
                    <span className="badge bg-primary text-white rounded-pill px-3 py-1.5 fw-semibold fs-8 mb-3 shadow-sm">
                      <i className="bi bi-stars me-1"></i> Discover Your Next Career Move
                    </span>
                    <h1 className="display-5 fw-extrabold text-white mb-3 tracking-tight">
                      Find Remote & Tech Jobs Built For You
                    </h1>
                    <p className="lead text-white-50 mb-4 fs-6 col-lg-10">
                      Browse thousands of verified job listings, filter by salary and skills, and submit applications directly with one click.
                    </p>
                  </div>
                </div>

                {/* Hero Quick Search Input */}
                <div className="card glass-card border-0 shadow-lg p-2.5 rounded-4 mt-2">
                  <div className="row g-2 align-items-center">
                    <div className="col-12 col-md-5">
                      <div className="input-group input-group-lg">
                        <span className="input-group-text bg-transparent border-0 text-muted">
                          <i className="bi bi-search fs-5"></i>
                        </span>
                        <input
                          type="text"
                          className="form-control border-0 shadow-none bg-transparent fs-6"
                          placeholder="Job title, skills, or company..."
                          value={filters.search}
                          onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                        />
                      </div>
                    </div>
                    
                    <div className="col-12 col-md-4 border-start-md">
                      <div className="input-group input-group-lg">
                        <span className="input-group-text bg-transparent border-0 text-muted">
                          <i className="bi bi-geo-alt fs-5 text-danger"></i>
                        </span>
                        <input
                          type="text"
                          className="form-control border-0 shadow-none bg-transparent fs-6"
                          placeholder="City or Remote..."
                          value={filters.location}
                          onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-3 text-end">
                      <button 
                        className="btn btn-primary btn-lg w-100 rounded-3 fw-bold fs-6 shadow"
                        onClick={() => {}}
                      >
                        Search Opportunities
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Job Search & Filter Dashboard Layout */}
            <div className="container pb-5">
              <div className="row g-4">
                
                {/* Left Sidebar Filter */}
                <div className="col-12 col-lg-3">
                  <FilterSidebar
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onResetFilters={handleResetFilters}
                    categories={categories}
                    totalResults={filteredJobs.length}
                  />
                </div>

                {/* Right Job Cards Feed */}
                <div className="col-12 col-lg-9">
                  
                  {/* Results Header Toolbar */}
                  <div className="card glass-card border-0 shadow-sm rounded-4 p-3 mb-4 d-flex flex-row align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center gap-2">
                      <h6 className="fw-bold text-dark mb-0 fs-6">
                        Available Listings <span className="badge bg-primary-subtle text-primary rounded-pill ms-1">{filteredJobs.length}</span>
                      </h6>

                      <button
                        className={`btn btn-sm rounded-pill px-3 ms-2 fw-semibold ${onlySaved ? 'btn-danger' : 'btn-outline-secondary'}`}
                        onClick={() => setOnlySaved(!onlySaved)}
                      >
                        <i className={`bi ${onlySaved ? 'bi-bookmark-fill' : 'bi-bookmark'} me-1`}></i>
                        Saved Only ({savedJobIds.length})
                      </button>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                      {/* Sort Dropdown */}
                      <div className="d-flex align-items-center gap-1">
                        <span className="text-muted fs-8 d-none d-sm-inline">Sort:</span>
                        <select
                          className="form-select form-select-sm border-0 bg-light fw-semibold"
                          value={filters.sortBy}
                          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                        >
                          <option value="newest">Most Recent</option>
                          <option value="salary-high">Highest Salary</option>
                          <option value="title-asc">Title (A-Z)</option>
                        </select>
                      </div>

                      {/* View Mode Toggle */}
                      <div className="btn-group btn-group-sm" role="group">
                        <button
                          type="button"
                          className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-light text-secondary border'}`}
                          onClick={() => setViewMode('grid')}
                          title="Grid View"
                        >
                          <i className="bi bi-grid-fill"></i>
                        </button>
                        <button
                          type="button"
                          className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-light text-secondary border'}`}
                          onClick={() => setViewMode('list')}
                          title="List View"
                        >
                          <i className="bi bi-list-ul"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Empty State */}
                  {filteredJobs.length === 0 ? (
                    <div className="card glass-card border-0 shadow-sm rounded-4 p-5 text-center my-4">
                      <div className="text-muted mb-3">
                        <i className="bi bi-search-heart fs-1 text-primary opacity-50"></i>
                      </div>
                      <h5 className="fw-bold text-dark mb-1">No Jobs Found</h5>
                      <p className="text-secondary fs-7 mb-4">
                        We couldn't find any job listings matching your search criteria or active filters.
                      </p>
                      <div>
                        <button className="btn btn-outline-primary rounded-pill px-4 fw-bold" onClick={handleResetFilters}>
                          Reset All Filters
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Job Grid / List */
                    <div className={viewMode === 'grid' ? "row g-3" : "d-flex flex-column gap-3"}>
                      {filteredJobs.map((job) => (
                        <div key={job.id} className={viewMode === 'grid' ? "col-12 col-md-6" : "col-12"}>
                          <JobCard
                            job={job}
                            isSaved={savedJobIds.includes(job.id)}
                            hasApplied={applications.some(a => a.jobId === job.id)}
                            onToggleSave={handleToggleSaveJob}
                            onViewDetails={(j) => setSelectedJobDetail(j)}
                            onQuickApply={(j) => setSelectedJobApply(j)}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Tab 2: Applications */}
        {activeTab === 'applications' && (
          <ApplicationsView
            applications={applications}
            onWithdrawApplication={handleWithdrawApplication}
            onNavigateJobs={() => setActiveTab('jobs')}
          />
        )}

        {/* Dashboard Tab 3: Profile */}
        {activeTab === 'profile' && (
          <ProfileView
            user={user}
            onUpdateProfile={(updated) => setUser(prev => ({ ...prev, ...updated }))}
            applicationsCount={applications.length}
            savedJobsCount={savedJobIds.length}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white-50 py-4 mt-auto border-top border-secondary border-opacity-25">
        <div className="container text-center text-md-between d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-briefcase-fill text-primary"></i>
            <span className="fw-bold text-white fs-7">CareerPulse Portal</span>
            <span className="fs-8 ms-2">© 2026 CareerPulse Inc. All rights reserved.</span>
          </div>
          <div className="d-flex gap-4 fs-8 text-white-50">
            <a href="#privacy" onClick={e => e.preventDefault()} className="text-white-50 text-decoration-none">Privacy Policy</a>
            <a href="#terms" onClick={e => e.preventDefault()} className="text-white-50 text-decoration-none">Terms of Service</a>
            <a href="#help" onClick={e => e.preventDefault()} className="text-white-50 text-decoration-none">Help & Support</a>
          </div>
        </div>
      </footer>

      {/* MODALS & OVERLAYS */}
      <AuthModal
        show={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
        onRegisterSuccess={handleRegisterSuccess}
      />

      <JobDetailsModal
        job={selectedJobDetail}
        onClose={() => setSelectedJobDetail(null)}
        hasApplied={selectedJobDetail ? applications.some(a => a.jobId === selectedJobDetail.id) : false}
        isSaved={selectedJobDetail ? savedJobIds.includes(selectedJobDetail.id) : false}
        onToggleSave={handleToggleSaveJob}
        onApply={(j) => setSelectedJobApply(j)}
      />

      <ApplyModal
        job={selectedJobApply}
        user={user}
        onClose={() => setSelectedJobApply(null)}
        onSubmitApplication={handleSubmitApplication}
      />

      <PostJobModal
        show={showPostJobModal}
        onClose={() => setShowPostJobModal(false)}
        onAddJob={handleAddJob}
      />

      <ToastNotification toast={toast} onClose={() => setToast({ show: false, message: '' })} />

    </div>
  );
}
