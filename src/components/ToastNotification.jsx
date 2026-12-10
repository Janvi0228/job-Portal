import React from 'react';

export default function ToastNotification({ toast, onClose }) {
  if (!toast || !toast.show) return null;

  const getBgClass = (type) => {
    switch (type) {
      case 'success': return 'bg-success text-white';
      case 'warning': return 'bg-warning text-dark';
      case 'danger': return 'bg-danger text-white';
      case 'info': return 'bg-primary text-white';
      default: return 'bg-dark text-white';
    }
  };

  return (
    <div className="position-fixed bottom-0 end-0 p-3 z-3" style={{ maxWidth: '380px' }}>
      <div className={`toast show align-items-center ${getBgClass(toast.type)} border-0 shadow-lg rounded-3`} role="alert" aria-live="assertive" aria-atomic="true">
        <div className="d-flex">
          <div className="toast-body d-flex align-items-center gap-2 fw-medium fs-7">
            <i className={`bi ${toast.icon || 'bi-info-circle-fill'} fs-5`}></i>
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            className={`btn-close ${toast.type === 'warning' ? 'btn-close-dark' : 'btn-close-white'} me-2 m-auto shadow-none`}
            onClick={onClose}
            aria-label="Close"
          ></button>
        </div>
      </div>
    </div>
  );
}
