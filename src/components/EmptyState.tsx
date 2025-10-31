import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const emptyStateVariants = cva(
  'empty-state',
  {
    variants: {
      variant: {
        default: 'empty-state-default',
        bordered: 'empty-state-bordered',
        card: 'empty-state-card',
        subtle: 'empty-state-subtle',
      },
      size: {
        sm: 'empty-state-sm',
        default: '',
        lg: 'empty-state-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const iconVariants = cva(
  'empty-state-icon',
  {
    variants: {
      iconColor: {
        primary: 'empty-state-icon-primary',
        success: 'empty-state-icon-success',
        warning: 'empty-state-icon-warning',
        error: 'empty-state-icon-error',
        neutral: 'empty-state-icon-neutral',
      },
    },
    defaultVariants: {
      iconColor: 'neutral',
    },
  }
);

export interface EmptyStateProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof emptyStateVariants> {
  icon?: React.ReactNode;
  iconColor?: 'primary' | 'success' | 'warning' | 'error' | 'neutral';
  illustration?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      className,
      variant,
      size,
      icon,
      iconColor = 'neutral',
      illustration,
      title,
      description,
      action,
      secondaryAction,
      ...props
    },
    ref
  ) => {
    return (
      <div
        className={cn(emptyStateVariants({ variant, size }), className)}
        ref={ref}
        role="status"
        aria-live="polite"
        {...props}
      >
        {/* Illustration (if provided, takes precedence over icon) */}
        {illustration && (
          <div className="empty-state-illustration">{illustration}</div>
        )}

        {/* Icon (only shown if no illustration) */}
        {!illustration && icon && (
          <div className={cn(iconVariants({ iconColor }))} aria-hidden="true">
            {icon}
          </div>
        )}

        {/* Content */}
        <div className="empty-state-content">
          <h3 className="empty-state-title">{title}</h3>
          {description && (
            <p className="empty-state-description">{description}</p>
          )}

          {/* Actions */}
          {(action || secondaryAction) && (
            <div className="empty-state-actions">
              {action}
              {secondaryAction}
            </div>
          )}
        </div>
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';

export { EmptyState, emptyStateVariants };
