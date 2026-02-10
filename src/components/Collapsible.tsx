"use client";

import React, { createContext, useContext, useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

// Collapsible Context
interface CollapsibleContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  disabled?: boolean;
}

const CollapsibleContext = createContext<CollapsibleContextValue | undefined>(undefined);

const useCollapsibleContext = () => {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error('Collapsible components must be used within a Collapsible');
  }
  return context;
};

// Collapsible Root Component
const collapsibleVariants = cva(
  'fever-collapsible',
  {
    variants: {
      variant: {
        default: '',
        bordered: 'border border-[var(--fever-border-subtle)] rounded-lg p-4',
        filled: 'bg-[var(--fever-background-subtle)] rounded-lg p-4',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface CollapsibleProps extends VariantProps<typeof collapsibleVariants> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Collapsible: React.FC<CollapsibleProps> = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  variant,
  children,
  className,
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = (newOpen: boolean) => {
    if (disabled) return;

    if (!isControlled) {
      setUncontrolledOpen(newOpen);
    }
    onOpenChange?.(newOpen);
  };

  return (
    <CollapsibleContext.Provider value={{ open, onOpenChange: handleOpenChange, disabled }}>
      <div className={cn(collapsibleVariants({ variant }), className)}>
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
};

// Collapsible Trigger
const collapsibleTriggerVariants = cva(
  'fever-collapsible-trigger',
  {
    variants: {
      variant: {
        default: '',
        ghost: 'hover:bg-[var(--fever-background-muted)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface CollapsibleTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof collapsibleTriggerVariants> {
  asChild?: boolean;
}

export const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  ({ asChild = false, children, className, variant, onClick, ...props }, ref) => {
    const { open, onOpenChange, disabled } = useCollapsibleContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onOpenChange(!open);
      onClick?.(e);
    };

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(
        children as React.ReactElement<{
          onClick?: React.MouseEventHandler<HTMLButtonElement>;
          'aria-expanded'?: boolean;
          'data-state'?: string;
          disabled?: boolean;
        }>,
        {
          onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
            handleClick(e);
            (children as React.ReactElement<{ onClick?: React.MouseEventHandler<HTMLButtonElement> }>).props.onClick?.(e);
          },
          'aria-expanded': open,
          'data-state': open ? 'open' : 'closed',
          disabled,
        }
      );
    }

    return (
      <button
        ref={ref}
        type="button"
        onClick={handleClick}
        className={cn(collapsibleTriggerVariants({ variant }), className)}
        aria-expanded={open}
        data-state={open ? 'open' : 'closed'}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

CollapsibleTrigger.displayName = 'CollapsibleTrigger';

// Collapsible Content
const collapsibleContentVariants = cva(
  'fever-collapsible-content overflow-hidden transition-all',
  {
    variants: {
      animation: {
        default: 'duration-200',
        smooth: 'duration-300 ease-in-out',
        fast: 'duration-150',
        instant: 'duration-0',
      },
    },
    defaultVariants: {
      animation: 'default',
    },
  }
);

export interface CollapsibleContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof collapsibleContentVariants> {
  forceMount?: boolean;
}

export const CollapsibleContent = React.forwardRef<HTMLDivElement, CollapsibleContentProps>(
  ({ className, animation, forceMount = false, children, ...props }, ref) => {
    const { open } = useCollapsibleContext();
    const contentRef = React.useRef<HTMLDivElement>(null);

    if (!open && !forceMount) {
      return null;
    }

    return (
      <div
        ref={ref}
        data-state={open ? 'open' : 'closed'}
        className={cn(
          collapsibleContentVariants({ animation }),
          !open && 'h-0 opacity-0',
          open && 'h-auto opacity-100',
          className
        )}
        {...props}
      >
        <div ref={contentRef}>
          {children}
        </div>
      </div>
    );
  }
);

CollapsibleContent.displayName = 'CollapsibleContent';
