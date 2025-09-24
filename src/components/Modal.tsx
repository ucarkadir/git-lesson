/**
 * Modal Component - Accessible modal dialog component
 * @fileoverview A flexible modal component with TypeScript support and accessibility features
 */

import React, { useEffect, useRef, ReactNode } from 'react';

/**
 * Modal component props interface
 * @interface ModalProps
 */
export interface ModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Function to call when modal should be closed */
  onClose: () => void;
  /** Modal title */
  title?: string;
  /** Modal content */
  children: ReactNode;
  /** Size of the modal */
  size?: 'small' | 'medium' | 'large' | 'full';
  /** Whether to show close button */
  showCloseButton?: boolean;
  /** Whether clicking outside closes the modal */
  closeOnOverlayClick?: boolean;
  /** Whether pressing escape closes the modal */
  closeOnEscape?: boolean;
  /** Custom CSS class name */
  className?: string;
  /** Custom overlay class name */
  overlayClassName?: string;
  /** Custom content class name */
  contentClassName?: string;
  /** Whether the modal is scrollable */
  scrollable?: boolean;
  /** Custom footer content */
  footer?: ReactNode;
}

/**
 * Modal component with accessibility features
 * @component
 * @param {ModalProps} props - Modal component props
 * @returns {JSX.Element | null} Rendered modal element or null if not open
 * 
 * @example
 * // Basic modal
 * <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
 *   <p>Modal content goes here</p>
 * </Modal>
 * 
 * @example
 * // Modal with title and custom size
 * <Modal 
 *   isOpen={isOpen} 
 *   onClose={handleClose}
 *   title="Confirm Action"
 *   size="medium"
 * >
 *   <p>Are you sure you want to proceed?</p>
 * </Modal>
 * 
 * @example
 * // Modal with footer and custom styling
 * <Modal 
 *   isOpen={isOpen} 
 *   onClose={handleClose}
 *   title="Settings"
 *   size="large"
 *   footer={
 *     <div className="flex justify-end space-x-2">
 *       <Button variant="secondary" onClick={handleClose}>Cancel</Button>
 *       <Button variant="primary" onClick={handleSave}>Save</Button>
 *     </div>
 *   }
 * >
 *   <form>
 *     {/* Form content */}
 *   </form>
 * </Modal>
 * 
 * @example
 * // Full screen modal
 * <Modal 
 *   isOpen={isOpen} 
 *   onClose={handleClose}
 *   size="full"
 *   closeOnOverlayClick={false}
 * >
 *   <div className="h-full">
 *     {/* Full screen content */}
 *   </div>
 * </Modal>
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'medium',
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className = '',
  overlayClassName = '',
  contentClassName = '',
  scrollable = true,
  footer
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, closeOnEscape, onClose]);

  // Handle focus management
  useEffect(() => {
    if (isOpen) {
      // Store the currently focused element
      previousActiveElement.current = document.activeElement as HTMLElement;
      
      // Focus the modal
      if (modalRef.current) {
        modalRef.current.focus();
      }
    } else {
      // Restore focus to the previously focused element
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }
  }, [isOpen]);

  // Handle body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Size classes
  const sizeClasses = {
    small: 'max-w-sm',
    medium: 'max-w-md',
    large: 'max-w-2xl',
    full: 'max-w-full h-full'
  };

  // Base classes
  const baseOverlayClasses = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50';
  const baseContentClasses = 'bg-white rounded-lg shadow-xl w-full max-h-full flex flex-col';
  
  const overlayClasses = [baseOverlayClasses, overlayClassName].filter(Boolean).join(' ');
  const contentClasses = [
    baseContentClasses,
    sizeClasses[size],
    className
  ].filter(Boolean).join(' ');

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className={overlayClasses}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div 
        ref={modalRef}
        className={contentClasses}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            {title && (
              <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div 
          className={[
            'p-6',
            scrollable ? 'overflow-y-auto flex-1' : '',
            contentClassName
          ].filter(Boolean).join(' ')}
        >
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-gray-200">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;