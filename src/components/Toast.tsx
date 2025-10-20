"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { CheckCircle, AlertTriangle, Info, X } from './Icons';
import '../styles/base.css';

const toastVariants = cva(
  'fever-component flex items-start gap-3 p-4 rounded-lg border-l-4 fever-transition fever-shadow-lg min-w-[320px] max-w-[480px] animate-in slide-in-from-top-5 fade-in',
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

export interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {
  id: string;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  dismissible?: boolean;
  duration?: number; // Auto-dismiss duration in milliseconds (0 = no auto-dismiss)
  onDismiss?: () => void;
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({
    className,
    variant = 'info',
    id,
    title,
    description,
    icon,
    dismissible = true,
    duration = 0,
    onDismiss,
    children,
    ...props
  }, ref) => {
    const displayIcon = icon !== undefined ? icon : getDefaultIcon(variant || 'info');

    // Auto-dismiss timer
    useEffect(() => {
      if (duration > 0 && onDismiss) {
        const timer = setTimeout(() => {
          onDismiss();
        }, duration);

        return () => clearTimeout(timer);
      }
    }, [duration, onDismiss]);

    // Get styles based on variant using internal CSS variables
    let toastStyle: React.CSSProperties = {};
    let iconStyle: React.CSSProperties = {};
    let titleStyle: React.CSSProperties = {};
    let contentStyle: React.CSSProperties = {};

    switch (variant) {
      case 'success':
        toastStyle = {
          backgroundColor: 'var(--fever-success)',
          borderLeftColor: 'var(--fever-success-text)',
        };
        iconStyle = { color: 'var(--fever-success-text)' };
        titleStyle = { color: 'var(--fever-success-text)' };
        contentStyle = { color: 'var(--fever-success-text)' };
        break;
      case 'warning':
        toastStyle = {
          backgroundColor: 'var(--fever-warning)',
          borderLeftColor: 'var(--fever-warning-text)',
        };
        iconStyle = { color: 'var(--fever-warning-text)' };
        titleStyle = { color: 'var(--fever-warning-text)' };
        contentStyle = { color: 'var(--fever-warning-text)' };
        break;
      case 'error':
        toastStyle = {
          backgroundColor: 'var(--fever-error)',
          borderLeftColor: 'var(--fever-error-text)',
        };
        iconStyle = { color: 'var(--fever-error-text)' };
        titleStyle = { color: 'var(--fever-error-text)' };
        contentStyle = { color: 'var(--fever-error-text)' };
        break;
      case 'info':
        toastStyle = {
          backgroundColor: 'var(--fever-info)',
          borderLeftColor: 'var(--fever-info-text)',
        };
        iconStyle = { color: 'var(--fever-info-text)' };
        titleStyle = { color: 'var(--fever-info-text)' };
        contentStyle = { color: 'var(--fever-info-text)' };
        break;
    }

    return (
      <div
        ref={ref}
        className={cn(toastVariants({ variant, className }))}
        style={toastStyle}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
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

Toast.displayName = 'Toast';

// Toast Manager Types
export interface ToastItem {
  id: string;
  variant?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  dismissible?: boolean;
  duration?: number;
}

interface ToastContextType {
  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, 'id'>) => string;
  removeToast: (id: string) => void;
  clearAll: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export interface ToastProviderProps {
  children: React.ReactNode;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  maxToasts?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  position = 'top-right',
  maxToasts = 5,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: ToastItem = { id, ...toast };

    setToasts((prev) => {
      const updated = [...prev, newToast];
      // Limit number of toasts
      if (updated.length > maxToasts) {
        return updated.slice(-maxToasts);
      }
      return updated;
    });

    return id;
  }, [maxToasts]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setToasts([]);
  }, []);

  // Position styles
  const getPositionStyles = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: 'fixed',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--fever-spacing-3)',
      pointerEvents: 'none',
    };

    switch (position) {
      case 'top-right':
        return { ...base, top: 'var(--fever-spacing-4)', right: 'var(--fever-spacing-4)' };
      case 'top-left':
        return { ...base, top: 'var(--fever-spacing-4)', left: 'var(--fever-spacing-4)' };
      case 'bottom-right':
        return { ...base, bottom: 'var(--fever-spacing-4)', right: 'var(--fever-spacing-4)', flexDirection: 'column-reverse' };
      case 'bottom-left':
        return { ...base, bottom: 'var(--fever-spacing-4)', left: 'var(--fever-spacing-4)', flexDirection: 'column-reverse' };
      case 'top-center':
        return { ...base, top: 'var(--fever-spacing-4)', left: '50%', transform: 'translateX(-50%)' };
      case 'bottom-center':
        return { ...base, bottom: 'var(--fever-spacing-4)', left: '50%', transform: 'translateX(-50%)', flexDirection: 'column-reverse' };
      default:
        return { ...base, top: 'var(--fever-spacing-4)', right: 'var(--fever-spacing-4)' };
    }
  };

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, clearAll }}>
      {children}
      {toasts.length > 0 && (
        <div style={getPositionStyles()}>
          {toasts.map((toast) => (
            <div key={toast.id} style={{ pointerEvents: 'auto' }}>
              <Toast
                {...toast}
                onDismiss={() => removeToast(toast.id)}
              />
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export { Toast, toastVariants };
