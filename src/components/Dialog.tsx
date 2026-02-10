"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { X } from './Icons';
import '../styles/base.css';

// Dialog Context
interface DialogContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  showCloseButton?: boolean;
}

const DialogContext = createContext<DialogContextValue | undefined>(undefined);

const useDialogContext = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('Dialog components must be used within a Dialog');
  }
  return context;
};

// Dialog Root Component
export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = (newOpen: boolean) => {
    if (!isControlled) {
      setUncontrolledOpen(newOpen);
    }
    onOpenChange?.(newOpen);
  };

  return (
    <DialogContext.Provider value={{ open, onOpenChange: handleOpenChange }}>
      {children}
    </DialogContext.Provider>
  );
};

// Dialog Trigger
export interface DialogTriggerProps {
  asChild?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const DialogTrigger: React.FC<DialogTriggerProps> = ({
  asChild = false,
  children,
  className,
}) => {
  const { onOpenChange } = useDialogContext();

  const handleClick = () => {
    onOpenChange(true);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<{ onClick?: React.MouseEventHandler }>,
      {
        onClick: (e: React.MouseEvent) => {
          handleClick();
          (children as React.ReactElement<{ onClick?: React.MouseEventHandler }>).props.onClick?.(e);
        },
      }
    );
  }

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
};

// Dialog Portal
export interface DialogPortalProps {
  children: React.ReactNode;
}

export const DialogPortal: React.FC<DialogPortalProps> = ({ children }) => {
  const { open } = useDialogContext();

  if (!open) return null;

  return typeof document !== 'undefined'
    ? createPortal(children, document.body)
    : null;
};

// Dialog Overlay
const dialogOverlayVariants = cva('fever-modal-overlay', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface DialogOverlayProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dialogOverlayVariants> {
  closeOnClick?: boolean;
}

export const DialogOverlay = React.forwardRef<HTMLDivElement, DialogOverlayProps>(
  ({ className, closeOnClick = true, ...props }, ref) => {
    const { onOpenChange } = useDialogContext();

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (closeOnClick && e.target === e.currentTarget) {
        onOpenChange(false);
      }
    };

    return (
      <div
        ref={ref}
        className={cn(dialogOverlayVariants(), className)}
        onClick={handleClick}
        {...props}
      />
    );
  }
);

DialogOverlay.displayName = 'DialogOverlay';

// Dialog Content
const dialogContentVariants = cva('fever-component fever-modal', {
  variants: {
    variant: {
      default: 'fever-modal-default',
      confirmation: 'fever-modal-confirmation',
      success: 'fever-modal-success',
      warning: 'fever-modal-warning',
      error: 'fever-modal-error',
    },
    size: {
      sm: 'fever-modal-sm',
      default: 'fever-modal-default-size',
      lg: 'fever-modal-lg',
      xl: 'fever-modal-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export interface DialogContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dialogContentVariants> {
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscapeKey?: boolean;
}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      showCloseButton = true,
      closeOnOverlayClick = true,
      closeOnEscapeKey = true,
      children,
      ...props
    },
    ref
  ) => {
    const { open, onOpenChange } = useDialogContext();
    const contentRef = useRef<HTMLDivElement>(null);

    // Handle escape key
    useEffect(() => {
      if (!open || !closeOnEscapeKey) return;

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onOpenChange(false);
        }
      };

      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [open, closeOnEscapeKey, onOpenChange]);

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

    // Focus management
    useEffect(() => {
      if (open && contentRef.current) {
        contentRef.current.focus();
      }
    }, [open]);

    if (!open) return null;

    return (
      <DialogPortal>
        <DialogOverlay closeOnClick={closeOnOverlayClick}>
          <div
            ref={contentRef}
            className={cn(dialogContentVariants({ variant, size }), className)}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            {...props}
          >
            <div className="fever-modal-content">
              <DialogContext.Provider value={{ open, onOpenChange, showCloseButton }}>
                {children}
              </DialogContext.Provider>
            </div>
          </div>
        </DialogOverlay>
      </DialogPortal>
    );
  }
);

DialogContent.displayName = 'DialogContent';

// Dialog Header
export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  showIcon?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
}

export const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, showIcon = false, icon: Icon, children, ...props }, ref) => {
    const { onOpenChange, showCloseButton } = useDialogContext();

    return (
      <div ref={ref} className={cn('fever-modal-header', className)} {...props}>
        {showIcon && Icon && (
          <div className="fever-modal-icon">
            <Icon className="fever-modal-icon-svg" />
          </div>
        )}
        <div className="fever-modal-text">{children}</div>
        {showCloseButton && (
          <button
            type="button"
            className="fever-modal-close"
            onClick={() => onOpenChange(false)}
            aria-label="Close dialog"
          >
            <X className="fever-modal-close-icon" />
          </button>
        )}
      </div>
    );
  }
);

DialogHeader.displayName = 'DialogHeader';

// Dialog Title
export interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h2 ref={ref} className={cn('fever-modal-title', className)} {...props}>
        {children}
      </h2>
    );
  }
);

DialogTitle.displayName = 'DialogTitle';

// Dialog Description
export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p ref={ref} className={cn('fever-modal-description', className)} {...props}>
        {children}
      </p>
    );
  }
);

DialogDescription.displayName = 'DialogDescription';

// Dialog Body (for custom content)
export interface DialogBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogBody = React.forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('fever-modal-body', className)} {...props}>
        {children}
      </div>
    );
  }
);

DialogBody.displayName = 'DialogBody';

// Dialog Footer
export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('fever-modal-footer', className)} {...props}>
        {children}
      </div>
    );
  }
);

DialogFooter.displayName = 'DialogFooter';

// Dialog Close (for custom close buttons)
export interface DialogCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(
  ({ asChild = false, children, onClick, ...props }, ref) => {
    const { onOpenChange } = useDialogContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onOpenChange(false);
      onClick?.(e);
    };

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(
        children as React.ReactElement<{ onClick?: React.MouseEventHandler }>,
        {
          onClick: (e: React.MouseEvent) => {
            handleClick(e as React.MouseEvent<HTMLButtonElement>);
            (children as React.ReactElement<{ onClick?: React.MouseEventHandler }>).props.onClick?.(e);
          },
        }
      );
    }

    return (
      <button ref={ref} onClick={handleClick} {...props}>
        {children}
      </button>
    );
  }
);

DialogClose.displayName = 'DialogClose';
