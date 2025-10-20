"use client";

import React, { useState, useRef, useEffect } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

// Dropdown variants
const dropdownContentVariants = cva(
  'fever-component fever-dropdown-content',
  {
    variants: {
      align: {
        start: 'fever-dropdown-align-start',
        center: 'fever-dropdown-align-center',
        end: 'fever-dropdown-align-end',
      },
      size: {
        sm: 'fever-dropdown-sm',
        default: 'fever-dropdown-default',
        lg: 'fever-dropdown-lg',
      },
    },
    defaultVariants: {
      align: 'start',
      size: 'default',
    },
  }
);

const dropdownItemVariants = cva(
  'fever-dropdown-item',
  {
    variants: {
      variant: {
        default: 'fever-dropdown-item-default',
        destructive: 'fever-dropdown-item-destructive',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

// Types
export interface DropdownProps {
  children: React.ReactNode;
}

export interface DropdownTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
}

export interface DropdownContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dropdownContentVariants> {
  children: React.ReactNode;
}

export interface DropdownItemProps
  extends React.HTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof dropdownItemVariants> {
  children: React.ReactNode;
  disabled?: boolean;
}

export interface DropdownLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface DropdownSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

// Context for sharing state
interface DropdownContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
}

const DropdownContext = React.createContext<DropdownContextValue | null>(null);

const useDropdownContext = () => {
  const context = React.useContext(DropdownContext);
  if (!context) {
    throw new Error('Dropdown components must be used within a Dropdown');
  }
  return context;
};

// Main Dropdown wrapper
export const Dropdown: React.FC<DropdownProps> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <DropdownContext.Provider value={{ open, setOpen, triggerRef }}>
      <div className="fever-dropdown-wrapper relative inline-block">
        {children}
      </div>
    </DropdownContext.Provider>
  );
};

// Dropdown Trigger
export const DropdownTrigger = React.forwardRef<HTMLButtonElement, DropdownTriggerProps>(
  ({ children, asChild, className, ...props }, ref) => {
    const { setOpen, triggerRef } = useDropdownContext();

    const handleClick = () => {
      setOpen((prev) => !prev);
    };

    // If asChild, clone the child and pass props
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<any>, {
        ref: triggerRef,
        onClick: handleClick,
        'aria-haspopup': 'true',
        'aria-expanded': useDropdownContext().open,
      });
    }

    return (
      <button
        ref={triggerRef}
        type="button"
        className={cn('fever-dropdown-trigger', className)}
        onClick={handleClick}
        aria-haspopup="true"
        aria-expanded={useDropdownContext().open}
        {...props}
      >
        {children}
      </button>
    );
  }
);

DropdownTrigger.displayName = 'DropdownTrigger';

// Dropdown Content
export const DropdownContent = React.forwardRef<HTMLDivElement, DropdownContentProps>(
  ({ children, className, align = 'start', size = 'default', ...props }, ref) => {
    const { open, setOpen, triggerRef } = useDropdownContext();
    const contentRef = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
      if (!open) return;

      const handleClickOutside = (event: MouseEvent) => {
        if (
          contentRef.current &&
          !contentRef.current.contains(event.target as Node) &&
          triggerRef.current &&
          !triggerRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [open, setOpen, triggerRef]);

    // Close on Escape key
    useEffect(() => {
      if (!open) return;

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setOpen(false);
          triggerRef.current?.focus();
        }
      };

      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [open, setOpen, triggerRef]);

    if (!open) return null;

    return (
      <div
        ref={contentRef}
        className={cn(dropdownContentVariants({ align, size }), className)}
        role="menu"
        aria-orientation="vertical"
        {...props}
      >
        {children}
      </div>
    );
  }
);

DropdownContent.displayName = 'DropdownContent';

// Dropdown Item
export const DropdownItem = React.forwardRef<HTMLButtonElement, DropdownItemProps>(
  ({ children, className, variant = 'default', disabled, onClick, ...props }, ref) => {
    const { setOpen } = useDropdownContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onClick?.(e);
      setOpen(false);
    };

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        className={cn(dropdownItemVariants({ variant }), disabled && 'opacity-50 cursor-not-allowed', className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    );
  }
);

DropdownItem.displayName = 'DropdownItem';

// Dropdown Label
export const DropdownLabel = React.forwardRef<HTMLDivElement, DropdownLabelProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('fever-dropdown-label', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

DropdownLabel.displayName = 'DropdownLabel';

// Dropdown Separator
export const DropdownSeparator = React.forwardRef<HTMLDivElement, DropdownSeparatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="separator"
        className={cn('fever-dropdown-separator', className)}
        {...props}
      />
    );
  }
);

DropdownSeparator.displayName = 'DropdownSeparator';

// Export all components
export {
  dropdownContentVariants,
  dropdownItemVariants,
};
