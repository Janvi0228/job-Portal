import React, { useState } from 'react';

export default function AuthModal({ show, onClose, onLoginSuccess, onRegisterSuccess }) {
  const [activeMode, setActiveMode] = useState('login'); // 'login' or 'register'

  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [loginErrors, setLoginErrors] = useState({});
  const [loginValidated, setLoginValidated] = useState(false);

  // Register form state
  const [regData, setRegData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'Job Seeker',
    experience: 'Mid-Level (3-5 yrs)',
    skills: 'React, JavaScript, HTML, CSS',
    resumeFileName: ''
  });
  const [regErrors, setRegErrors] = useState({});
  const [regValidated, setRegValidated] = useState(false);

  if (!show) return null;

  // Validation functions
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^[0-9\-\+\s\(\)]{10,15}$/.test(phone);

  // Handle Login Submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginValidated(true);

    const errors = {};
    if (!loginData.email || !validateEmail(loginData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!loginData.password || loginData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    setLoginErrors(errors);

    if (Object.keys(errors).length === 0) {
      onLoginSuccess({
        email: loginData.email,
        name: loginData.email.split('@')[0],
        role: 'Candidate'
      });
      onClose();
    }
  };

  // Handle Register Submit
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setRegValidated(true);

    const errors = {};
    if (!regData.fullName || regData.fullName.trim().length < 2) {
      errors.fullName = 'Full Name is required (at least 2 characters).';
    }
    if (!regData.email || !validateEmail(regData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!regData.phone || !validatePhone(regData.phone)) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!regData.password || regData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters long.';
    }
    if (regData.confirmPassword !== regData.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    setRegErrors(errors);

    if (Object.keys(errors).length === 0) {
      onRegisterSuccess({
        name: regData.fullName,
        email: regData.email,
        phone: regData.phone,
        role: regData.role,
        experience: regData.experience,
        skills: regData.skills,
        resumeName: regData.resumeFileName || 'Resume_Applicant.pdf'
      });
      onClose();
    }
  };

  // File upload change handler
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setRegData({ ...regData, resumeFileName: file.name });
    }
  };

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)' }}>
      <div className="modal-dialog modal-dialog-centered modal-md">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          
          {/* Modal Header Tabs */}
          <div className="modal-header border-0 bg-dark text-white p-3 p-md-4 pb-0 d-block">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-2">
                <div className="bg-primary rounded-circle p-2 text-white d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                  <i className="bi bi-shield-lock-fill"></i>
                </div>
                <h5 className="modal-title fw-bold mb-0 text-white">
                  {activeMode === 'login' ? 'Welcome Back' : 'Create Your Account'}
                </h5>
              </div>
              <button
                type="button"
                className="btn-close btn-close-white shadow-none"
                onClick={onClose}
                aria-label="Close"
              ></button>
            </div>

            {/* Nav Tabs for Login vs Register */}
            <ul className="nav nav-tabs border-bottom-0 card-header-tabs">
              <li className="nav-item">
                <button
                  className={`nav-link text-white fw-semibold px-4 py-2 border-0 ${activeMode === 'login' ? 'active bg-white text-dark rounded-top-3' : 'text-white-50 bg-transparent'}`}
                  onClick={() => { setActiveMode('login'); setLoginValidated(false); }}
                >
                  <i className="bi bi-box-arrow-in-right me-1"></i> Login
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link text-white fw-semibold px-4 py-2 border-0 ${activeMode === 'register' ? 'active bg-white text-dark rounded-top-3' : 'text-white-50 bg-transparent'}`}
                  onClick={() => { setActiveMode('register'); setRegValidated(false); }}
                >
                  <i className="bi bi-person-plus me-1"></i> Register
                </button>
              </li>
            </ul>
          </div>

          {/* Modal Body Forms */}
          <div className="modal-body p-4 bg-white">
            
            {/* LOGIN FORM */}
            {activeMode === 'login' && (
              <form 
                noValidate 
                className={`needs-validation ${loginValidated ? 'was-validated' : ''}`} 
                onSubmit={handleLoginSubmit}
              >
                <p className="text-muted fs-7 mb-4">
                  Enter your credentials to access your job portal dashboard and saved applications.
                </p>

                {/* Email input */}
                <div className="mb-3">
                  <label className="form-label fw-semibold fs-7 text-dark">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light text-muted border-end-0">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      type="email"
                      className={`form-control border-start-0 ${loginValidated ? (loginErrors.email ? 'is-invalid' : 'is-valid') : ''}`}
                      placeholder="name@example.com"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      required
                    />
                    <div className="invalid-feedback">{loginErrors.email || 'Please enter a valid email.'}</div>
                  </div>
                </div>

                {/* Password input */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <label className="form-label fw-semibold fs-7 text-dark">Password</label>
                    <a href="#forgot" onClick={(e) => e.preventDefault()} className="fs-8 text-primary text-decoration-none">Forgot password?</a>
                  </div>
                  <div className="input-group">
                    <span className="input-group-text bg-light text-muted border-end-0">
                      <i className="bi bi-lock"></i>
                    </span>
                    <input
                      type="password"
                      className={`form-control border-start-0 ${loginValidated ? (loginErrors.password ? 'is-invalid' : 'is-valid') : ''}`}
                      placeholder="••••••••"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      required
                    />
                    <div className="invalid-feedback">{loginErrors.password || 'Password is required.'}</div>
                  </div>
                </div>

                {/* Remember Me Checkbox */}
                <div className="mb-4 form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="rememberMeCheck"
                    checked={loginData.rememberMe}
                    onChange={(e) => setLoginData({ ...loginData, rememberMe: e.target.checked })}
                  />
                  <label className="form-check-label fs-7 text-secondary" htmlFor="rememberMeCheck">
                    Keep me signed in on this device
                  </label>
                </div>

                {/* Submit button */}
                <button type="submit" className="btn btn-primary w-100 py-2.5 rounded-3 fw-bold">
                  Sign In to Account <i className="bi bi-arrow-right ms-1"></i>
                </button>
              </form>
            )}

            {/* REGISTER FORM */}
            {activeMode === 'register' && (
              <form 
                noValidate 
                className={`needs-validation ${regValidated ? 'was-validated' : ''}`}
                onSubmit={handleRegisterSubmit}
              >
                <p className="text-muted fs-7 mb-3">
                  Create your profile to search jobs, apply instantly, and showcase your skills to top employers.
                </p>

                {/* Role Switcher */}
                <div className="mb-3 p-2 bg-light rounded-3 d-flex gap-2 border">
                  <button
                    type="button"
                    className={`btn btn-sm w-50 fw-semibold rounded-2 ${regData.role === 'Job Seeker' ? 'btn-primary shadow-sm' : 'btn-light text-secondary'}`}
                    onClick={() => setRegData({ ...regData, role: 'Job Seeker' })}
                  >
                    <i className="bi bi-person-badge me-1"></i> Job Seeker
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm w-50 fw-semibold rounded-2 ${regData.role === 'Employer' ? 'btn-primary shadow-sm' : 'btn-light text-secondary'}`}
                    onClick={() => setRegData({ ...regData, role: 'Employer' })}
                  >
                    <i className="bi bi-building me-1"></i> Employer / Recruiter
                  </button>
                </div>

                {/* Full Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold fs-7 text-dark">Full Name *</label>
                  <input
                    type="text"
                    className={`form-control ${regValidated ? (regErrors.fullName ? 'is-invalid' : 'is-valid') : ''}`}
                    placeholder="e.g. Alex Morgan"
                    value={regData.fullName}
                    onChange={(e) => setRegData({ ...regData, fullName: e.target.value })}
                    required
                  />
                  <div className="invalid-feedback">{regErrors.fullName || 'Name is required.'}</div>
                </div>

                {/* Row: Email & Phone */}
                <div className="row g-2 mb-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold fs-7 text-dark">Email *</label>
                    <input
                      type="email"
                      className={`form-control ${regValidated ? (regErrors.email ? 'is-invalid' : 'is-valid') : ''}`}
                      placeholder="alex@example.com"
                      value={regData.email}
                      onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                      required
                    />
                    <div className="invalid-feedback">{regErrors.email || 'Valid email required.'}</div>
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold fs-7 text-dark">Phone *</label>
                    <input
                      type="tel"
                      className={`form-control ${regValidated ? (regErrors.phone ? 'is-invalid' : 'is-valid') : ''}`}
                      placeholder="555-019-2831"
                      value={regData.phone}
                      onChange={(e) => setRegData({ ...regData, phone: e.target.value })}
                      required
                    />
                    <div className="invalid-feedback">{regErrors.phone || 'Valid phone required.'}</div>
                  </div>
                </div>

                {/* Row: Password & Confirm Password */}
                <div className="row g-2 mb-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold fs-7 text-dark">Password *</label>
                    <input
                      type="password"
                      className={`form-control ${regValidated ? (regErrors.password ? 'is-invalid' : 'is-valid') : ''}`}
                      placeholder="Min 6 chars"
                      value={regData.password}
                      onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                      required
                    />
                    <div className="invalid-feedback">{regErrors.password || 'Min 6 chars.'}</div>
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold fs-7 text-dark">Confirm Password *</label>
                    <input
                      type="password"
                      className={`form-control ${regValidated ? (regErrors.confirmPassword ? 'is-invalid' : 'is-valid') : ''}`}
                      placeholder="Repeat password"
                      value={regData.confirmPassword}
                      onChange={(e) => setRegData({ ...regData, confirmPassword: e.target.value })}
                      required
                    />
                    <div className="invalid-feedback">{regErrors.confirmPassword || 'Passwords must match.'}</div>
                  </div>
                </div>

                {/* Experience Level & Resume */}
                {regData.role === 'Job Seeker' && (
                  <>
                    <div className="mb-3">
                      <label className="form-label fw-semibold fs-7 text-dark">Experience Level</label>
                      <select
                        className="form-select"
                        value={regData.experience}
                        onChange={(e) => setRegData({ ...regData, experience: e.target.value })}
                      >
                        <option value="Entry-Level (0-2 yrs)">Entry-Level (0-2 yrs)</option>
                        <option value="Mid-Level (3-5 yrs)">Mid-Level (3-5 yrs)</option>
                        <option value="Senior (5+ yrs)">Senior (5+ yrs)</option>
                        <option value="Executive / Lead">Executive / Lead</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-semibold fs-7 text-dark">Upload Resume (PDF / DOCX)</label>
                      <div className="input-group">
                        <input
                          type="file"
                          className="form-control"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                        />
                      </div>
                      {regData.resumeFileName && (
                        <div className="mt-1 fs-8 text-success fw-medium">
                          <i className="bi bi-file-earmark-check me-1"></i> Selected: {regData.resumeFileName}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* Submit Register Button */}
                <button type="submit" className="btn btn-primary w-100 py-2.5 rounded-3 fw-bold mt-2">
                  Complete Registration <i className="bi bi-check-circle ms-1"></i>
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
