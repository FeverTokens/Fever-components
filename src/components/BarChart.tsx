import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const barChartVariants = cva(
  'fever-component fever-bar-chart',
  {
    variants: {
      variant: {
        default: 'fever-bar-chart-default',
        success: 'fever-bar-chart-success',
        warning: 'fever-bar-chart-warning',
        error: 'fever-bar-chart-error',
        mixed: 'fever-bar-chart-mixed',
      },
      size: {
        sm: 'fever-bar-chart-sm',
        default: 'fever-bar-chart-default-size',
        lg: 'fever-bar-chart-lg',
      },
      orientation: {
        horizontal: 'fever-bar-chart-horizontal',
        vertical: 'fever-bar-chart-vertical',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      orientation: 'horizontal',
    },
  }
);

export interface BarChartData {
  label: string;
  value: number;
  max?: number;
  variant?: 'default' | 'success' | 'warning' | 'error';
  leftLabel?: string;
  rightLabel?: string;
  color?: string;
}

export interface BarChartProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof barChartVariants> {
  data: BarChartData[];
  animated?: boolean;
  showLabels?: boolean;
  showValues?: boolean;
  maxValue?: number;
  height?: number;
  spacing?: 'tight' | 'default' | 'loose';
}

const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    orientation = 'horizontal',
    data,
    animated = true,
    showLabels = true,
    showValues = true,
    maxValue,
    height,
    spacing = 'default',
    ...props
  }, ref) => {
    // Calculate max value if not provided
    const calculatedMaxValue = maxValue || Math.max(...data.map(item => item.max || item.value));

    // Get bar variant class
    const getBarVariant = (item: BarChartData, defaultVariant: string) => {
      if (variant === 'mixed' && item.variant) {
        return `fever-bar-chart-bar-${item.variant}`;
      }
      return `fever-bar-chart-bar-${defaultVariant}`;
    };

    // Calculate percentage for each bar
    const getPercentage = (item: BarChartData) => {
      const max = item.max || calculatedMaxValue;
      return Math.min(Math.max((item.value / max) * 100, 0), 100);
    };

    return (
      <div
        ref={ref}
        className={cn(barChartVariants({ variant, size, orientation }), className)}
        style={{ height: height ? `${height}px` : undefined }}
        {...props}
      >
        <div className={cn('fever-bar-chart-container', `fever-bar-chart-spacing-${spacing}`)}>
          {data.map((item, index) => {
            const percentage = getPercentage(item);

            return (
              <div key={index} className="fever-bar-chart-item">
                {/* Left Label */}
                {showLabels && (item.leftLabel || item.label) && (
                  <div className="fever-bar-chart-left-label">
                    {item.leftLabel || item.label}
                  </div>
                )}

                {/* Bar Container */}
                <div className="fever-bar-chart-bar-container">
                  <div
                    className={cn(
                      'fever-bar-chart-bar',
                      getBarVariant(item, variant)
                    )}
                    style={{
                      width: animated ? '0%' : `${percentage}%`,
                      backgroundColor: item.color,
                      ...(animated && {
                        animation: `fever-bar-chart-grow 0.8s ease-out ${index * 100}ms forwards`,
                        '--target-width': `${percentage}%`,
                      }),
                    }}
                  />
                </div>

                {/* Right Label/Value */}
                {showValues && (item.rightLabel || showLabels) && (
                  <div className="fever-bar-chart-right-label">
                    {item.rightLabel || (showValues ? `${item.value}` : '')}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

BarChart.displayName = 'BarChart';

export { BarChart, barChartVariants };