"use client";

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { Search as SearchIcon, X as XIcon } from './Icons';
import { Spinner } from './Spinner';
import '../styles/base.css';

const searchVariants = cva(
  'w-full h-11 rounded-xl border bg-[var(--fever-background)] text-base transition-all duration-200 outline-none',
  {
    variants: {
      variant: {
        default: 'border-gray-300 hover:border-gray-400 focus:border-[var(--fever-primary)] focus:ring-2 focus:ring-[var(--fever-primary)]/20',
        filled: 'border-transparent bg-gray-100 hover:bg-gray-200 focus:bg-[var(--fever-background)] focus:border-[var(--fever-primary)] focus:ring-2 focus:ring-[var(--fever-primary)]/20',
        outlined: 'border-2 border-gray-300 hover:border-gray-400 focus:border-[var(--fever-primary)]',
      },
      size: {
        sm: 'h-9 text-sm rounded-lg',
        default: 'h-11 text-base rounded-xl',
        lg: 'h-14 text-lg rounded-2xl',
      },
      state: {
        default: '',
        error: 'border-[var(--fever-error,#ef4444)] focus:ring-[var(--fever-error,#ef4444)]/20',
        success: 'border-green-500 focus:ring-green-500/20',
      },
      iconPosition: {
        left: '',
        right: '',
      },
    },
    compoundVariants: [
      // Size + Icon Position combinations for padding
      { size: 'sm', iconPosition: 'left', class: 'pl-11 pr-3' },
      { size: 'sm', iconPosition: 'right', class: 'pl-3 pr-11' },
      { size: 'default', iconPosition: 'left', class: 'pl-12 pr-4' },
      { size: 'default', iconPosition: 'right', class: 'pl-4 pr-12' },
      { size: 'lg', iconPosition: 'left', class: 'pl-16 pr-5' },
      { size: 'lg', iconPosition: 'right', class: 'pl-5 pr-16' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      state: 'default',
      iconPosition: 'left',
    },
  }
);

export interface SearchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof searchVariants> {
  placeholder?: string;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  showClearButton?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  containerClassName?: string;
}

const Search = React.forwardRef<HTMLInputElement, SearchProps>(
  ({
    className,
    containerClassName,
    variant = 'default',
    size = 'default',
    state = 'default',
    iconPosition = 'left',
    placeholder = 'Search...',
    onSearch,
    onClear,
    showClearButton = true,
    loading = false,
    icon,
    value,
    onChange,
    onKeyDown,
    ...props
  }, ref) => {
    // Filter out non-DOM props
    const { leftIcon, rightIcon, ...inputProps } = props as any;
    const [internalValue, setInternalValue] = React.useState(value || '');
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onSearch?.(currentValue as string);
      }
      onKeyDown?.(e);
    };

    const handleClear = () => {
      if (!isControlled) {
        setInternalValue('');
      }
      onClear?.();
    };

    // Icon sizes and positions based on size
    const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

    // Search icon position
    const searchIconPos = iconPosition === 'left'
      ? (size === 'sm' ? '12px' : size === 'lg' ? '16px' : '14px')
      : (size === 'sm' ? '12px' : size === 'lg' ? '16px' : '14px');

    // Clear button position (opposite side of search icon)
    const clearButtonPos = iconPosition === 'left'
      ? (size === 'sm' ? '12px' : size === 'lg' ? '16px' : '14px')
      : (size === 'sm' ? '12px' : size === 'lg' ? '16px' : '14px');

    return (
      <div className={cn('relative inline-flex items-center w-full', containerClassName)}>
        {/* Search Icon */}
        <div
          className="absolute z-10 pointer-events-none flex items-center justify-center"
          style={{
            [iconPosition === 'left' ? 'left' : 'right']: searchIconPos,
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        >
          {loading ? (
            <Spinner size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'default'} />
          ) : (
            icon || <SearchIcon className={cn(iconSize, 'icon-accent')} />
          )}
        </div>

        {/* Input */}
        <input
          ref={ref}
          type="text"
          className={cn(
            searchVariants({ variant, size, state, iconPosition }),
            className
          )}
          placeholder={placeholder}
          value={currentValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={loading}
          {...inputProps}
        />

        {/* Clear Button (opposite side of search icon) */}
        {showClearButton && currentValue && !loading && (
          <button
            type="button"
            className="absolute z-10 flex items-center justify-center transition-colors p-1 rounded-md hover:bg-[var(--fever-background-subtle)]"
            style={{
              [iconPosition === 'left' ? 'right' : 'left']: clearButtonPos,
              top: '50%',
              transform: 'translateY(-50%)'
            }}
            onClick={handleClear}
            aria-label="Clear search"
          >
            <XIcon className={cn(iconSize, 'icon-accent')} />
          </button>
        )}
      </div>
    );
  }
);

Search.displayName = 'Search';

export { Search, searchVariants };
