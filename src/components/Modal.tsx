"use client";

import React, { useEffect, useRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { X, AlertTriangle, CheckCircle, Info, AlertCircle } from './Icons';
import '../styles/base.css';

const modalVariants = cva(
  'fever-component fever-modal',
  {
    variants: {
      variant: {
        default: 'fever-modal-default',
        confirmation: 'fever-modal-confirmation',
        success: 'fever-modal-success',
        warning: 'fever-modal-warning',
        error: 'fever-modal-error',
      },
      size: {
        sm: 'fever-modal-sm',
        default: 'fever-modal-default-size',
        lg: 'fever-modal-lg',
        xl: 'fever-modal-xl',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ModalProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof modalVariants> {
  // Core functionality
  open: boolean;
  onClose: () => void;

  // Content
  title?: string;
  description?: string;
  children?: React.ReactNode;

  // Icon (auto-assigned based on variant or custom)
  icon?: React.ComponentType<{ className?: string }>;
  showIcon?: boolean;

  // Actions
  primaryAction?: {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'destructive' | 'primary';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };

  // Behavior
  closeOnOverlayClick?: boolean;
  closeOnEscapeKey?: boolean;
  showCloseButton?: boolean;

  // Styling
  centered?: boolean;
}

// Get the appropriate icon based on variant
const getVariantIcon = (variant: string | null | undefined) => {
  switch (variant) {
    case 'confirmation': return AlertTriangle;
    case 'success': return CheckCircle;
    case 'warning': return AlertCircle;
    case 'error': return AlertTriangle;
    case 'default':
    default: return Info;
  }
};

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    open = false,
    onClose,
    title,
    description,
    children,
    icon,
    showIcon = true,
    primaryAction,
    secondaryAction,
    closeOnOverlayClick = true,
    closeOnEscapeKey = true,
    showCloseButton = true,
    centered = true,
    ...props
  }, ref) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    // Get the icon to display
    const IconComponent = icon || getVariantIcon(variant);

    // Handle escape key
    useEffect(() => {
      if (!open || !closeOnEscapeKey) return;

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [open, closeOnEscapeKey, onClose]);

    // Handle body scroll lock
    useEffect(() => {
      if (open) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }

      return () => {
        document.body.style.overflow = '';
      };
    }, [open]);

    // Handle overlay click
    const handleOverlayClick = (e: React.MouseEvent) => {
      if (closeOnOverlayClick && e.target === overlayRef.current) {
        onClose();
      }
    };

    // Focus management
    useEffect(() => {
      if (open && modalRef.current) {
        modalRef.current.focus();
      }
    }, [open]);

    if (!open) return null;

    return (
      <div
        className="fever-modal-overlay"
        ref={overlayRef}
        onClick={handleOverlayClick}
      >
        <div
          ref={ref}
          className={cn(modalVariants({ variant, size }), className)}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? 'modal-title' : undefined}
          aria-describedby={description ? 'modal-description' : undefined}
          tabIndex={-1}
          {...props}
        >
          <div className="fever-modal-content">
            {/* Header */}
            <div className="fever-modal-header">
              {showIcon && IconComponent && (
                <div className="fever-modal-icon">
                  <IconComponent className="fever-modal-icon-svg" />
                </div>
              )}

              <div className="fever-modal-text">
                {title && (
                  <h2 id="modal-title" className="fever-modal-title">
                    {title}
                  </h2>
                )}
                {description && (
                  <p id="modal-description" className="fever-modal-description">
                    {description}
                  </p>
                )}
              </div>

              {showCloseButton && (
                <button
                  type="button"
                  className="fever-modal-close"
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  <X className="fever-modal-close-icon" />
                </button>
              )}
            </div>

            {/* Body */}
            {children && (
              <div className="fever-modal-body">
                {children}
              </div>
            )}

            {/* Footer */}
            {(primaryAction || secondaryAction) && (
              <div className="fever-modal-footer">
                {secondaryAction && (
                  <button
                    type="button"
                    className="fever-modal-button fever-modal-button-secondary"
                    onClick={secondaryAction.onClick}
                  >
                    {secondaryAction.label}
                  </button>
                )}
                {primaryAction && (
                  <button
                    type="button"
                    className={cn(
                      'fever-modal-button fever-modal-button-primary',
                      primaryAction.variant === 'destructive' && 'fever-modal-button-destructive'
                    )}
                    onClick={primaryAction.onClick}
                  >
                    {primaryAction.label}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

Modal.displayName = 'Modal';

export { Modal, modalVariants };