// src/components/panels/GenericModal.js
import React from 'react';
import './Modal.css';
/**
 * Generic Modal for Confirmation, Error, Warning, Success
 * 
 * Props:
 * - isOpen: boolean
 * - onClose: (result: boolean) => void
 * - title: string
 * - message: string (optional if children provided)
 * - variant: 'primary' | 'success' | 'warning' | 'danger'
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 * - confirmText: string
 * - cancelText: string
 * - showCancelButton: boolean
 * - children: ReactNode (for custom content like error lists)
 */
/*
const handleError = (errorResponse) => {
  showModal({
    title: 'Error',
    variant: 'danger',
    showCancelButton: false,
    confirmText: 'OK',
    children: renderModalContent(errorResponse.message || errorResponse)
  });
};
const confirmed = await showModal({
  title: 'Delete Patient?',
  message: 'This action cannot be undone.',
  variant: 'danger'
});
// Suppose your API returns:
const apiErrors = {
  name: "Name is required",
  email: "Invalid email format"
};

// Convert to JSX list
const errorList = Object.entries(apiErrors).map(([field, msg]) => (
  <div key={field} className="mb-1">
    <strong>{field}:</strong> {msg}
  </div>
));

// Show modal
showModal({
  title: 'Form Errors',
  variant: 'warning',
  children: <div className="text-start">{errorList}</div>
});
*/
const Modal = ({
    isOpen,
    onClose,
    title = 'Confirm',
    message,
    variant = 'primary',
    size = 'md',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    showCancelButton = true,
    children
}) => {
    if (!isOpen) return null;

    const sizeClass = {
        sm: 'modal-sm',
        md: '',
        lg: 'modal-lg',
        xl: 'modal-xl'
    }[size] || '';

    const btnClass = {
        primary: 'btn-primary',
        success: 'btn-success',
        warning: 'btn-warning',
        danger: 'btn-danger'
    }[variant] || 'btn-primary';

    return (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className={`modal-dialog ${sizeClass}`}>
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{title}</h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={() => onClose(false)}
                            aria-label="Close"
                        ></button>
                    </div>
                    <div className="modal-body">
                        {children ? children : <p>{message || 'Are you sure?'}</p>}
                    </div>
                    <div className="modal-footer">
                        {showCancelButton && (
                            <button
                                type="button"
                                className="btn btn-sm btn-secondary"
                                onClick={() => onClose(false)}
                            >
                                {cancelText}
                            </button>
                        )}
                        <button
                            type="button"
                            className={`btn btn-sm ${btnClass}`}
                            onClick={() => onClose(true)}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;