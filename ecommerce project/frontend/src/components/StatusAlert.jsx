function StatusAlert({ alert, onClose }) {
  if (!alert) {
    return null;
  }

  const isSuccess = alert.type === 'success';

  return (
    <div
      className={`status-alert ${isSuccess ? 'status-alert-success' : 'status-alert-error'}`}
      role="alert"
    >
      <div className="status-alert-content">
        <span className="status-alert-icon" aria-hidden="true">
          {isSuccess ? '✓' : '!'}
        </span>
        <span>{alert.message}</span>
      </div>
      <button
        type="button"
        className="status-alert-close"
        onClick={onClose}
        aria-label="Dismiss message"
      >
        ×
      </button>
    </div>
  );
}

export default StatusAlert;
