import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const inputVariants = cva(
  'input', // Base input class from UI validation
  {
    variants: {
      variant: {
        default: '',
        error: 'input-error',
        success: 'input-success',
      },
      hasIcon: {
        true: 'input-with-icon',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      hasIcon: false,
    },
  }
);

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {
  label?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({
    className,
    variant,
    hasIcon,
    label,
    helperText,
    errorText,
    successText,
    icon,
    id,
    ...props
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).slice(2, 11)}`;
    const hasIconClass = Boolean(icon);

    // Determine the actual variant based on error/success text
    const actualVariant = errorText ? 'error' : successText ? 'success' : variant;

    // Determine the helper text to show
    const displayHelperText = errorText || successText || helperText;

    // Get the helper text CSS class
    const getHelperTextClass = () => {
      if (errorText) return 'input-error-text';
      if (successText) return 'input-success-text';
      return 'input-helper-text'; // Default helper text styling
    };

    const helperTextId = `${inputId}-helper`;

    const inputElement = (
      <input
        className={cn(inputVariants({ variant: actualVariant, hasIcon: hasIconClass }), className)}
        ref={ref}
        id={inputId}
        aria-invalid={actualVariant === 'error' ? true : undefined}
        aria-describedby={displayHelperText ? helperTextId : undefined}
        {...props}
      />
    );

    const content = icon ? (
      <div className="input-group">
        <span className="input-icon">
          {icon}
        </span>
        {inputElement}
      </div>
    ) : (
      inputElement
    );

    return (
      <div>
        {label && (
          <label htmlFor={inputId} className="label">
            {label}
          </label>
        )}
        {content}
        {displayHelperText && (
          <span id={helperTextId} className={getHelperTextClass()}>
            {displayHelperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };