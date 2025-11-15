"use client";

import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

// Select variants
const selectTriggerVariants = cva(
  'fever-component fever-select-trigger',
  {
    variants: {
      size: {
        sm: 'fever-select-trigger-sm',
        default: 'fever-select-trigger-default',
        lg: 'fever-select-trigger-lg',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

const selectContentVariants = cva(
  'fever-component fever-select-content',
  {
    variants: {
      align: {
        start: 'fever-select-align-start',
        center: 'fever-select-align-center',
        end: 'fever-select-align-end',
      },
      size: {
        sm: 'fever-select-sm',
        default: 'fever-select-default',
        lg: 'fever-select-lg',
      },
    },
    defaultVariants: {
      align: 'start',
      size: 'default',
    },
  }
);

const selectItemVariants = cva(
  'fever-select-item',
  {
    variants: {
      variant: {
        default: 'fever-select-item-default',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

// Types
export interface SelectProps {
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  defaultValue?: string;
}

export interface SelectTriggerProps
  extends React.HTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof selectTriggerVariants> {
  children: React.ReactNode;
}

export interface SelectContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof selectContentVariants> {
  children: React.ReactNode;
}

export interface SelectItemProps extends React.HTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  value: string;
  disabled?: boolean;
}

export interface SelectValueProps {
  placeholder?: string;
}

// Context for sharing state
interface SelectContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  value: string;
  onValueChange: (value: string) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
}

const SelectContext = React.createContext<SelectContextValue | null>(null);

const useSelectContext = () => {
  const context = React.useContext(SelectContext);
  if (!context) {
    throw new Error('Select components must be used within a Select');
  }
  return context;
};

// Main Select wrapper
export const Select: React.FC<SelectProps> = ({
  children,
  value: controlledValue,
  onValueChange,
  defaultValue = '',
}) => {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Use controlled value if provided, otherwise use internal state
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleValueChange = (newValue: string) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
    setOpen(false);
  };

  return (
    <SelectContext.Provider value={{ open, setOpen, value, onValueChange: handleValueChange, triggerRef }}>
      <div className="fever-select-wrapper relative inline-block">
        {children}
      </div>
    </SelectContext.Provider>
  );
};

// Select Trigger
export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ children, className, size = 'default', ...props }, ref) => {
    const { setOpen, open, triggerRef } = useSelectContext();
    const [isFocused, setIsFocused] = useState(false);

    const handleClick = () => {
      setOpen(!open);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(true);
      }
    };

    return (
      <button
        ref={(node) => {
          triggerRef.current = node!;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
          }
        }}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        className={cn(
          selectTriggerVariants({ size }),
          isFocused && 'fever-select-trigger-focused',
          open && 'fever-select-trigger-open',
          className
        )}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      >
        <span className="fever-select-value-container">{children}</span>
        <svg
          className="fever-select-icon"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    );
  }
);

SelectTrigger.displayName = 'SelectTrigger';

// Select Value - displays the selected value or placeholder
export const SelectValue: React.FC<SelectValueProps> = ({ placeholder }) => {
  const { value } = useSelectContext();

  // Find the selected item's label by accessing children context
  const [selectedLabel, setSelectedLabel] = useState<string>('');

  useEffect(() => {
    // This will be set by SelectItem when it mounts
    if (!value) {
      setSelectedLabel(placeholder || '');
    }
  }, [value, placeholder]);

  return (
    <span className="fever-select-value" data-value={value}>
      {value || placeholder}
    </span>
  );
};

SelectValue.displayName = 'SelectValue';

// Select Content
export const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  ({ children, className, align = 'start', size = 'default', ...props }, ref) => {
    const { open, setOpen, triggerRef } = useSelectContext();
    const contentRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });

    const updatePosition = () => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    };

    useLayoutEffect(() => {
      if (!open) return;
      updatePosition();
    }, [open]);

    useEffect(() => {
      if (!open) return;

      const handleScroll = () => updatePosition();
      window.addEventListener('resize', handleScroll);
      window.addEventListener('scroll', handleScroll, true);
      return () => {
        window.removeEventListener('resize', handleScroll);
        window.removeEventListener('scroll', handleScroll, true);
      };
    }, [open]);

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

    // Keyboard navigation within items
    useEffect(() => {
      if (!open || !contentRef.current) return;

      const items = contentRef.current.querySelectorAll<HTMLButtonElement>(
        '[role="option"]:not(:disabled)'
      );

      if (items.length === 0) return;

      let currentIndex = -1;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          currentIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
          items[currentIndex]?.focus();
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          currentIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
          items[currentIndex]?.focus();
        } else if (event.key === 'Home') {
          event.preventDefault();
          currentIndex = 0;
          items[0]?.focus();
        } else if (event.key === 'End') {
          event.preventDefault();
          currentIndex = items.length - 1;
          items[currentIndex]?.focus();
        }
      };

      contentRef.current.addEventListener('keydown', handleKeyDown);
      return () => contentRef.current?.removeEventListener('keydown', handleKeyDown);
    }, [open]);

    if (!open) return null;

    if (!open) return null;

    const { top, left, width } = position;
    const alignOffset =
      align === 'center' ? width / 2 : align === 'end' ? width : 0;
    const transform =
      align === 'center'
        ? 'translateX(-50%)'
        : align === 'end'
        ? 'translateX(-100%)'
        : undefined;

    const content = (
      <div
        ref={(node) => {
          contentRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
          }
        }}
        className={cn(selectContentVariants({ align, size }), className)}
        role="listbox"
        style={{
          position: 'absolute',
          top,
          left: left + alignOffset,
          transform,
          minWidth: width,
          width: Math.max(width, 200),
        }}
        {...props}
      >
        {children}
      </div>
    );

    return createPortal(content, document.body);
  }
);

SelectContent.displayName = 'SelectContent';

// Select Item
export const SelectItem = React.forwardRef<HTMLButtonElement, SelectItemProps>(
  ({ children, className, value: itemValue, disabled, onClick, ...props }, ref) => {
    const { value, onValueChange } = useSelectContext();
    const isSelected = value === itemValue;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onClick?.(e);
      onValueChange(itemValue);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!disabled) {
          onValueChange(itemValue);
        }
      }
    };

    return (
      <button
        ref={ref}
        type="button"
        role="option"
        aria-selected={isSelected}
        disabled={disabled}
        className={cn(
          selectItemVariants({ variant: 'default' }),
          isSelected && 'fever-select-item-selected',
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
        {isSelected && (
          <svg
            className="fever-select-checkmark"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M13.3333 4L6 11.3333L2.66667 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    );
  }
);

SelectItem.displayName = 'SelectItem';

// Export all components and variants
export {
  selectTriggerVariants,
  selectContentVariants,
  selectItemVariants,
};
