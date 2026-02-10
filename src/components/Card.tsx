import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const cardVariants = cva(
  'fever-component rounded-3xl fever-transition overflow-hidden',
  {
    variants: {
      variant: {
        elevated: '',
        overlay: '',
        muted: '',
        ghost: '',
        gray: '',
      },
      padding: {
        none: '',
        sm: 'p-4',
        default: 'p-6',
        lg: 'p-8',
      },
      hover: {
        none: 'fever-hover-none',
        shadow: 'fever-hover-shadow',
        lift: 'fever-hover-lift',
      },
    },
    defaultVariants: {
      variant: 'elevated',
      padding: 'default',
      hover: 'none',
    },
  }
);

const cardHeaderVariants = cva(
  'fever-component',
  {
    variants: {
      variant: {
        default: 'p-4',
        simple: 'p-4 pb-2',
        accent: 'p-4',
        rounded: 'p-4',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const cardContentVariants = cva(
  'fever-component',
  {
    variants: {
      padding: {
        none: '',
        sm: 'p-4',
        default: 'p-4',
        lg: 'p-6',
      },
    },
    defaultVariants: {
      padding: 'default',
    },
  }
);

const cardFooterVariants = cva(
  'fever-component',
  {
    variants: {
      variant: {
        default: 'p-4',
        actions: 'px-4 pb-4 pt-0',
        simple: 'p-4 pt-2',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

export interface CardHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardHeaderVariants> {}

export interface CardContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardContentVariants> {}

export interface CardFooterProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardFooterVariants> {}

export interface CardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement> {}

export interface CardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, hover, children, style, ...props }, ref) => {
    // Define styles based on variant using internal CSS variables
    const getVariantStyles = (): React.CSSProperties => {
      const baseStyles: React.CSSProperties = {};

      switch (variant) {
        case 'elevated':
          baseStyles.backgroundColor = 'var(--fever-background)';
          baseStyles.border = `1px solid var(--fever-border-subtle)`;
          // Only set boxShadow if no hover effect is applied
          if (hover === 'none' || !hover) {
            baseStyles.boxShadow = 'var(--fever-shadow)';
          }
          break;
        case 'overlay':
          baseStyles.backgroundColor = 'var(--fever-background)';
          baseStyles.border = `1px solid var(--fever-border)`;
          if (hover === 'none' || !hover) {
            baseStyles.boxShadow = 'var(--fever-shadow-md)';
          }
          break;
        case 'muted':
          baseStyles.backgroundColor = 'var(--fever-background-subtle)';
          baseStyles.color = 'var(--fever-text-secondary)';
          break;
        case 'ghost':
          baseStyles.backgroundColor = 'transparent';
          break;
        case 'gray':
          // Fixed dark gray background (gray-600) that stays consistent in both themes
          baseStyles.backgroundColor = 'var(--fever-gray-600)';
          baseStyles.border = `1px solid var(--fever-gray-600-border)`;
          if (hover === 'none' || !hover) {
            baseStyles.boxShadow = 'var(--fever-shadow)';
          }
          break;
        default:
          baseStyles.backgroundColor = 'var(--fever-background)';
          baseStyles.border = `1px solid var(--fever-border-subtle)`;
          if (hover === 'none' || !hover) {
            baseStyles.boxShadow = 'var(--fever-shadow)';
          }
          break;
      }

      return baseStyles;
    };

    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, padding, hover, className }))}
        style={{
          ...getVariantStyles(),
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, variant, children, style, ...props }, ref) => {
    const getHeaderStyles = (): React.CSSProperties => {
      const baseStyles: React.CSSProperties = {
        borderBottom: variant === 'simple' ? 'none' : `1px solid var(--fever-border-subtle)`,
      };

      switch (variant) {
        case 'default':
          return {
            ...baseStyles,
            backgroundColor: 'var(--fever-background-subtle)',
          };
        case 'simple':
          return {
            ...baseStyles,
          };
        case 'accent':
          return {
            ...baseStyles,
            backgroundColor: 'var(--fever-accent-selected)',
          };
        case 'rounded':
          return {
            ...baseStyles,
            backgroundColor: 'var(--fever-background-subtle)',
            borderTopLeftRadius: 'var(--fever-radius-3xl)',
            borderTopRightRadius: 'var(--fever-radius-3xl)',
            borderBottomLeftRadius: 'var(--fever-radius-3xl)',
            borderBottomRightRadius: 'var(--fever-radius-3xl)',
          };
        default:
          return {
            ...baseStyles,
            backgroundColor: 'var(--fever-background-subtle)',
          };
      }
    };

    return (
      <div
        ref={ref}
        className={cn(cardHeaderVariants({ variant, className }))}
        style={{
          ...getHeaderStyles(),
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, padding, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardContentVariants({ padding, className }))}
        {...props}
      >
        {children}
      </div>
    );
  }
);

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, variant, children, style, ...props }, ref) => {
    const getFooterStyles = (): React.CSSProperties => {
      const baseStyles: React.CSSProperties = {
        borderTop: `1px solid var(--fever-border-subtle)`,
      };

      switch (variant) {
        case 'default':
          return baseStyles;
        case 'actions':
          return {
            ...baseStyles,
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--fever-spacing-2)',
          };
        case 'simple':
          return {
            borderTop: 'none',
          };
        default:
          return baseStyles;
      }
    };

    return (
      <div
        ref={ref}
        className={cn(cardFooterVariants({ variant, className }))}
        style={{
          ...getFooterStyles(),
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

const CardTitle = React.forwardRef<HTMLParagraphElement, CardTitleProps>(
  ({ className, children, style, ...props }, ref) => {
    return (
      <h5
        ref={ref}
        className={cn('fever-component fever-card-title', className)}
        style={{
          fontSize: 'var(--fever-text-base)',
          fontWeight: 'var(--fever-font-bold)',
          lineHeight: 'var(--fever-leading-normal)',
          color: 'var(--fever-text)',
          marginBottom: '0.5rem',
          ...style,
        }}
        {...props}
      >
        {children}
      </h5>
    );
  }
);

const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, children, style, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn('fever-component text-[var(--fever-text-secondary)]', className)}
        style={{
          fontSize: 'var(--fever-text-sm)',
          fontWeight: 'var(--fever-font-normal)',
          lineHeight: 'var(--fever-leading-normal)',
          ...style,
        }}
        {...props}
      >
        {children}
      </p>
    );
  }
);

Card.displayName = 'Card';
CardHeader.displayName = 'CardHeader';
CardContent.displayName = 'CardContent';
CardFooter.displayName = 'CardFooter';
CardTitle.displayName = 'CardTitle';
CardDescription.displayName = 'CardDescription';

export {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
  cardVariants,
};