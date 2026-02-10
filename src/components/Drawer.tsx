"use client";

import React, { useEffect, useRef, createContext, useContext } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { X } from './Icons';
import '../styles/base.css';

// Context for sharing close function with child components
const DrawerContext = createContext<{
  onClose: () => void;
} | null>(null);

const useDrawerContext = () => {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error('Drawer components must be used within a Drawer');
  }
  return context;
};

const drawerVariants = cva(
  'fever-component fever-drawer',
  {
    variants: {
      direction: {
        left: 'fever-drawer-left',
        right: 'fever-drawer-right',
        top: 'fever-drawer-top',
        bottom: 'fever-drawer-bottom',
      },
      size: {
        sm: 'fever-drawer-sm',
        default: 'fever-drawer-default',
        lg: 'fever-drawer-lg',
        xl: 'fever-drawer-xl',
        full: 'fever-drawer-full',
      },
    },
    defaultVariants: {
      direction: 'right',
      size: 'default',
    },
  }
);

export interface DrawerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof drawerVariants> {
  // Core functionality
  open: boolean;
  onOpenChange?: (open: boolean) => void;

  // Children
  children?: React.ReactNode;

  // Behavior
  closeOnOverlayClick?: boolean;
  closeOnEscapeKey?: boolean;
}

export interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  showCloseButton?: boolean;
  onClose?: () => void;
}

export interface DrawerTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children?: React.ReactNode;
}

export interface DrawerDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children?: React.ReactNode;
}

export interface DrawerCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const Drawer = React.forwardRef<HTMLDivElement, DrawerProps>(
  ({
    className,
    direction = 'right',
    size = 'default',
    open = false,
    onOpenChange,
    children,
    closeOnOverlayClick = true,
    closeOnEscapeKey = true,
    ...props
  }, ref) => {
    const overlayRef = useRef<HTMLDivElement>(null);

    // Handle close
    const handleClose = () => {
      if (onOpenChange) {
        onOpenChange(false);
      }
    };

    // Handle escape key
    useEffect(() => {
      if (!open || !closeOnEscapeKey) return;

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleClose();
        }
      };

      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [open, closeOnEscapeKey]);

    // Handle body scroll lock
    useEffect(() => {
      if (open) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }

      return () => {
        document.body.style.overflow = '';
      };
    }, [open]);

    // Handle overlay click
    const handleOverlayClick = (e: React.MouseEvent) => {
      if (closeOnOverlayClick && e.target === overlayRef.current) {
        handleClose();
      }
    };

    if (!open) return null;

    return (
      <DrawerContext.Provider value={{ onClose: handleClose }}>
        <div
          className="fever-drawer-overlay"
          ref={overlayRef}
          onClick={handleOverlayClick}
          data-state={open ? 'open' : 'closed'}
        >
          <div
            ref={ref}
            className={cn(drawerVariants({ direction, size }), className)}
            role="dialog"
            aria-modal="true"
            data-state={open ? 'open' : 'closed'}
            data-vaul-drawer-direction={direction}
            {...props}
          >
            {children}
          </div>
        </div>
      </DrawerContext.Provider>
    );
  }
);

Drawer.displayName = 'Drawer';

const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('fever-drawer-content', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

DrawerContent.displayName = 'DrawerContent';

const DrawerHeader = React.forwardRef<HTMLDivElement, DrawerHeaderProps>(
  ({ className, children, showCloseButton = true, onClose, ...props }, ref) => {
    const context = useDrawerContext();
    const handleClose = onClose || context.onClose;

    return (
      <div
        ref={ref}
        className={cn('fever-drawer-header', className)}
        {...props}
      >
        {children}
        {showCloseButton && (
          <button
            type="button"
            className="fever-drawer-close"
            onClick={handleClose}
            aria-label="Close drawer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);

DrawerHeader.displayName = 'DrawerHeader';

const DrawerTitle = React.forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h2
        ref={ref}
        className={cn('fever-drawer-title', className)}
        {...props}
      >
        {children}
      </h2>
    );
  }
);

DrawerTitle.displayName = 'DrawerTitle';

const DrawerDescription = React.forwardRef<HTMLParagraphElement, DrawerDescriptionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn('fever-drawer-description', className)}
        {...props}
      >
        {children}
      </p>
    );
  }
);

DrawerDescription.displayName = 'DrawerDescription';

const DrawerClose = React.forwardRef<HTMLButtonElement, DrawerCloseProps>(
  ({ className, children, asChild = false, onClick, ...props }, ref) => {
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(
        children as React.ReactElement<{ onClick?: React.MouseEventHandler<HTMLButtonElement> }>,
        {
          onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
            if (onClick) onClick(e);
            (children as React.ReactElement<{ onClick?: React.MouseEventHandler<HTMLButtonElement> }>).props.onClick?.(e);
          },
        }
      );
    }

    return (
      <button
        ref={ref}
        type="button"
        className={cn('fever-drawer-close', className)}
        onClick={onClick}
        aria-label="Close drawer"
        {...props}
      >
        {children || <X className="h-4 w-4" />}
      </button>
    );
  }
);

DrawerClose.displayName = 'DrawerClose';

export {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  drawerVariants
};
