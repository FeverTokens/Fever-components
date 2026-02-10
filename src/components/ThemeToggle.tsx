"use client";

import React, { useEffect, useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { useTheme } from './ThemeProvider';
import '../styles/base.css';
import '../styles/theme-toggle.css';

const themeToggleVariants = cva(
  'theme-toggle cursor-pointer select-none',
  {
    variants: {
      variant: {
        'fever-glow': 'theme-toggle-fever-glow',
        'fever-slide': 'theme-toggle-fever-slide',
        'fever-pulse': 'theme-toggle-fever-pulse',
        'fever-minimal': 'theme-toggle-fever-minimal',
        'fever-sky': 'theme-toggle-fever-sky',
      },
      size: {
        sm: 'theme-toggle-sm',
        default: 'theme-toggle-default',
        lg: 'theme-toggle-lg',
      },
    },
    defaultVariants: {
      variant: 'fever-sky',
      size: 'default',
    },
  }
);

export interface ThemeToggleProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'>,
    VariantProps<typeof themeToggleVariants> {}

const ThemeToggle = React.forwardRef<HTMLDivElement, ThemeToggleProps>(
  ({ className, variant, size, ...props }, ref) => {
    const { theme, setTheme, actualTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Avoid hydration mismatch by only rendering after mount
    useEffect(() => {
      setMounted(true);
    }, []);

    const handleToggle = () => {
      // Toggle between light and dark (skip system for simpler UX)
      setTheme(actualTheme === 'light' ? 'dark' : 'light');
    };

    // Render a placeholder during SSR to avoid hydration mismatch
    if (!mounted) {
      return (
        <div
          ref={ref}
          className={cn(themeToggleVariants({ variant, size }), className)}
          {...props}
        />
      );
    }

    const renderToggle = () => {
      switch (variant) {
        case 'fever-glow':
          return <FeverGlowToggle theme={actualTheme} onClick={handleToggle} size={size} />;
        case 'fever-slide':
          return <FeverSlideToggle theme={actualTheme} onClick={handleToggle} size={size} />;
        case 'fever-pulse':
          return <FeverPulseToggle theme={actualTheme} onClick={handleToggle} size={size} />;
        case 'fever-minimal':
          return <FeverMinimalToggle theme={actualTheme} onClick={handleToggle} size={size} />;
        case 'fever-sky':
          return <FeverSkyToggle theme={actualTheme} onClick={handleToggle} size={size} />;
        default:
          return <FeverSkyToggle theme={actualTheme} onClick={handleToggle} size={size} />;
      }
    };

    return (
      <div
        ref={ref}
        className={cn(themeToggleVariants({ variant, size }), className)}
        {...props}
      >
        {renderToggle()}
      </div>
    );
  }
);

ThemeToggle.displayName = 'ThemeToggle';

// Fever Glow Toggle - Glowing red accent with smooth transitions
const FeverGlowToggle: React.FC<{
  theme: 'light' | 'dark';
  onClick: () => void;
  size?: 'sm' | 'default' | 'lg' | null;
}> = ({ theme, onClick, size }) => {
  const isDark = theme === 'dark';
  const sizeClass = size === 'sm' ? 'w-12 h-6' : size === 'lg' ? 'w-16 h-8' : 'w-14 h-7';

  return (
    <button
      onClick={onClick}
      className={cn(
        'relative rounded-full overflow-hidden transition-all duration-500',
        sizeClass,
        isDark
          ? 'bg-[var(--fever-background-inverse)] shadow-lg'
          : 'bg-[var(--fever-background)] shadow-md border border-[var(--fever-border-subtle)]'
      )}
      style={{
        boxShadow: isDark ? '0 0 20px color-mix(in srgb, var(--fever-primary) 30%, transparent), 0 4px 8px rgba(0, 0, 0, 0.2)' : undefined
      }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Fever glow effect */}
      {isDark && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-[var(--fever-primary)]/20 via-[var(--fever-primary-dark)]/20 to-[var(--fever-primary)]/20 animate-pulse-slow"
        />
      )}

      {/* Icon container */}
      <div className="relative h-full flex items-center justify-center">
        <div className="relative w-3 h-3">
          {/* Sun - shows when in DARK mode (to switch TO light) */}
          <svg
            className={cn(
              'absolute inset-0 w-3 h-3 transition-all duration-500',
              isDark ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-180',
              'text-[var(--fever-primary)]'
            )}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          {/* Moon - shows when in LIGHT mode (to switch TO dark) */}
          <svg
            className={cn(
              'absolute inset-0 w-3 h-3 transition-all duration-500',
              isDark ? 'opacity-0 scale-0 -rotate-180' : 'opacity-100 scale-100 rotate-0',
              'text-[var(--fever-primary-light)]'
            )}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        </div>
      </div>

      {/* Pulsing ring */}
      {isDark && (
        <div className="absolute inset-0 rounded-full border-2 border-[var(--fever-primary)]/30 animate-ping opacity-75" />
      )}
    </button>
  );
};

// Fever Slide Toggle - Sliding indicator with Fever red accent
const FeverSlideToggle: React.FC<{
  theme: 'light' | 'dark';
  onClick: () => void;
  size?: 'sm' | 'default' | 'lg' | null;
}> = ({ theme, onClick, size }) => {
  const isDark = theme === 'dark';
  const sizeClass = size === 'sm' ? 'w-14 h-7' : size === 'lg' ? 'w-20 h-10' : 'w-16 h-8';

  return (
    <div
      onClick={onClick}
      className={cn(
        'relative rounded-full p-1 transition-all duration-300 cursor-pointer',
        sizeClass,
        'bg-[var(--fever-background-subtle)] dark:bg-[var(--fever-background-inverse)]'
      )}
      role="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Sliding background */}
      <div
        className={cn(
          'absolute top-1 rounded-full transition-all duration-300 ease-out',
          'h-[calc(100%-8px)] w-[calc(50%-4px)]',
          isDark
            ? 'left-[calc(50%+4px)] bg-gradient-to-br from-[var(--fever-primary)] to-[var(--fever-primary-dark)] shadow-lg'
            : 'left-1 bg-[var(--fever-background)] shadow-md'
        )}
        style={{
          boxShadow: isDark ? '0 2px 8px color-mix(in srgb, var(--fever-primary) 30%, transparent)' : undefined
        }}
      />

      {/* Icons */}
      <div className="relative z-10 flex items-center justify-between h-full px-1.5">
        <div className={cn(
          'flex items-center justify-center flex-1 transition-colors duration-200',
          !isDark ? 'text-[var(--fever-primary)]' : 'text-[var(--fever-text-tertiary)]'
        )}>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
          </svg>
        </div>
        <div className={cn(
          'flex items-center justify-center flex-1 transition-colors duration-200',
          isDark ? 'text-white' : 'text-[var(--fever-text-tertiary)]'
        )}>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

// Fever Pulse Toggle - Pulsing Fever red button
const FeverPulseToggle: React.FC<{
  theme: 'light' | 'dark';
  onClick: () => void;
  size?: 'sm' | 'default' | 'lg' | null;
}> = ({ theme, onClick, size }) => {
  const isDark = theme === 'dark';
  const sizeClass = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';

  return (
    <button
      onClick={onClick}
      className={cn(
        'relative rounded-full flex items-center justify-center transition-all duration-300',
        'group',
        sizeClass,
        isDark
          ? 'bg-gradient-to-br from-[var(--fever-primary)] to-[var(--fever-primary-dark)] text-white shadow-lg'
          : 'bg-[var(--fever-background)] text-[var(--fever-text)] border-2 border-[var(--fever-border-subtle)] shadow-md hover:border-[var(--fever-primary-light)]'
      )}
      style={{
        boxShadow: isDark
          ? '0 0 25px color-mix(in srgb, var(--fever-primary) 40%, transparent), 0 4px 8px rgba(0, 0, 0, 0.15)'
          : undefined
      }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Pulse rings */}
      {isDark && (
        <>
          <div className="absolute inset-0 rounded-full bg-[var(--fever-primary)] opacity-75 animate-ping" />
          <div className="absolute inset-0 rounded-full bg-[var(--fever-primary)] opacity-50 animate-pulse" />
        </>
      )}

      {/* Icon */}
      <div className="relative z-10">
        {/* Sun - shows when in DARK mode (to switch TO light) */}
        {isDark ? (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        ) : (
          /* Moon - shows when in LIGHT mode (to switch TO dark) */
          <svg className="w-4 h-4 text-[var(--fever-primary)] group-hover:text-[var(--fever-primary-dark)]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </div>
    </button>
  );
};

// Fever Minimal Toggle - Clean minimal with subtle Fever branding
const FeverMinimalToggle: React.FC<{
  theme: 'light' | 'dark';
  onClick: () => void;
  size?: 'sm' | 'default' | 'lg' | null;
}> = ({ theme, onClick, size }) => {
  const isDark = theme === 'dark';
  const sizeClass = size === 'sm' ? 'p-1' : size === 'lg' ? 'p-2' : 'p-1.5';

  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-lg transition-all duration-200 group',
        'hover:bg-[var(--fever-background-subtle)] dark:hover:bg-[var(--fever-background-inverse)]',
        'active:scale-95',
        sizeClass
      )}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-4 h-4">
        {/* Sun - shows when in DARK mode (to switch TO light) */}
        <svg
          className={cn(
            'absolute inset-0 transition-all duration-300',
            isDark ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 rotate-90',
            'text-[var(--fever-primary)] group-hover:text-[var(--fever-primary-dark)]'
          )}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
        {/* Moon - shows when in LIGHT mode (to switch TO dark) */}
        <svg
          className={cn(
            'absolute inset-0 transition-all duration-300',
            isDark ? 'opacity-0 scale-75 -rotate-90' : 'opacity-100 scale-100 rotate-0',
            'text-[var(--fever-primary-light)] group-hover:text-[var(--fever-primary)]'
          )}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      </div>
    </button>
  );
};

// Fever Sky Morphing Toggle - Sky morphing with Fever red colors
const FeverSkyToggle: React.FC<{
  theme: 'light' | 'dark';
  onClick: () => void;
  size?: 'sm' | 'default' | 'lg' | null;
}> = ({ theme, onClick, size }) => {
  const isDark = theme === 'dark';
  const sizeClass = size === 'sm' ? 'w-16 h-8' : size === 'lg' ? 'w-24 h-12' : 'w-20 h-10';

  return (
    <div
      onClick={onClick}
      className={cn(
        'relative overflow-hidden rounded-2xl transition-all duration-700 cursor-pointer',
        sizeClass,
        // When in dark mode, show day sky (to switch TO light)
        // When in light mode, show night sky (to switch TO dark)
        isDark
          ? 'bg-gradient-to-b from-[var(--fever-primary-light)] via-[var(--fever-primary)] to-[var(--fever-primary-dark)]'
          : 'bg-gradient-to-b from-[var(--fever-background-inverse)] via-[var(--fever-primary-dark)] to-[var(--fever-background-inverse)]'
      )}
      role="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Clouds - show when in DARK mode (day sky = switch to light) */}
      {isDark && (
        <>
          <div className="absolute top-1 left-2 w-4 h-1.5 bg-white/80 rounded-full blur-[1px] animate-float" />
          <div className="absolute top-2 right-3 w-5 h-2 bg-white/70 rounded-full blur-[1px] animate-float-delayed" />
          <div className="absolute top-4 left-1/3 w-3 h-1.5 bg-white/60 rounded-full blur-[1px] animate-float" />
        </>
      )}

      {/* Stars - show when in LIGHT mode (night sky = switch to dark) */}
      {!isDark && (
        <>
          <div className="absolute top-1 left-2 w-0.5 h-0.5 bg-[var(--fever-primary-light)] rounded-full animate-twinkle" />
          <div className="absolute top-3 right-3 w-0.5 h-0.5 bg-[var(--fever-primary-light)] rounded-full animate-twinkle-delayed" />
          <div className="absolute top-5 left-4 w-[2px] h-[2px] bg-[var(--fever-primary-light)] rounded-full animate-twinkle" />
          <div className="absolute top-1.5 right-6 w-0.5 h-0.5 bg-[var(--fever-primary-light)] rounded-full animate-twinkle-delayed" />
          <div className="absolute top-6 right-2 w-[2px] h-[2px] bg-[var(--fever-primary-light)] rounded-full animate-twinkle" />
        </>
      )}

      {/* Sun (dark mode = day sky) / Moon (light mode = night sky) */}
      <div
        className={cn(
          'absolute w-4 h-4 rounded-full transition-all duration-700',
          isDark
            ? 'top-1.5 left-2 bg-yellow-100 shadow-md shadow-yellow-400/50'
            : 'top-1.5 right-2 bg-[var(--fever-primary-light)] shadow-md shadow-[var(--fever-primary-light)]/50'
        )}
      >
        {/* Moon craters - show when in LIGHT mode (night sky) */}
        {!isDark && (
          <>
            <div className="absolute top-1 left-1 w-1 h-1 bg-[var(--fever-primary-light)] rounded-full" />
            <div className="absolute bottom-1 right-1 w-0.5 h-0.5 bg-[var(--fever-primary-light)] rounded-full" />
          </>
        )}
      </div>

      {/* Fever glow effect for night sky (light mode) */}
      {!isDark && (
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--fever-primary-dark)]/30 via-transparent to-transparent pointer-events-none" />
      )}
    </div>
  );
};

export { ThemeToggle, themeToggleVariants };
