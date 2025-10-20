import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const buttonVariants = cva(
  'btn', // Base button class from UI validation
  {
    variants: {
      variant: {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        ghost: 'btn-ghost',
        destructive: 'btn-destructive',
        outline: 'btn-outline',
        light: 'btn-light',
        'ghost-light': 'btn-ghost-light',
        'outline-light': 'btn-outline-light',
      },
      size: {
        sm: 'btn-sm',
        default: '', // No additional class for default size
        lg: 'btn-lg',
        icon: 'btn-icon',
        'icon-sm': 'btn-icon-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

const LoadingSpinner = () => (
  <span className="loading-spinner"></span>
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <LoadingSpinner />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };