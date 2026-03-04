/**
 * Fever Component Library
 * Main export file for all components, tokens, and utilities
 *
 * Based on UI validation showcase with Fever design system integration
 */

// Design Tokens - Explicit exports to avoid conflicts with Icons
export {
  colors, primary, success, warning, error, background, text, border, icon, accent, surface, gray,
  colorCSSVariables,
  typography, textStyles, fontFamily, fontSize, fontWeight, lineHeight, letterSpacing,
  typographyCSSVariables,
  spacing, sizing, borderRadius, shadows, zIndex, motion, breakpoints,
  spacingCSSVariables,
  iconStyles, iconVariants, iconGuidelines,
  // Note: Not exporting 'icons' from tokens to avoid conflict with lucide-react
  cssVariables,
  getCSSVariable,
  createCSSVariables
} from './tokens';
export { default as tokens } from './tokens';

// Utilities
export * from './utils';

// Types
export * from './types';

// Components will be exported here as they are built
// Example format:
// export { Button } from './components/Button';
// export { Input } from './components/Input';
// export { Badge } from './components/Badge';
// export { Alert } from './components/Alert';

// Component exports (will be added as components are built)
// Foundation Components
export { Button } from './components/Button';
export { Input } from './components/Input';
export { Textarea } from './components/Textarea';
export { Badge } from './components/Badge';
export { Alert } from './components/Alert';

// Layout Components
export { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from './components/Card';
export * from './components/Icons'; // Export all icons (Play, Heart, Settings, etc.)
export { Progress } from './components/Progress';
export { Spinner } from './components/Spinner';
export { Skeleton } from './components/Skeleton';
export { Separator } from './components/Separator';

// Advanced Components
export { Search } from './components/Search';
export { ProgressRing } from './components/ProgressRing';
export { BarChart } from './components/BarChart';
export type { BarChartData } from './components/BarChart';
export { MetricCard } from './components/MetricCard';
export { FileUpload } from './components/FileUpload';
export type { FileItem } from './components/FileUpload';
export { Modal } from './components/Modal';
export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  DialogClose
} from './components/Dialog';
export { CodeBlock } from './components/CodeBlock';
export type { CodeBlockProps } from './components/CodeBlock';
export {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator
} from './components/Dropdown';
export { Toast, ToastProvider, useToast } from './components/Toast';
export type { ToastProps, ToastItem, ToastProviderProps } from './components/Toast';
export { Navigation } from './components/Navigation';
export type { NavigationProps, NavigationItem } from './components/Navigation';
export { Checkbox } from './components/Checkbox';
export type { CheckboxProps } from './components/Checkbox';
export { PasswordInput } from './components/PasswordInput';
export type { PasswordInputProps } from './components/PasswordInput';
export { PasswordStrength, calculatePasswordStrength } from './components/PasswordStrength';
export type { PasswordStrengthProps } from './components/PasswordStrength';
export { Tabs, TabsList, TabsTrigger, TabsContent } from './components/Tabs';
export type { TabsProps, TabsListProps, TabsTriggerProps, TabsContentProps } from './components/Tabs';
export { Collapsible, CollapsibleTrigger, CollapsibleContent } from './components/Collapsible';
export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from './components/Select';
export type { SelectProps, SelectTriggerProps, SelectContentProps, SelectItemProps, SelectValueProps } from './components/Select';
export { ScrollArea } from './components/ScrollArea';
export type { ScrollAreaProps } from './components/ScrollArea';
export {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose
} from './components/Drawer';
export type { DrawerProps, DrawerContentProps, DrawerHeaderProps, DrawerTitleProps, DrawerDescriptionProps, DrawerCloseProps } from './components/Drawer';
export { Stepper } from './components/Stepper';
export type { StepperProps, Step } from './components/Stepper';
export { EmptyState } from './components/EmptyState';
export type { EmptyStateProps } from './components/EmptyState';

// Theme Components
export { ThemeProvider, useTheme } from './components/ThemeProvider';
export { ThemeToggle, themeToggleVariants } from './components/ThemeToggle';
export type { ThemeToggleProps } from './components/ThemeToggle';

// All components are complete and exported above

// PAYPS-specific components
export { DataTable } from './components/DataTable';
export type { DataTableColumn, DataTableProps } from './components/DataTable';
export { Toggle } from './components/Toggle';
export type { ToggleProps } from './components/Toggle';
export { DatePicker } from './components/DatePicker';
export type { DatePickerProps } from './components/DatePicker';
export { Accordion } from './components/Accordion';
export type { AccordionItem, AccordionProps } from './components/Accordion';
export { PieChart } from './components/PieChart';
export type { PieChartDataItem, PieChartProps } from './components/PieChart';
export { LineChart } from './components/LineChart';
export type { LineChartProps } from './components/LineChart';

// Version info
export const version = '1.0.0';
export const name = '@fever/components';

// Library metadata
export const metadata = {
  name: '@fever/components',
  version: '1.0.0',
  description: 'Self-contained React component library with Fever design tokens',
  author: 'Fever Team',
  components: 34,
  designSystem: 'Fever Design System',
  tokens: 'Internal CSS custom properties',
  fonts: 'EXO',
  colors: 'Fever Red (#ef4444), Success Green, Warning Orange',
  features: ['TypeScript', 'Accessibility', 'Self-contained', 'Tree-shakeable'],
  dependencies: ['class-variance-authority', 'clsx', 'lucide-react'],
} as const;