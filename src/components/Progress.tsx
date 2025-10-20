import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const progressVariants = cva(
  'fever-component fever-progress-track',
  {
    variants: {
      variant: {
        default: 'fever-progress-default',
        success: 'fever-progress-success',
        warning: 'fever-progress-warning',
        error: 'fever-progress-error',
      },
      size: {
        sm: 'fever-progress-sm',
        default: 'fever-progress-default-size',
        lg: 'fever-progress-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const progressBarVariants = cva(
  'fever-progress-bar fever-transition',
  {
    variants: {
      variant: {
        default: 'fever-progress-bar-default',
        success: 'fever-progress-bar-success',
        warning: 'fever-progress-bar-warning',
        error: 'fever-progress-bar-error',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface ProgressProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressVariants> {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  indeterminate?: boolean;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    value = 0,
    max = 100,
    label,
    showValue = false,
    indeterminate = false,
    ...props
  }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    const displayValue = Math.round(percentage);

    return (
      <div className="fever-progress-container">
        {(label || showValue) && (
          <div className="fever-progress-header">
            {label && (
              <span className="fever-progress-label">{label}</span>
            )}
            {showValue && (
              <span className="fever-progress-value">{displayValue}%</span>
            )}
          </div>
        )}
        <div
          ref={ref}
          className={cn(progressVariants({ variant, size, className }))}
          role="progressbar"
          aria-valuenow={indeterminate ? undefined : value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label}
          {...props}
        >
          <div
            className={cn(progressBarVariants({ variant }))}
            style={{
              width: indeterminate ? '100%' : `${percentage}%`,
              animationName: indeterminate ? 'fever-progress-indeterminate' : 'none',
            }}
          />
        </div>
      </div>
    );
  }
);

Progress.displayName = 'Progress';

export { Progress, progressVariants };