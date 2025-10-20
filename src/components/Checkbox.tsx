import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const checkboxVariants = cva(
  'checkbox',
  {
    variants: {
      variant: {
        default: '',
        error: 'checkbox-error',
      },
      size: {
        default: '',
        sm: 'checkbox-sm',
        lg: 'checkbox-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof checkboxVariants> {
  label?: string;
  helperText?: string;
  errorText?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({
    className,
    variant,
    size,
    label,
    helperText,
    errorText,
    id,
    ...props
  }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
    const actualVariant = errorText ? 'error' : variant;
    const displayHelperText = errorText || helperText;

    return (
      <div className="checkbox-wrapper">
        <div className="checkbox-container">
          <input
            type="checkbox"
            className={cn(checkboxVariants({ variant: actualVariant, size }), className)}
            ref={ref}
            id={checkboxId}
            {...props}
          />
          {label && (
            <label htmlFor={checkboxId} className="checkbox-label">
              {label}
            </label>
          )}
        </div>
        {displayHelperText && (
          <span className={errorText ? 'input-error-text' : 'input-helper-text'}>
            {displayHelperText}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export { Checkbox, checkboxVariants };
