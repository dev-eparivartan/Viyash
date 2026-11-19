import React, { useEffect, useState, useRef } from 'react';
import './Toast.css';

/**
 * Toast Component
 * @param {Object} props
 * @param {Object|null} props.toast - { id, type: 'success' | 'error', title, message }
 * @param {Function} props.onClose - callback when dismissed
 * @param {number} [props.duration=5000] - time in ms before auto-dismiss
 */
const Toast = ({ toast, onClose, duration = 5000 }) => {
  const [isClosing, setIsClosing] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!toast) {
      setIsClosing(false);
      return;
    }

    setIsClosing(false);

    if (duration > 0) {
      timerRef.current = setTimeout(() => {
        handleClose();
      }, duration);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [toast, duration]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      if (onClose) onClose();
      setIsClosing(false);
    }, 280);
  };

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className="custom-toast-container" aria-live="polite" role="status">
      <div className={`custom-toast ${isSuccess ? 'toast-success' : 'toast-error'} ${isClosing ? 'toast-closing' : ''}`}>
        <div className="toast-icon-wrap" aria-hidden="true">
          {isSuccess ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          )}
        </div>

        <div className="toast-content">
          <h4 className="toast-title">{toast.title || (isSuccess ? 'Success' : 'Error')}</h4>
          <p className="toast-message">{toast.message}</p>
        </div>

        <button
          type="button"
          className="toast-close-btn"
          onClick={handleClose}
          aria-label="Close notification"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {duration > 0 && (
          <div className="toast-progress-track">
            <div
              className="toast-progress-bar"
              style={{ animationDuration: `${duration}ms` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Toast;
