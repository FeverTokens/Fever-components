import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const skeletonVariants = cva(
  'fever-component fever-skeleton',
  {
    variants: {
      variant: {
        default: 'fever-skeleton-default',
        text: 'fever-skeleton-text',
        circular: 'fever-skeleton-circular',
        rectangular: 'fever-skeleton-rectangular',
      },
      animation: {
        pulse: 'fever-skeleton-pulse',
        wave: 'fever-skeleton-wave',
        none: 'fever-skeleton-no-animation',
      },
    },
    defaultVariants: {
      variant: 'default',
      animation: 'pulse',
    },
  }
);

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  width?: string | number;
  height?: string | number;
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({
    className,
    variant = 'default',
    animation = 'pulse',
    width,
    height,
    style,
    ...props
  }, ref) => {
    const skeletonStyle = {
      ...style,
      ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
      ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
    };

    return (
      <div
        ref={ref}
        className={cn(skeletonVariants({ variant, animation, className }))}
        style={skeletonStyle}
        aria-busy="true"
        aria-live="polite"
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

export { Skeleton, skeletonVariants };
