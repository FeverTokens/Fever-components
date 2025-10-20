import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const spinnerVariants = cva(
  'fever-component fever-spinner',
  {
    variants: {
      variant: {
        default: 'fever-spinner-default',
        success: 'fever-spinner-success',
        warning: 'fever-spinner-warning',
        error: 'fever-spinner-error',
      },
      size: {
        xs: 'fever-spinner-xs',
        sm: 'fever-spinner-sm',
        default: 'fever-spinner-default-size',
        lg: 'fever-spinner-lg',
        xl: 'fever-spinner-xl',
      },
      speed: {
        slow: 'fever-spinner-slow',
        default: 'fever-spinner-speed-default',
        fast: 'fever-spinner-fast',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      speed: 'default',
    },
  }
);

export interface SpinnerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof spinnerVariants> {
  label?: string;
  showLabel?: boolean;
}

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    speed = 'default',
    label,
    showLabel = false,
    ...props
  }, ref) => {
    return (
      <div className="fever-spinner-container">
        {(label && showLabel) && (
          <div className="fever-spinner-label">
            {label}
          </div>
        )}
        <div
          ref={ref}
          className={cn(spinnerVariants({ variant, size, speed, className }))}
          role="status"
          aria-label={label || 'Loading'}
          {...props}
        >
          <span className="fever-spinner-sr-only">Loading...</span>
        </div>
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';

export { Spinner, spinnerVariants };