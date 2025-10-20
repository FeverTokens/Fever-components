/**
 * Fever Design System - Color Tokens
 * Source: globals-enhanced.css and UI validation showcase
 */

export const colors = {
  // Primary & Brand Colors
  primary: {
    DEFAULT: '#ef4444',           // Fever Red
    light: '#f87171',            // Lighter variant
    dark: '#dc2626',             // Darker variant
    foreground: '#ffffff',       // Text on primary
  },

  // Status Colors
  success: {
    DEFAULT: '#dcfce7',          // Light green background
    text: '#166534',             // Dark green text
    foreground: '#166534',       // Same as text for consistency
  },

  warning: {
    DEFAULT: '#fff4ed',          // Light orange background
    text: '#ff6b35',             // Bright orange text (updated from maroon)
    foreground: '#ff6b35',       // Same as text for consistency
  },

  error: {
    DEFAULT: '#fef2f2',          // Light red background
    text: '#ef4444',             // Red text (same as primary)
    foreground: '#ef4444',       // Same as text for consistency
    strong: '#ef4444',           // Strong error background
  },

  // Background Colors
  background: {
    DEFAULT: '#ffffff',          // White background
    subtle: '#f6f6f6',          // Light gray surface
    inverse: '#000000',          // Black background
    muted: '#f1f5f9',           // Muted background
  },

  // Text Colors
  text: {
    DEFAULT: '#000000',          // Primary text
    secondary: '#64748b',        // Secondary text
    tertiary: '#94a3b8',         // Tertiary text
    disabled: '#747474',         // Disabled text
    inverse: '#ffffff',          // Text on dark backgrounds
  },

  // Border Colors
  border: {
    DEFAULT: '#e2e8f0',          // Standard borders
    strong: '#64748b',           // Prominent borders
    subtle: '#f1f5f9',           // Subtle borders
    disabled: '#e2e8f0',         // Disabled borders
    focus: '#ef4444',            // Focus rings (Fever red)
  },

  // Icon Colors
  icon: {
    DEFAULT: '#000000',          // Default icons
    secondary: '#64748b',        // Secondary icons
    disabled: '#747474',         // Disabled icons
    inverse: '#ffffff',          // Icons on dark backgrounds
    accent: '#ef4444',           // Accent icons (Fever red)
    hover: '#ff7f7f',           // Icon hover state
  },

  // Interactive States
  accent: {
    DEFAULT: '#ef4444',          // Same as primary
    selected: '#fff5f5',         // Selected/hover backgrounds
    hover: '#ff7f7f',           // Hover state
  },

  // Surface Colors
  surface: {
    elevated: 'rgba(255, 255, 255, 1)', // Cards, modals
    muted: '#f6f6f6',           // Muted surfaces
    overlay: 'rgba(255, 255, 255, 0.95)', // Overlay backgrounds
  },

  // Gray Scale (for consistency)
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
} as const;

// CSS Variable mappings (for reference)
export const cssVariables = {
  // Primary
  '--accent-default': colors.primary.DEFAULT,
  '--primary-foreground': colors.primary.foreground,

  // Status
  '--text-success': colors.success.text,
  '--text-warning': colors.warning.text,
  '--text-error': colors.error.text,
  '--background-success': colors.success.DEFAULT,
  '--background-warning': colors.warning.DEFAULT,
  '--background-error-default': colors.error.DEFAULT,

  // Backgrounds
  '--background-default': colors.background.DEFAULT,
  '--background-subtle': colors.background.subtle,
  '--background-inverse': colors.background.inverse,

  // Text
  '--text-default': colors.text.DEFAULT,
  '--text-secondary': colors.text.secondary,
  '--text-disabled': colors.text.disabled,
  '--text-on-dark': colors.text.inverse,

  // Borders
  '--border-default': colors.border.DEFAULT,
  '--border-strong': colors.border.strong,
  '--border-subtle': colors.border.subtle,
  '--border-focus': colors.border.focus,

  // Icons
  '--icon-default': colors.icon.DEFAULT,
  '--icon-secondary': colors.icon.secondary,
  '--icon-disabled': colors.icon.disabled,
  '--icon-accent': colors.icon.accent,
  '--icon-hover': colors.icon.hover,

  // Interactive
  '--accent-selected': colors.accent.selected,
  '--accent-hover': colors.accent.hover,
} as const;

// Export individual color groups for easier importing
export const { primary, success, warning, error, background, text, border, icon, accent, surface, gray } = colors;