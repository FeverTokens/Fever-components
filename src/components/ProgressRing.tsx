import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const progressRingVariants = cva(
  'fever-component fever-progress-ring',
  {
    variants: {
      variant: {
        default: 'fever-progress-ring-default',
        success: 'fever-progress-ring-success',
        warning: 'fever-progress-ring-warning',
        error: 'fever-progress-ring-error',
      },
      size: {
        sm: 'fever-progress-ring-sm',
        default: 'fever-progress-ring-default-size',
        lg: 'fever-progress-ring-lg',
        xl: 'fever-progress-ring-xl',
      },
      thickness: {
        thin: 'fever-progress-ring-thin',
        default: 'fever-progress-ring-thickness-default',
        thick: 'fever-progress-ring-thick',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      thickness: 'default',
    },
  }
);

export interface ProgressRingProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressRingVariants> {
  value?: number;
  max?: number;
  showValue?: boolean;
  label?: string;
  strokeLinecap?: 'round' | 'square' | 'butt';
  animated?: boolean;
  children?: React.ReactNode;
}

const ProgressRing = React.forwardRef<HTMLDivElement, ProgressRingProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    thickness = 'default',
    value = 0,
    max = 100,
    showValue = true,
    label,
    strokeLinecap = 'round',
    animated = true,
    children,
    ...props
  }, ref) => {
    // Calculate percentage
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    // SVG circle calculations
    const radius = 15.9155; // Standard radius for 36x36 viewBox
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = `${(percentage / 100) * circumference}, ${circumference}`;

    // Size configurations
    const sizeConfig = {
      sm: { size: 'w-16 h-16', viewBox: '0 0 36 36' },
      default: { size: 'w-32 h-32', viewBox: '0 0 36 36' },
      lg: { size: 'w-40 h-40', viewBox: '0 0 36 36' },
      xl: { size: 'w-48 h-48', viewBox: '0 0 36 36' },
    };

    const currentSize = sizeConfig[size] || sizeConfig.default;
    const path = `M18 2.0845 a ${radius} ${radius} 0 0 1 0 31.831 a ${radius} ${radius} 0 0 1 0 -31.831`;

    return (
      <div
        ref={ref}
        className={cn(progressRingVariants({ variant, size, thickness }), className)}
        {...props}
      >
        <div className="fever-progress-ring-container">
          <svg
            className={cn('fever-progress-ring-svg', currentSize.size)}
            viewBox={currentSize.viewBox}
          >
            {/* Background circle */}
            <path
              className="fever-progress-ring-track"
              d={path}
              fill="none"
              strokeLinecap={strokeLinecap}
            />

            {/* Progress circle */}
            <path
              className={cn(
                'fever-progress-ring-progress',
                animated && 'fever-progress-ring-animated'
              )}
              d={path}
              fill="none"
              strokeDasharray={strokeDasharray}
              strokeLinecap={strokeLinecap}
            />
          </svg>

          {/* Center content */}
          <div className="fever-progress-ring-content">
            {children ? (
              children
            ) : (
              <>
                {showValue && (
                  <span className="fever-progress-ring-value">
                    {Math.round(percentage)}%
                  </span>
                )}
                {label && (
                  <span className="fever-progress-ring-label">
                    {label}
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    );
  }
);

ProgressRing.displayName = 'ProgressRing';

export { ProgressRing, progressRingVariants };