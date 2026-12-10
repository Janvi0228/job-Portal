import React, { useState } from 'react';

export default function ProfileView({ user, onUpdateProfile, applicationsCount, savedJobsCount }) {
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Alex Morgan',
    email: user?.email || 'alex.morgan@example.com',
    phone: user?.phone || '555-019-2831',
    title: user?.title || 'Senior Frontend Developer',
    location: user?.location || 'San Francisco, CA',
    bio: user?.bio || 'Passionate software developer with 4+ years of experience building modern React web applications, intuitive user interfaces, and responsive Bootstrap design systems.',
    skills: user?.skills ? (Array.isArray(user.skills) ? user.skills : user.skills.split(',').map(s => s.trim())) : ['React', 'JavaScript (ES6+)', 'Bootstrap 5', 'Node.js', 'TypeScript', 'HTML5 & CSS3', 'Git'],
    experiences: user?.experiences || [
      { id: 1, role: 'Senior Frontend Engineer', company: 'TechFlow Systems', duration: '2024 - Present', desc: 'Led development of React design system and accessible client dashboards.' },
      { id: 2, role: 'Web Developer', company: 'Creative Web Studio', duration: '2022 - 2024', desc: 'Designed responsive landing pages and web applications for enterprise clients.' }
    ],
    resumeName: user?.resumeName || 'Alex_Morgan_Resume_2026.pdf',
    resumeLastUpdated: 'August 28, 2026'
  });

  const [newSkill, setNewSkill] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Skill handlers
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      setProfileData({
        ...profileData,
        skills: [...profileData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter(s => s !== skillToRemove)
    });
  };

  // Handle Save
  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile(profileData);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="container py-4 fade-in">
      
      {/* Top Banner Header */}
      <div className="card glass-card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
        <div 
          className="p-4 p-md-5 text-white position-relative"
          style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4f46e5 100%)' }}
        >
          <div className="d-flex flex-column flex-md-row align-items-center gap-4 z-1 position-relative">
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-lg border border-3 border-white flex-shrink-0"
              style={{ width: '96px', height: '96px', fontSize: '2.5rem', background: 'linear-gradient(135deg, #10b981, #059669)' }}
            >
              {profileData.name.charAt(0).toUpperCase()}
            </div>
            
            <div className="text-center text-md-start flex-grow-1">
              <span className="badge bg-white text-dark rounded-pill px-3 py-1 fw-bold fs-8 mb-2">
                Candidate Profile
              </span>
              <h2 className="fw-bold mb-1 text-white">{profileData.name}</h2>
              <p className="fs-6 text-white-50 mb-2">{profileData.title}</p>
              
              <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3 fs-7 text-white-50">
                <span><i className="bi bi-geo-alt me-1 text-white"></i> {profileData.location}</span>
                <span><i className="bi bi-envelope me-1 text-white"></i> {profileData.email}</span>
                <span><i className="bi bi-telephone me-1 text-white"></i> {profileData.phone}</span>
              </div>
            </div>

            <div className="text-center">
              <button
                className={`btn ${isEditing ? 'btn-success' : 'btn-light'} rounded-pill px-4 fw-bold shadow-sm`}
                onClick={() => setIsEditing(!isEditing)}
              >
                <i className={`bi ${isEditing ? 'bi-check-circle' : 'bi-pencil-square'} me-1`}></i>
                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </button>
            </div>
          </div>
        </div>

        {/* Profile Completeness Bar */}
        <div className="bg-white p-3 px-4 border-top d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div className="w-100 flex-grow-1 me-md-4">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="fw-bold text-dark fs-7">Profile Completeness</span>
              <span className="fw-bold text-primary fs-7">90%</span>
            </div>
            <div className="progress" style={{ height: '8px' }}>
              <div className="progress-bar bg-primary" role="progressbar" style={{ width: '90%' }} aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
            </div>
          </div>

          <div className="d-flex gap-4 flex-shrink-0 text-center">
            <div>
              <span className="d-block fw-bold text-dark fs-5">{applicationsCount}</span>
              <span className="text-muted fs-8">Applied Jobs</span>
            </div>
            <div className="border-start ps-4">
              <span className="d-block fw-bold text-dark fs-5">{savedJobsCount}</span>
              <span className="text-muted fs-8">Saved Jobs</span>
            </div>
          </div>
        </div>
      </div>

      {saveSuccess && (
        <div className="alert alert-success rounded-3 shadow-sm d-flex align-items-center gap-2 mb-4" role="alert">
          <i className="bi bi-check-circle-fill fs-5"></i>
          <span>Profile changes saved successfully!</span>
        </div>
      )}

      {/* Main Profile Grid */}
      <div className="row g-4">
        
        {/* Left Column: Details & Bio */}
        <div className="col-12 col-lg-8">
          
          {/* About & Bio Card */}
          <div className="card glass-card border-0 shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold text-dark mb-3"><i className="bi bi-person-lines-fill text-primary me-2"></i> About & Bio</h5>
            
            {isEditing ? (
              <form onSubmit={handleSave}>
                <div className="mb-3">
                  <label className="form-label fw-semibold fs-7">Professional Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profileData.title}
                    onChange={(e) => setProfileData({ ...profileData, title: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold fs-7">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold fs-7">Biography & Summary</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-sm rounded-pill px-4 fw-bold">
                  Save Changes
                </button>
              </form>
            ) : (
              <p className="text-secondary fs-7 lh-lg mb-0">{profileData.bio}</p>
            )}
          </div>

          {/* Work Experience Timeline */}
          <div className="card glass-card border-0 shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold text-dark mb-3"><i className="bi bi-briefcase-fill text-info me-2"></i> Work Experience</h5>
            
            <div className="timeline ps-2 border-start border-2 border-light">
              {profileData.experiences.map((exp) => (
                <div key={exp.id} className="position-relative ps-4 mb-4">
                  <div className="position-absolute top-0 start-0 translate-middle-x bg-primary rounded-circle" style={{ width: '12px', height: '12px', marginLeft: '-1px' }}></div>
                  <h6 className="fw-bold text-dark mb-0">{exp.role}</h6>
                  <span className="text-primary fw-medium fs-8 me-2">{exp.company}</span>
                  <span className="text-muted fs-8">• {exp.duration}</span>
                  <p className="text-secondary fs-7 mt-1 mb-0">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Skills & Resume */}
        <div className="col-12 col-lg-4">
          
          {/* Resume Card */}
          <div className="card glass-card border-0 shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold text-dark mb-3"><i className="bi bi-file-earmark-pdf-fill text-danger me-2"></i> Resume / CV</h5>
            
            <div className="p-3 bg-light rounded-3 d-flex align-items-center gap-3 mb-3">
              <div className="bg-danger text-white rounded-3 p-2.5 d-flex align-items-center justify-content-center" style={{ width: '42px', height: '42px' }}>
                <i className="bi bi-file-pdf fs-4"></i>
              </div>
              <div className="overflow-hidden">
                <span className="d-block fw-semibold text-dark fs-7 text-truncate">{profileData.resumeName}</span>
                <span className="d-block text-muted fs-8">Updated {profileData.resumeLastUpdated}</span>
              </div>
            </div>

            <div className="d-grid gap-2">
              <button className="btn btn-outline-primary btn-sm rounded-3 fw-semibold">
                <i className="bi bi-download me-1"></i> Download Resume
              </button>
              <label className="btn btn-primary btn-sm rounded-3 fw-semibold cursor-pointer mb-0">
                <i className="bi bi-upload me-1"></i> Upload New Resume
                <input
                  type="file"
                  className="d-none"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    if (e.target.files[0]) {
                      setProfileData({ ...profileData, resumeName: e.target.files[0].name });
                    }
                  }}
                />
              </label>
            </div>
          </div>

          {/* Skills Tag Cloud Card */}
          <div className="card glass-card border-0 shadow-sm rounded-4 p-4">
            <h5 className="fw-bold text-dark mb-3"><i className="bi bi-tools text-warning me-2"></i> Skills & Expertise</h5>
            
            {/* Tag List */}
            <div className="d-flex flex-wrap gap-2 mb-3">
              {profileData.skills.map((skill, idx) => (
                <span key={idx} className="badge bg-light text-dark border px-3 py-2 rounded-pill fs-8 d-flex align-items-center gap-1.5 shadow-2xs">
                  {skill}
                  <button
                    type="button"
                    className="btn-close btn-close-dark fs-8 p-0 ms-1"
                    style={{ width: '8px', height: '8px' }}
                    onClick={() => handleRemoveSkill(skill)}
                    aria-label="Remove"
                  ></button>
                </span>
              ))}
            </div>

            {/* Add Skill Input */}
            <form onSubmit={handleAddSkill} className="input-group input-group-sm">
              <input
                type="text"
                className="form-control"
                placeholder="Add new skill..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
              />
              <button type="submit" className="btn btn-primary fw-bold">
                <i className="bi bi-plus-lg"></i> Add
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
