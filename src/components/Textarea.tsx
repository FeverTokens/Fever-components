import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';

const textareaVariants = cva(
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

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  label?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({
    className,
    variant,
    label,
    helperText,
    errorText,
    successText,
    id,
    ...props
  }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).slice(2, 11)}`;
    const helperTextId = `${textareaId}-helper`;

    // Determine the actual variant based on error/success text
    const actualVariant = errorText ? 'error' : successText ? 'success' : variant;

    // Determine the helper text to show
    const displayHelperText = errorText || successText || helperText;

    return (
      <div className="space-y-1">
        {label && (
          <label htmlFor={textareaId} className="label">
            {label}
          </label>
        )}
        <textarea
          className={cn(textareaVariants({ variant: actualVariant, className }))}
          ref={ref}
          id={textareaId}
          aria-invalid={actualVariant === 'error' ? true : undefined}
          aria-describedby={displayHelperText ? helperTextId : undefined}
          {...props}
        />
        {displayHelperText && (
          <span
            id={helperTextId}
            className={cn(
              errorText ? 'input-error-text' :
              successText ? 'input-success-text' :
              'text-caption text-secondary'
            )}
          >
            {displayHelperText}
          </span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Textarea, textareaVariants };