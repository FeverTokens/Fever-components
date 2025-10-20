'use client';

import React, { useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const passwordInputVariants = cva(
  'input',
  {
    variants: {
      variant: {
        default: '',
        error: 'input-error',
        success: 'input-success',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>,
    VariantProps<typeof passwordInputVariants> {
  label?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  showToggle?: boolean;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({
    className,
    variant,
    label,
    helperText,
    errorText,
    successText,
    showToggle = true,
    id,
    ...props
  }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || `password-${Math.random().toString(36).substr(2, 9)}`;

    const actualVariant = errorText ? 'error' : successText ? 'success' : variant;
    const displayHelperText = errorText || successText || helperText;

    const getHelperTextClass = () => {
      if (errorText) return 'input-error-text';
      if (successText) return 'input-success-text';
      return 'input-helper-text';
    };

    const togglePasswordVisibility = () => {
      setShowPassword(prev => !prev);
    };

    return (
      <div>
        {label && (
          <label htmlFor={inputId} className="label">
            {label}
          </label>
        )}
        <div className="input-group">
          <input
            type={showPassword ? 'text' : 'password'}
            className={cn(passwordInputVariants({ variant: actualVariant }), 'input-with-icon', className)}
            ref={ref}
            id={inputId}
            {...props}
          />
          {showToggle && (
            <button
              type="button"
              className="password-toggle"
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          )}
        </div>
        {displayHelperText && (
          <span className={getHelperTextClass()}>
            {displayHelperText}
          </span>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export { PasswordInput, passwordInputVariants };
