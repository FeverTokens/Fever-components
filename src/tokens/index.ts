/**
 * Fever Design System - Design Tokens
 * Main export for all design tokens
 */

// Export color tokens (avoiding cssVariables conflicts)
export { colors, primary, success, warning, error, background, text, border, icon, accent, surface, gray } from './colors';
export { cssVariables as colorCSSVariables } from './colors';

// Export typography tokens (avoiding cssVariables conflicts)
export { typography, textStyles, fontFamily, fontSize, fontWeight, lineHeight, letterSpacing } from './typography';
export { cssVariables as typographyCSSVariables } from './typography';

// Export spacing and sizing tokens (avoiding cssVariables conflicts)
export { spacing, sizing, borderRadius, shadows, zIndex, motion, breakpoints } from './spacing';
export { cssVariables as spacingCSSVariables } from './spacing';

// Export icon tokens
export { iconStyles, iconVariants, iconGuidelines } from './icons';
export { default as icons } from './icons';

// Combined CSS variables from all token files
export const cssVariables = {
  ...require('./colors').cssVariables,
  ...require('./typography').cssVariables,
  ...require('./spacing').cssVariables,
} as const;

// Combined tokens object for easy access
export const tokens = {
  colors: require('./colors').colors,
  typography: require('./typography').typography,
  textStyles: require('./typography').textStyles,
  spacing: require('./spacing').spacing,
  sizing: require('./spacing').sizing,
  borderRadius: require('./spacing').borderRadius,
  shadows: require('./spacing').shadows,
  zIndex: require('./spacing').zIndex,
  motion: require('./spacing').motion,
  breakpoints: require('./spacing').breakpoints,
  icons: require('./icons').default,
  cssVariables,
} as const;

// Utility function to get CSS custom property value
export function getCSSVariable(token: string): string {
  if (typeof window !== 'undefined') {
    return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  }
  return token;
}

// Utility function to create CSS custom properties object
export function createCSSVariables(tokens: Record<string, any>): Record<string, string> {
  const cssVars: Record<string, string> = {};

  Object.entries(tokens).forEach(([key, value]) => {
    if (typeof value === 'string' || typeof value === 'number') {
      cssVars[`--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`] = String(value);
    }
  });

  return cssVars;
}

// Export default tokens for convenience
export default tokens;