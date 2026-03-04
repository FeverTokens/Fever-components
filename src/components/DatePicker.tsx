"use client";

import { type InputHTMLAttributes, forwardRef, useState } from "react";
import { cn } from '../utils';

export interface DatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
}

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  ({ className, label, error, id, onFocus, onBlur, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="relative w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "absolute left-3 transition-all duration-200 pointer-events-none z-10",
              focused || props.value || props.defaultValue
                ? "-top-2.5 text-xs px-1 bg-white/80 rounded"
                : "top-3 text-sm",
              focused
                ? "text-[var(--fever-primary)]"
                : error
                  ? "text-[var(--fever-error-strong)]"
                  : "text-[var(--fever-text-secondary)]"
            )}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          type="date"
          className={cn(
            "w-full px-3 py-3 rounded-xl border bg-white/10 backdrop-blur-sm text-slate-900 transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-[var(--fever-primary)]/50 focus:border-[var(--fever-primary)]",
            error
              ? "border-[var(--fever-error-strong)] focus:ring-[var(--fever-error-strong)]/50 focus:border-[var(--fever-error-strong)]"
              : "border-white/30",
            (props.value || props.defaultValue) && "has-value",
            className
          )}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

DatePicker.displayName = "DatePicker";

export { DatePicker };
