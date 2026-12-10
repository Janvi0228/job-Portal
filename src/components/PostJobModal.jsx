import React, { useState } from 'react';

export default function PostJobModal({ show, onClose, onAddJob }) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: 'Remote',
    type: 'Full-Time',
    experience: 'Mid',
    category: 'Software Development',
    salaryMin: 100000,
    salaryMax: 140000,
    salaryPeriod: 'yr',
    description: '',
    responsibilitiesStr: '',
    requirementsStr: '',
    benefitsStr: 'Health Insurance, Remote Work, Unlimited PTO'
  });

  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState({});

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidated(true);

    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Job title is required.';
    if (!formData.company.trim()) newErrors.company = 'Company name is required.';
    if (!formData.description.trim() || formData.description.length < 30) {
      newErrors.description = 'Provide a detailed description (at least 30 characters).';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onAddJob({
        id: `job-${Date.now()}`,
        title: formData.title,
        company: formData.company,
        companyLogoBg: 'linear-gradient(135deg, #10b981, #059669)',
        location: formData.location,
        type: formData.type,
        experience: formData.experience,
        category: formData.category,
        salaryMin: Number(formData.salaryMin),
        salaryMax: Number(formData.salaryMax),
        salaryPeriod: formData.salaryPeriod,
        isFeatured: true,
        isUrgent: false,
        postedDate: new Date().toISOString().split('T')[0],
        description: formData.description,
        responsibilities: formData.responsibilitiesStr ? formData.responsibilitiesStr.split('\n').filter(Boolean) : ['Drive core features and collaborate with cross-functional teams.'],
        requirements: formData.requirementsStr ? formData.requirementsStr.split('\n').filter(Boolean) : ['Relevant industry experience and solid problem solving capabilities.'],
        benefits: formData.benefitsStr ? formData.benefitsStr.split(',').map(b => b.trim()) : ['Health Insurance']
      });
      onClose();
    }
  };

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(4px)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          
          <div className="modal-header bg-dark text-white p-4">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-plus-circle-fill text-primary fs-4"></i>
              <h5 className="modal-title fw-bold text-white mb-0">Post a New Job Opportunity</h5>
            </div>
            <button type="button" className="btn-close btn-close-white shadow-none" onClick={onClose}></button>
          </div>

          <div className="modal-body p-4 bg-white">
            <form noValidate className={`needs-validation ${validated ? 'was-validated' : ''}`} onSubmit={handleSubmit}>
              
              {/* Row 1: Title & Company */}
              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold fs-7 text-dark">Job Title *</label>
                  <input
                    type="text"
                    className={`form-control ${validated ? (errors.title ? 'is-invalid' : 'is-valid') : ''}`}
                    placeholder="e.g. Senior Frontend Engineer"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                  <div className="invalid-feedback">{errors.title}</div>
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold fs-7 text-dark">Company Name *</label>
                  <input
                    type="text"
                    className={`form-control ${validated ? (errors.company ? 'is-invalid' : 'is-valid') : ''}`}
                    placeholder="e.g. Acme Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    required
                  />
                  <div className="invalid-feedback">{errors.company}</div>
                </div>
              </div>

              {/* Row 2: Location, Type, Experience */}
              <div className="row g-3 mb-3">
                <div className="col-12 col-md-4">
                  <label className="form-label fw-semibold fs-7 text-dark">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Remote / New York"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="col-6 col-md-4">
                  <label className="form-label fw-semibold fs-7 text-dark">Job Type</label>
                  <select
                    className="form-select"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Remote">Remote</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div className="col-6 col-md-4">
                  <label className="form-label fw-semibold fs-7 text-dark">Experience Level</label>
                  <select
                    className="form-select"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  >
                    <option value="Entry">Entry Level</option>
                    <option value="Mid">Mid Level</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead / Executive</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Category & Salary */}
              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold fs-7 text-dark">Category</label>
                  <select
                    className="form-select"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Software Development">Software Development</option>
                    <option value="Design">Design</option>
                    <option value="Data & AI">Data & AI</option>
                    <option value="Product & Mgmt">Product & Mgmt</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>

                <div className="col-6 col-md-3">
                  <label className="form-label fw-semibold fs-7 text-dark">Min Salary ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.salaryMin}
                    onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                  />
                </div>

                <div className="col-6 col-md-3">
                  <label className="form-label fw-semibold fs-7 text-dark">Max Salary ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.salaryMax}
                    onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                  />
                </div>
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label fw-semibold fs-7 text-dark">Job Description *</label>
                <textarea
                  className={`form-control ${validated ? (errors.description ? 'is-invalid' : 'is-valid') : ''}`}
                  rows="3"
                  placeholder="Provide an overview of the role..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                ></textarea>
                <div className="invalid-feedback">{errors.description}</div>
              </div>

              {/* Responsibilities */}
              <div className="mb-3">
                <label className="form-label fw-semibold fs-7 text-dark">Key Responsibilities (One per line)</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Architect frontend applications&#10;Lead technical discussions"
                  value={formData.responsibilitiesStr}
                  onChange={(e) => setFormData({ ...formData, responsibilitiesStr: e.target.value })}
                ></textarea>
              </div>

              {/* Requirements */}
              <div className="mb-3">
                <label className="form-label fw-semibold fs-7 text-dark">Requirements (One per line)</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="3+ years of React experience&#10;Strong understanding of REST APIs"
                  value={formData.requirementsStr}
                  onChange={(e) => setFormData({ ...formData, requirementsStr: e.target.value })}
                ></textarea>
              </div>

              <div className="d-flex justify-content-end gap-2 pt-3 border-top">
                <button type="button" className="btn btn-light btn-sm px-3" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm px-4 fw-bold rounded-pill">
                  Publish Job Listing <i className="bi bi-check-lg ms-1"></i>
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
