import React from 'react';

export default function FilterSidebar({
  filters,
  onFilterChange,
  onResetFilters,
  categories,
  totalResults
}) {
  const handleTypeCheckbox = (type) => {
    const currentTypes = filters.types || [];
    const updated = currentTypes.includes(type)
      ? currentTypes.filter(t => t !== type)
      : [...currentTypes, type];
    onFilterChange('types', updated);
  };

  const handleExpCheckbox = (exp) => {
    const currentExps = filters.experiences || [];
    const updated = currentExps.includes(exp)
      ? currentExps.filter(e => e !== exp)
      : [...currentExps, exp];
    onFilterChange('experiences', updated);
  };

  return (
    <div className="card glass-card border-0 shadow-sm rounded-4 p-4 sticky-sidebar">
      <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-3">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-sliders text-primary fs-5"></i>
          <h5 className="fw-bold text-dark mb-0 fs-6">Filter Jobs</h5>
        </div>
        <button
          className="btn btn-link text-primary p-0 text-decoration-none fs-8 fw-semibold"
          onClick={onResetFilters}
        >
          Reset All
        </button>
      </div>

      {/* Text Search */}
      <div className="mb-3">
        <label className="form-label fw-semibold fs-7 text-dark">Keyword Search</label>
        <div className="input-group input-group-sm">
          <span className="input-group-text bg-light border-end-0 text-muted">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0 bg-light"
            placeholder="Title, skills, or company..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
        </div>
      </div>

      {/* Location Filter */}
      <div className="mb-3">
        <label className="form-label fw-semibold fs-7 text-dark">Location</label>
        <div className="input-group input-group-sm">
          <span className="input-group-text bg-light border-end-0 text-muted">
            <i className="bi bi-geo-alt"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0 bg-light"
            placeholder="e.g. Remote, San Francisco..."
            value={filters.location}
            onChange={(e) => onFilterChange('location', e.target.value)}
          />
        </div>
      </div>

      {/* Category Dropdown */}
      <div className="mb-4">
        <label className="form-label fw-semibold fs-7 text-dark">Industry Category</label>
        <select
          className="form-select form-select-sm bg-light"
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Job Type Checkboxes */}
      <div className="mb-4">
        <label className="form-label fw-semibold fs-7 text-dark d-block mb-2">Job Type</label>
        {['Full-Time', 'Remote', 'Part-Time', 'Contract'].map((type) => (
          <div key={type} className="form-check mb-1.5">
            <input
              className="form-check-input"
              type="checkbox"
              id={`type-${type}`}
              checked={(filters.types || []).includes(type)}
              onChange={() => handleTypeCheckbox(type)}
            />
            <label className="form-check-label fs-7 text-secondary" htmlFor={`type-${type}`}>
              {type}
            </label>
          </div>
        ))}
      </div>

      {/* Experience Level Checkboxes */}
      <div className="mb-4">
        <label className="form-label fw-semibold fs-7 text-dark d-block mb-2">Experience Level</label>
        {['Entry', 'Mid', 'Senior', 'Lead'].map((exp) => (
          <div key={exp} className="form-check mb-1.5">
            <input
              className="form-check-input"
              type="checkbox"
              id={`exp-${exp}`}
              checked={(filters.experiences || []).includes(exp)}
              onChange={() => handleExpCheckbox(exp)}
            />
            <label className="form-check-label fs-7 text-secondary" htmlFor={`exp-${exp}`}>
              {exp} Level
            </label>
          </div>
        ))}
      </div>

      {/* Minimum Salary Slider */}
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <label className="form-label fw-semibold fs-7 text-dark mb-0">Min Salary</label>
          <span className="fw-bold text-primary fs-7">${(filters.minSalary / 1000).toFixed(0)}k/yr</span>
        </div>
        <input
          type="range"
          className="form-range"
          min="0"
          max="200000"
          step="10000"
          value={filters.minSalary}
          onChange={(e) => onFilterChange('minSalary', Number(e.target.value))}
        />
        <div className="d-flex justify-content-between text-muted fs-8">
          <span>$0</span>
          <span>$200k+</span>
        </div>
      </div>

      {/* Results Count Badge */}
      <div className="p-2.5 bg-light rounded-3 text-center">
        <span className="fs-7 text-muted">Found <strong className="text-dark">{totalResults}</strong> matching listings</span>
      </div>
    </div>
  );
}
