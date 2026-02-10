import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { X } from './Icons';
import '../styles/base.css';

const badgeVariants = cva(
  [
    'fever-component inline-flex items-center justify-center font-medium fever-transition cursor-default text-center',
    'shadow-sm hover:shadow-md hover:scale-105',
  ],
  {
    variants: {
      variant: {
        success: [],
        warning: [],
        error: [],
        neutral: [],
        primary: [],
      },
      size: {
        sm: [
          'px-2 py-1 rounded-full',
        ],
        default: [
          'px-4 py-2 rounded-full',
        ],
        count: [
          'justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full',
        ],
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

const dotVariants = cva(
  'rounded-full mr-2',
  {
    variants: {
      variant: {
        success: '',
        warning: '',
        error: '',
        neutral: '',
        primary: '',
      },
      size: {
        sm: 'w-1.5 h-1.5',
        default: 'w-2 h-2',
        count: 'hidden', // No dot for count badges
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /**
   * Whether to show a status dot indicator
   */
  showDot?: boolean;
  /**
   * Whether the badge is removable (shows X button)
   */
  removable?: boolean;
  /**
   * Callback when the remove button is clicked
   */
  onRemove?: () => void;
  /**
   * Content for count badges
   */
  count?: string | number;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({
    className,
    variant,
    size,
    showDot = false,
    removable = false,
    onRemove,
    count,
    children,
    ...props
  }, ref) => {
    // For count badges, override some props
    if (size === 'count') {
      showDot = false;
      removable = false;
      children = count || children;
    }

    // Handle background and text colors using our internal CSS variables
    let style: React.CSSProperties = {};

    if (size === 'count') {
      // Count badges use primary colors
      style = {
        backgroundColor: 'var(--fever-primary)',
        color: 'var(--fever-primary-foreground)',
        fontSize: 'var(--fever-text-xs)',
        fontWeight: 'var(--fever-font-medium)',
      };
    } else {
      // Status badges use CSS custom properties for colors
      switch (variant) {
        case 'success':
          style = {
            backgroundColor: 'color-mix(in srgb, var(--fever-success) 15%, transparent)',
            color: 'var(--fever-success)',
            fontSize: 'var(--fever-text-xs)',
            fontWeight: 'var(--fever-font-medium)',
            border: '1px solid color-mix(in srgb, var(--fever-success) 30%, transparent)',
          };
          break;
        case 'warning':
          style = {
            backgroundColor: 'color-mix(in srgb, var(--fever-warning) 15%, transparent)',
            color: 'var(--fever-warning-text)',
            fontSize: 'var(--fever-text-xs)',
            fontWeight: 'var(--fever-font-medium)',
            border: '1px solid color-mix(in srgb, var(--fever-warning) 30%, transparent)',
          };
          break;
        case 'error':
          style = {
            backgroundColor: 'color-mix(in srgb, var(--fever-error) 15%, transparent)',
            color: 'var(--fever-error)',
            fontSize: 'var(--fever-text-xs)',
            fontWeight: 'var(--fever-font-medium)',
            border: '1px solid color-mix(in srgb, var(--fever-error) 30%, transparent)',
          };
          break;
        case 'neutral':
          style = {
            backgroundColor: 'var(--fever-background-subtle)',
            color: 'var(--fever-text-secondary)',
            fontSize: 'var(--fever-text-xs)',
            fontWeight: 'var(--fever-font-medium)',
            border: '1px solid var(--fever-border)',
          };
          break;
        case 'primary':
          style = {
            backgroundColor: 'color-mix(in srgb, var(--fever-primary) 15%, transparent)',
            color: 'var(--fever-primary)',
            fontSize: 'var(--fever-text-xs)',
            fontWeight: 'var(--fever-font-bold)',
            border: '1px solid color-mix(in srgb, var(--fever-primary) 30%, transparent)',
          };
          break;
      }
    }

    return (
      <span
        className={cn(badgeVariants({ variant, size, className }))}
        style={style}
        ref={ref}
        {...props}
      >
        {showDot && size !== 'count' && (
          <div
            className={cn(dotVariants({ variant, size }))}
            style={{
              backgroundColor: variant === 'success' ? 'var(--fever-success-text)' :
                             variant === 'warning' ? 'var(--fever-warning-text)' :
                             variant === 'error' ? 'var(--fever-error-text)' :
                             variant === 'neutral' ? 'var(--fever-text-tertiary)' :
                             'var(--fever-primary)'
            }}
          />
        )}
        {children}
        {removable && (
          <button
            className="ml-1 p-0.5 rounded-full hover:scale-110 fever-transition"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'inherit',
            }}
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge, badgeVariants };