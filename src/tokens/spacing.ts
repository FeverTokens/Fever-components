/**
 * Fever Design System - Spacing & Sizing Tokens
 * Source: Reference tokens and UI validation showcase
 */

export const spacing = {
  // Core spacing scale
  none: '0',
  xs: '0.25rem',      // 4px
  sm: '0.5rem',       // 8px
  md: '1rem',         // 16px
  lg: '1.5rem',       // 24px
  xl: '2rem',         // 32px
  '2xl': '3rem',      // 48px
  '3xl': '4rem',      // 64px
  '4xl': '5rem',      // 80px
  '5xl': '6rem',      // 96px
} as const;

export const sizing = {
  // Icon sizes
  icon: {
    sm: '16px',
    md: '24px',
    lg: '32px',
  },

  // Container sizes
  container: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },

  // Common component sizes
  button: {
    sm: {
      height: '32px',
      padding: '0 12px',
    },
    md: {
      height: '40px',
      padding: '0 16px',
    },
    lg: {
      height: '48px',
      padding: '0 24px',
    },
  },

  input: {
    sm: {
      height: '32px',
      padding: '8px 12px',
    },
    md: {
      height: '40px',
      padding: '10px 16px',
    },
    lg: {
      height: '48px',
      padding: '12px 20px',
    },
  },
} as const;

export const borderRadius = {
  none: '0',
  sm: '4px',          // Small radius
  md: '8px',          // Medium radius (default)
  lg: '16px',         // Large radius
  full: '9999px',     // Full radius (pills)
} as const;

export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',

  // Custom Fever shadows
  card: '0px 1px 0 rgba(0, 0, 0, 0.02), 0px 2px 6px rgba(0, 0, 0, 0.05)',
  'social-btn': 'drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.1)) drop-shadow(0px 1px 3px rgba(0, 0, 0, 0.1))',
  'social-btn-hover': 'drop-shadow(0px 8px 10px rgba(0, 0, 0, 0.05)) drop-shadow(0px 20px 25px rgba(0, 0, 0, 0.05))',
  'fever-glow': '0 0 50px rgba(239, 68, 68, 0.3)',
  'fever-card': '0 20px 40px rgba(239, 68, 68, 0.1)',
} as const;

export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  modal: 2000,
  tooltip: 3000,
} as const;

// Motion/Animation tokens
export const motion = {
  duration: {
    instant: '0ms',
    fast: '100ms',
    normal: '200ms',
    slow: '400ms',
  },
  easing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// Layout breakpoints
export const breakpoints = {
  xs: '480px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  '3xl': '1920px',
  '4xl': '2560px',
} as const;

// CSS Variable mappings (for reference)
export const cssVariables = {
  // Spacing
  '--space-none': spacing.none,
  '--space-xs': spacing.xs,
  '--space-sm': spacing.sm,
  '--space-md': spacing.md,
  '--space-lg': spacing.lg,
  '--space-xl': spacing.xl,
  '--space-2xl': spacing['2xl'],

  // Border radius
  '--radius-sm': borderRadius.sm,
  '--radius-md': borderRadius.md,
  '--radius-lg': borderRadius.lg,
  '--radius-full': borderRadius.full,

  // Shadows
  '--shadow-card': shadows.card,
  '--shadow-fever-glow': shadows['fever-glow'],
  '--shadow-fever-card': shadows['fever-card'],

  // Motion
  '--duration-instant': motion.duration.instant,
  '--duration-fast': motion.duration.fast,
  '--duration-normal': motion.duration.normal,
  '--duration-slow': motion.duration.slow,
  '--ease-in': motion.easing.easeIn,
  '--ease-out': motion.easing.easeOut,
  '--ease-in-out': motion.easing.easeInOut,

  // Z-index
  '--z-dropdown': zIndex.dropdown,
  '--z-modal': zIndex.modal,
  '--z-tooltip': zIndex.tooltip,
} as const;

// All exports are already defined above, no need for re-export