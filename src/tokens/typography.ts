/**
 * Fever Design System - Typography Tokens
 * Source: globals-enhanced.css and UI validation showcase
 */

export const typography = {
  // Font Families
  fontFamily: {
    base: "'EXO', sans-serif",
    heading: "'EXO', sans-serif",
    medium: "'EXO', sans-serif",
    monospace: "'Fira Code', monospace",
  },

  // Font Sizes
  fontSize: {
    caption: '12px',           // Small text, captions
    label: '14px',             // Labels, small buttons
    body: '16px',              // Default body text
    base: '16px',              // Base font size
    h4: '18px',                // Small headings
    h3: '20px',                // Medium headings
    h2: '24px',                // Large headings
    'display-sm': '30px',      // Small display text
    h1: '36px',                // Main headings
    display: '40px',           // Large display text
    'display-lg': '48px',      // Larger display text
    'display-xl': '72px',      // Extra large display text
  },

  // Font Weights
  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    loose: 1.75,
  },

  // Letter Spacing
  letterSpacing: {
    tight: '-0.025em',
    normal: '0em',
    wide: '0.05em',
  },
} as const;

// Predefined text styles (matching our CSS classes)
export const textStyles = {
  h1: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.tight,
    fontFamily: typography.fontFamily.heading,
  },
  h2: {
    fontSize: typography.fontSize.h2,
    fontWeight: typography.fontWeight.semibold,
    lineHeight: typography.lineHeight.normal,
    fontFamily: typography.fontFamily.heading,
  },
  h3: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    lineHeight: typography.lineHeight.normal,
    fontFamily: typography.fontFamily.heading,
  },
  h4: {
    fontSize: typography.fontSize.h4,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.normal,
    fontFamily: typography.fontFamily.heading,
  },
  body: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.normal,
    fontFamily: typography.fontFamily.base,
  },
  label: {
    fontSize: typography.fontSize.label,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.lineHeight.normal,
    fontFamily: typography.fontFamily.base,
  },
  caption: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.normal,
    fontFamily: typography.fontFamily.base,
  },
  code: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.normal,
    fontFamily: typography.fontFamily.monospace,
  },
} as const;

// CSS Variable mappings (for reference)
export const cssVariables = {
  // Font Families
  '--font-family-base': typography.fontFamily.base,
  '--font-family-heading': typography.fontFamily.heading,
  '--font-family-medium': typography.fontFamily.medium,
  '--font-family-monospace': typography.fontFamily.monospace,

  // Font Sizes
  '--font-size-caption': typography.fontSize.caption,
  '--font-size-label': typography.fontSize.label,
  '--font-size-body': typography.fontSize.body,
  '--font-size-base': typography.fontSize.base,
  '--font-size-h4': typography.fontSize.h4,
  '--font-size-h3': typography.fontSize.h3,
  '--font-size-h2': typography.fontSize.h2,
  '--font-size-display-sm': typography.fontSize['display-sm'],
  '--font-size-h1': typography.fontSize.h1,
  '--font-size-display': typography.fontSize.display,
  '--font-size-display-lg': typography.fontSize['display-lg'],
  '--font-size-display-xl': typography.fontSize['display-xl'],

  // Font Weights
  '--font-weight-light': typography.fontWeight.light,
  '--font-weight-regular': typography.fontWeight.regular,
  '--font-weight-medium': typography.fontWeight.medium,
  '--font-weight-semibold': typography.fontWeight.semibold,
  '--font-weight-bold': typography.fontWeight.bold,

  // Line Heights
  '--line-height-tight': typography.lineHeight.tight,
  '--line-height-normal': typography.lineHeight.normal,
  '--line-height-loose': typography.lineHeight.loose,

  // Letter Spacing
  '--letter-spacing-tight': typography.letterSpacing.tight,
  '--letter-spacing-normal': typography.letterSpacing.normal,
  '--letter-spacing-wide': typography.letterSpacing.wide,
} as const;

// Export individual groups for easier importing
export const { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing } = typography;