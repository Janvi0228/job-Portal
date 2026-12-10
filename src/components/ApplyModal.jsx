import React, { useState } from 'react';

export default function ApplyModal({ job, user, onClose, onSubmitApplication }) {
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    coverNote: '',
    resumeType: 'saved', // 'saved' or 'new'
    customResumeName: ''
  });

  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState({});

  if (!job) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidated(true);

    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid email is required.';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required.';
    if (!formData.coverNote.trim() || formData.coverNote.length < 20) {
      newErrors.coverNote = 'Please write a brief cover note (at least 20 characters).';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmitApplication({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        applicantName: formData.fullName,
        applicantEmail: formData.email,
        applicantPhone: formData.phone,
        coverNote: formData.coverNote,
        resumeName: formData.resumeType === 'saved' ? (user?.resumeName || 'Applicant_Resume.pdf') : (formData.customResumeName || 'Uploaded_Resume.pdf'),
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Applied'
      });
      onClose();
    }
  };

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(4px)' }}>
      <div className="modal-dialog modal-dialog-centered modal-md">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          
          <div className="modal-header bg-primary text-white p-3 p-md-4">
            <div>
              <h5 className="modal-title fw-bold mb-0 text-white">Apply for Position</h5>
              <p className="mb-0 fs-8 text-white-50">{job.title} at {job.company}</p>
            </div>
            <button type="button" className="btn-close btn-close-white shadow-none" onClick={onClose}></button>
          </div>

          <div className="modal-body p-4 bg-white">
            <form noValidate className={`needs-validation ${validated ? 'was-validated' : ''}`} onSubmit={handleSubmit}>
              
              {/* Full Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold fs-7 text-dark">Full Name *</label>
                <input
                  type="text"
                  className={`form-control ${validated ? (errors.fullName ? 'is-invalid' : 'is-valid') : ''}`}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                />
                <div className="invalid-feedback">{errors.fullName}</div>
              </div>

              {/* Email & Phone */}
              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label fw-semibold fs-7 text-dark">Email *</label>
                  <input
                    type="email"
                    className={`form-control ${validated ? (errors.email ? 'is-invalid' : 'is-valid') : ''}`}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                  <div className="invalid-feedback">{errors.email}</div>
                </div>
                <div className="col-6">
                  <label className="form-label fw-semibold fs-7 text-dark">Phone *</label>
                  <input
                    type="tel"
                    className={`form-control ${validated ? (errors.phone ? 'is-invalid' : 'is-valid') : ''}`}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                  <div className="invalid-feedback">{errors.phone}</div>
                </div>
              </div>

              {/* Resume Selector */}
              <div className="mb-3">
                <label className="form-label fw-semibold fs-7 text-dark">Resume Selection *</label>
                <div className="card p-3 bg-light border-0 rounded-3 mb-2">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="resumeRadio"
                      id="savedResumeOption"
                      checked={formData.resumeType === 'saved'}
                      onChange={() => setFormData({ ...formData, resumeType: 'saved' })}
                    />
                    <label className="form-check-label fs-7 fw-medium text-dark" htmlFor="savedResumeOption">
                      Use Profile Resume ({user?.resumeName || 'Primary_Resume.pdf'})
                    </label>
                  </div>
                  <div className="form-check mt-2">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="resumeRadio"
                      id="newResumeOption"
                      checked={formData.resumeType === 'new'}
                      onChange={() => setFormData({ ...formData, resumeType: 'new' })}
                    />
                    <label className="form-check-label fs-7 text-secondary" htmlFor="newResumeOption">
                      Upload specific resume for this application
                    </label>
                  </div>
                </div>

                {formData.resumeType === 'new' && (
                  <input
                    type="file"
                    className="form-control mt-2"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        setFormData({ ...formData, customResumeName: e.target.files[0].name });
                      }
                    }}
                  />
                )}
              </div>

              {/* Cover Note */}
              <div className="mb-3">
                <label className="form-label fw-semibold fs-7 text-dark">Cover Note / Brief Pitch *</label>
                <textarea
                  className={`form-control ${validated ? (errors.coverNote ? 'is-invalid' : 'is-valid') : ''}`}
                  rows="4"
                  placeholder="Explain why you are a great fit for this role..."
                  value={formData.coverNote}
                  onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                  required
                ></textarea>
                <div className="invalid-feedback">{errors.coverNote || 'Cover note is required (min 20 characters).'}</div>
              </div>

              <div className="d-flex justify-content-end gap-2 pt-2">
                <button type="button" className="btn btn-light btn-sm px-3" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm px-4 fw-bold rounded-pill">
                  Submit Application <i className="bi bi-send-fill ms-1"></i>
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
