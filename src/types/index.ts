/**
 * Fever Components - Type Definitions
 * Shared TypeScript types for the component library
 */

import { type ReactNode } from 'react';

// Base component props
export interface BaseComponentProps {
  /**
   * Additional CSS class names
   */
  className?: string;

  /**
   * Child elements
   */
  children?: ReactNode;

  /**
   * Unique identifier
   */
  id?: string;

  /**
   * Test identifier for testing frameworks
   */
  'data-testid'?: string;
}

// Common variant types
export type Size = 'sm' | 'md' | 'lg';
export type Variant = 'default' | 'primary' | 'secondary' | 'ghost' | 'outline';
export type Status = 'default' | 'success' | 'warning' | 'error';

// Color variants
export type ColorVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'default';

// Component states
export type ComponentState = 'default' | 'hover' | 'active' | 'disabled' | 'loading';

// Form component types
export interface FormComponentProps extends BaseComponentProps {
  /**
   * Whether the component is disabled
   */
  disabled?: boolean;

  /**
   * Whether the component is required
   */
  required?: boolean;

  /**
   * Name attribute for form submission
   */
  name?: string;

  /**
   * ARIA label for accessibility
   */
  'aria-label'?: string;

  /**
   * ARIA described by for accessibility
   */
  'aria-describedby'?: string;
}

// Interactive component props
export interface InteractiveComponentProps extends BaseComponentProps {
  /**
   * Click handler
   */
  onClick?: (event: React.MouseEvent) => void;

  /**
   * Whether the component is disabled
   */
  disabled?: boolean;

  /**
   * Loading state
   */
  loading?: boolean;
}

// Layout component props
export interface LayoutComponentProps extends BaseComponentProps {
  /**
   * Spacing variant
   */
  spacing?: Size;

  /**
   * Whether to apply full width
   */
  fullWidth?: boolean;
}

// Export all types
export type {
  ReactNode,
  BaseComponentProps,
  FormComponentProps,
  InteractiveComponentProps,
  LayoutComponentProps,
};