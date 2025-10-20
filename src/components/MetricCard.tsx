import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const metricCardVariants = cva(
  'fever-component fever-metric-card',
  {
    variants: {
      variant: {
        elevated: 'fever-metric-card-elevated',
        muted: 'fever-metric-card-muted',
        ghost: 'fever-metric-card-ghost',
      },
      size: {
        sm: 'fever-metric-card-sm',
        default: 'fever-metric-card-default',
        lg: 'fever-metric-card-lg',
      },
    },
    defaultVariants: {
      variant: 'elevated',
      size: 'default',
    },
  }
);

export interface MetricCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof metricCardVariants> {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ComponentType<{ className?: string }>;
  showTrendIcon?: boolean;
  description?: string;
  animated?: boolean;
  /**
   * Context hint for smarter color selection
   * - 'financial': Uses green for positive, red for negative (revenue, profit)
   * - 'performance': Uses green for positive, red for negative (speed, efficiency)
   * - 'error': Uses red for positive, green for negative (error rates, issues)
   * - 'neutral': Uses neutral colors regardless of trend
   */
  context?: 'financial' | 'performance' | 'error' | 'neutral';
}

const TrendIcon: React.FC<{ trend: 'up' | 'down' | 'neutral'; className?: string }> = ({
  trend,
  className
}) => {
  if (trend === 'neutral') return null;

  return (
    <svg
      className={cn('fever-metric-card-trend-icon', className)}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 14L12 9L17 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: trend === 'down' ? 'rotate(180deg)' : 'none',
          transformOrigin: 'center',
        }}
      />
    </svg>
  );
};

const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  ({
    className,
    variant = 'elevated',
    size = 'default',
    title,
    value,
    change,
    trend = 'neutral',
    icon: Icon,
    showTrendIcon = true,
    description,
    animated = true,
    context = 'financial',
    ...props
  }, ref) => {
    const getTrendClass = () => {
      // Handle neutral context or neutral trend
      if (context === 'neutral' || trend === 'neutral') {
        return 'fever-trend-neutral';
      }

      // For error metrics, invert the colors (up = bad, down = good)
      if (context === 'error') {
        switch (trend) {
          case 'up':
            return 'fever-trend-negative'; // Up errors = bad (red)
          case 'down':
            return 'fever-trend-positive'; // Down errors = good (green)
          default:
            return 'fever-trend-neutral';
        }
      }

      // For financial/performance contexts (default behavior)
      switch (trend) {
        case 'up':
          return 'fever-trend-positive'; // Up = good (green)
        case 'down':
          return 'fever-trend-negative'; // Down = bad (red)
        default:
          return 'fever-trend-neutral';
      }
    };

    return (
      <div
        ref={ref}
        className={cn(metricCardVariants({ variant, size }), className)}
        {...props}
      >
        {/* Header with title and icon */}
        <div className="fever-metric-card-header">
          <div className="fever-metric-card-title">{title}</div>
          <div className="fever-metric-card-icon-container">
            {Icon && <Icon className="fever-metric-card-icon" />}
            {showTrendIcon && change && trend !== 'neutral' && (
              <TrendIcon
                trend={trend}
                className={cn("fever-metric-card-trend-arrow", getTrendClass())}
              />
            )}
          </div>
        </div>

        {/* Main value */}
        <div className="fever-metric-card-value">{value}</div>

        {/* Change and description */}
        {(change || description) && (
          <div className="fever-metric-card-footer">
            {change && (
              <div
                className={cn("fever-metric-card-change", getTrendClass())}
              >
                {change}
              </div>
            )}
            {description && (
              <div className="fever-metric-card-description">
                {description}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

MetricCard.displayName = 'MetricCard';

export { MetricCard, metricCardVariants };