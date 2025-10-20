/**
 * Fever Design System - Icon Tokens
 * Font Awesome 6 icon system with design token integration
 */

export const iconStyles = {
  // Icon sizes (matching UI validation showcase)
  size: {
    xs: '12px',    // 0.75rem - w-3 h-3 equivalent
    sm: '16px',    // 1rem - w-4 h-4 equivalent
    default: '16px', // 1rem - w-4 h-4 (default)
    lg: '20px',    // 1.25rem - w-5 h-5 equivalent
    xl: '24px',    // 1.5rem - w-6 h-6 equivalent
    '2xl': '32px', // 2rem - w-8 h-8 equivalent
  },

  // Icon colors based on context
  color: {
    primary: 'var(--fever-icon)',
    secondary: 'var(--fever-icon-secondary)',
    disabled: 'var(--fever-icon-disabled)',
    accent: 'var(--fever-icon-accent)',
    hover: 'var(--fever-icon-hover)',
    success: 'var(--fever-success-text)',
    warning: 'var(--fever-warning-text)',
    error: 'var(--fever-error-text)',
    onPrimary: 'var(--fever-primary-foreground)',
    onDark: 'var(--fever-text-inverse)',
  },

  // Icon spacing and positioning
  spacing: {
    marginRight: 'var(--fever-spacing-2)',
    marginLeft: 'var(--fever-spacing-2)',
    marginVertical: 'var(--fever-spacing-1)',
  },
} as const;

// Predefined icon styles for common use cases
export const iconVariants = {
  // Default icon styling
  default: {
    width: iconStyles.size.default,
    height: iconStyles.size.default,
    color: iconStyles.color.primary,
  },

  // Small icon for badges, inline text, etc.
  small: {
    width: iconStyles.size.sm,
    height: iconStyles.size.sm,
    color: iconStyles.color.primary,
  },

  // Large icon for cards, features, etc.
  large: {
    width: iconStyles.size.lg,
    height: iconStyles.size.lg,
    color: iconStyles.color.primary,
  },

  // Accent/branded icons (fever red)
  accent: {
    width: iconStyles.size.default,
    height: iconStyles.size.default,
    color: iconStyles.color.accent,
  },

  // Success state icons
  success: {
    width: iconStyles.size.sm,
    height: iconStyles.size.sm,
    color: iconStyles.color.success,
  },

  // Warning state icons
  warning: {
    width: iconStyles.size.sm,
    height: iconStyles.size.sm,
    color: iconStyles.color.warning,
  },

  // Error state icons
  error: {
    width: iconStyles.size.sm,
    height: iconStyles.size.sm,
    color: iconStyles.color.error,
  },

  // Secondary/muted icons
  secondary: {
    width: iconStyles.size.default,
    height: iconStyles.size.default,
    color: iconStyles.color.secondary,
  },

  // Disabled state icons
  disabled: {
    width: iconStyles.size.default,
    height: iconStyles.size.default,
    color: iconStyles.color.disabled,
  },
} as const;

// Icon usage guidelines
export const iconGuidelines = {
  // Use these CSS classes for consistent icon styling
  classes: {
    default: 'fever-icon',
    small: 'fever-icon fever-icon-sm',
    large: 'fever-icon fever-icon-lg',
    accent: 'fever-icon fever-icon-accent',
    success: 'fever-icon fever-icon-success',
    warning: 'fever-icon fever-icon-warning',
    error: 'fever-icon fever-icon-error',
    secondary: 'fever-icon fever-icon-secondary',
  },

  // Recommended icon libraries
  libraries: {
    primary: 'Font Awesome 6', // Main icon library
    fallback: 'Font Awesome 5', // Fallback for missing icons
  },

  // Icon naming conventions
  naming: {
    prefix: 'FeverIcons',
    format: 'camelCase',
    examples: ['FeverIcons.home', 'FeverIcons.user', 'FeverIcons.settings'],
  },
} as const;

export default {
  styles: iconStyles,
  variants: iconVariants,
  guidelines: iconGuidelines,
};