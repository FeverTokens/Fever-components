import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { CheckCircle, AlertTriangle, Info, X } from './Icons';
import '../styles/base.css';

const alertVariants = cva(
  'fever-component flex items-start gap-3 p-4 rounded-lg border-l-4 fever-transition',
  {
    variants: {
      variant: {
        success: [],
        warning: [],
        error: [],
        info: [],
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

const getDefaultIcon = (variant: string) => {
  switch (variant) {
    case 'success':
      return <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />;
    case 'error':
      return <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />;
    case 'info':
      return <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />;
    default:
      return <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />;
  }
};

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({
    className,
    variant = 'info',
    title,
    description,
    icon,
    dismissible = false,
    onDismiss,
    children,
    ...props
  }, ref) => {
    const displayIcon = icon !== undefined ? icon : getDefaultIcon(variant || 'info');

    // Get styles based on variant using internal CSS variables
    let alertStyle: React.CSSProperties = {};
    let iconStyle: React.CSSProperties = {};
    let titleStyle: React.CSSProperties = {};
    let contentStyle: React.CSSProperties = {};

    switch (variant) {
      case 'success':
        alertStyle = {
          backgroundColor: 'var(--fever-success)',
          borderLeftColor: 'var(--fever-success-text)',
          boxShadow: 'var(--fever-shadow-sm)',
        };
        iconStyle = { color: 'var(--fever-success-text)' };
        titleStyle = { color: 'var(--fever-success-text)' };
        contentStyle = { color: 'var(--fever-success-text)' };
        break;
      case 'warning':
        alertStyle = {
          backgroundColor: 'var(--fever-warning)',
          borderLeftColor: 'var(--fever-warning-text)',
          boxShadow: 'var(--fever-shadow-sm)',
        };
        iconStyle = { color: 'var(--fever-warning-text)' };
        titleStyle = { color: 'var(--fever-warning-text)' };
        contentStyle = { color: 'var(--fever-warning-text)' };
        break;
      case 'error':
        alertStyle = {
          backgroundColor: 'var(--fever-error)',
          borderLeftColor: 'var(--fever-error-text)',
          boxShadow: 'var(--fever-shadow-sm)',
        };
        iconStyle = { color: 'var(--fever-error-text)' };
        titleStyle = { color: 'var(--fever-error-text)' };
        contentStyle = { color: 'var(--fever-error-text)' };
        break;
      case 'info':
        alertStyle = {
          backgroundColor: 'var(--fever-info)',
          borderLeftColor: 'var(--fever-info-text)',
          boxShadow: 'var(--fever-shadow-sm)',
        };
        iconStyle = { color: 'var(--fever-info-text)' };
        titleStyle = { color: 'var(--fever-info-text)' };
        contentStyle = { color: 'var(--fever-info-text)' };
        break;
    }

    return (
      <div
        ref={ref}
        className={cn(alertVariants({ variant, className }))}
        style={alertStyle}
        {...props}
      >
        {displayIcon && (
          <div style={iconStyle}>
            {displayIcon}
          </div>
        )}
        <div className="flex-1">
          {title && (
            <div
              style={{
                ...titleStyle,
                fontSize: 'var(--fever-text-sm)',
                fontWeight: 'var(--fever-font-medium)',
                lineHeight: 'var(--fever-leading-normal)',
              }}
            >
              {title}
            </div>
          )}
          {(description || children) && (
            <div
              style={{
                ...contentStyle,
                fontSize: 'var(--fever-text-xs)',
                fontWeight: 'var(--fever-font-normal)',
                lineHeight: 'var(--fever-leading-normal)',
                marginTop: title ? 'var(--fever-spacing-1)' : '0',
              }}
            >
              {description || children}
            </div>
          )}
        </div>
        {dismissible && (
          <button
            onClick={onDismiss}
            className="p-1 rounded hover:scale-110 fever-transition fever-focus-ring"
            style={{
              background: 'transparent',
              border: 'none',
              color: titleStyle.color,
            }}
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = 'Alert';

export { Alert, alertVariants };