# Bar Chart

## Overview
Horizontal bar chart component for displaying comparative data, progress tracking, and metrics visualization. Features smooth animations, multiple variants, and flexible data structure support with perfect alignment and text overflow handling.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `BarChartData[]` | **Required** | Array of data objects to display as bars |
| `variant` | `"default" \| "success" \| "warning" \| "error" \| "mixed"` | `"default"` | Color variant for all bars (mixed allows individual colors) |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Overall size of the chart affecting bar height and text size |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Chart orientation (vertical support planned) |
| `animated` | `boolean` | `true` | Whether to show smooth entry animations |
| `showLabels` | `boolean` | `true` | Whether to display left-side labels |
| `showValues` | `boolean` | `true` | Whether to display right-side values |
| `maxValue` | `number` | - | Override maximum value for percentage calculations |
| `height` | `number` | - | Custom height for the chart container |
| `spacing` | `"tight" \| "default" \| "loose"` | `"default"` | Vertical spacing between bars |
| `className` | `string` | - | Additional CSS classes |

## BarChartData Interface

```typescript
interface BarChartData {
  label: string;           // Left-side label text
  value: number;           // Numeric value for bar width calculation
  max?: number;            // Override max value for this specific bar
  variant?: 'default' | 'success' | 'warning' | 'error'; // Individual color (mixed variant only)
  leftLabel?: string;      // Override label text
  rightLabel?: string;     // Right-side text (overrides value display)
  color?: string;          // Custom CSS color for this bar
}
```

## Basic Usage

### Simple Bar Chart
```tsx
const data = [
  { label: 'Jan', value: 85, rightLabel: '$12.5k' },
  { label: 'Feb', value: 65, rightLabel: '$9.8k' },
  { label: 'Mar', value: 90, rightLabel: '$15.2k' },
];

<BarChart data={data} />
```

### Different Variants
```tsx
<BarChart data={data} variant="success" />
<BarChart data={data} variant="warning" />
<BarChart data={data} variant="error" />
```

## Advanced Usage

### Mixed Variant (Individual Colors)
```tsx
const mixedData = [
  { label: 'CPU', value: 85, variant: 'warning', rightLabel: '85%' },
  { label: 'RAM', value: 60, variant: 'success', rightLabel: '60%' },
  { label: 'Disk', value: 95, variant: 'error', rightLabel: '95%' },
];

<BarChart data={mixedData} variant="mixed" />
```

### Custom Colors
```tsx
const customData = [
  { label: 'Revenue', value: 75, color: '#3b82f6', rightLabel: '$45k' },
  { label: 'Profit', value: 60, color: '#10b981', rightLabel: '$30k' },
];

<BarChart data={customData} variant="mixed" />
```

### Size Variants
```tsx
<BarChart data={data} size="sm" />     // Compact for dashboards
<BarChart data={data} size="default" /> // Standard size
<BarChart data={data} size="lg" />     // Large for detailed views
```

### Spacing Options
```tsx
<BarChart data={data} spacing="tight" />   // Minimal spacing
<BarChart data={data} spacing="default" /> // Standard spacing
<BarChart data={data} spacing="loose" />   // Generous spacing
```

### Animation Control
```tsx
<BarChart data={data} animated={true} />  // Smooth entry animation (default)
<BarChart data={data} animated={false} /> // Static bars
```

### Label Configuration
```tsx
<BarChart data={data} showLabels={false} />  // Hide left labels
<BarChart data={data} showValues={false} />  // Hide right values
```

## Design System Integration

### Colors Used
- **Default**: Fever Red (`#ef4444`) - Primary brand color
- **Success**: Success Green (`#166534`) - Completion states
- **Warning**: Warning Orange (`#ff6b35`) - Caution states
- **Error**: Error Red (`#dc2626`) - Error states
- **Track**: Light Gray (`#f6f6f6`) - Background bars

### Typography
- **Font**: Aeonik Pro
- **Small**: `.fever-text-xs` (12px)
- **Default**: `.fever-text-sm` (14px)
- **Large**: `.fever-text-base` (16px)

### Spacing & Layout
- **Small**: 3rem/4rem label widths, 0.5rem margins
- **Default**: 4rem/5rem label widths, 0.75rem margins
- **Large**: 5rem/6rem label widths, 1rem margins
- **Bar Heights**: 16px (sm), 24px (default), 32px (lg)

## Accessibility

- [x] **Keyboard Navigation**: Not applicable (display component)
- [x] **Screen Readers**: Semantic HTML structure with proper text content
- [x] **Focus States**: Not applicable (display component)
- [x] **Color Contrast**: All text and bar colors meet WCAG AA standards
- [x] **Text Overflow**: Automatic truncation with ellipsis for long labels

### Text Handling
- **Fixed Width Labels**: Ensures perfect bar alignment
- **Ellipsis Truncation**: Long text truncated with `...` to maintain layout
- **Semantic Order**: Data flows logically left-to-right for screen readers

## Real-World Examples

### Monthly Revenue Tracking
```tsx
const monthlyRevenue = [
  { label: 'Jan', value: 85, rightLabel: '$12.5k' },
  { label: 'Feb', value: 65, rightLabel: '$9.8k' },
  { label: 'Mar', value: 90, rightLabel: '$15.2k' },
  { label: 'Apr', value: 75, rightLabel: '$11.8k' },
  { label: 'May', value: 95, rightLabel: '$18.1k' },
];

<BarChart data={monthlyRevenue} />
```

### System Resource Monitoring
```tsx
const systemResources = [
  { label: 'CPU', value: 85, variant: 'warning', rightLabel: '85%' },
  { label: 'RAM', value: 60, variant: 'success', rightLabel: '60%' },
  { label: 'Disk', value: 95, variant: 'error', rightLabel: '95%' },
  { label: 'Network', value: 40, variant: 'default', rightLabel: '40%' },
];

<BarChart data={systemResources} variant="mixed" />
```

### Project Progress Tracking
```tsx
const projectProgress = [
  { label: 'Design', value: 100, rightLabel: 'Complete' },
  { label: 'Frontend', value: 75, rightLabel: 'In Progress' },
  { label: 'Backend', value: 60, rightLabel: 'In Progress' },
  { label: 'Testing', value: 30, rightLabel: 'Pending' },
  { label: 'Deploy', value: 0, rightLabel: 'Not Started' },
];

<BarChart data={projectProgress} variant="success" />
```

### Handling Long Text
```tsx
const longTextData = [
  { label: 'Very Long Category Name', value: 85, rightLabel: 'Long Value Description' },
  { label: 'Short', value: 60, rightLabel: '$999,999.99' },
  { label: 'Medium Length', value: 90, rightLabel: 'Complete' },
];

<BarChart data={longTextData} /> // Text automatically truncates with ellipsis
```

## Related Components

- **[Progress]** - For single progress indicators without comparison
- **[ProgressRing]** - For circular progress displays
- **[Badge]** - For status indicators and completion badges
- **[Alert]** - For data-related notifications and status messages

## Implementation Notes

### Source
Built following UI validation showcase patterns with enhanced alignment and overflow handling. Optimized for real-world data visualization scenarios.

### Key Features
- **Perfect Alignment**: Fixed-width labels ensure uniform bar positioning
- **Smooth Animations**: Staggered entry animations with 100ms delays
- **Text Overflow**: Automatic ellipsis truncation maintains clean layout
- **Flexible Data**: Support for mixed colors, custom values, and overrides
- **Self-Sufficient**: Uses only fever design tokens
- **Performance Optimized**: CSS animations with hardware acceleration

### Technical Considerations
- Uses CSS custom properties for all styling
- Animations use `transform` and `width` for smooth performance
- Fixed-width columns prevent layout shift during data updates
- Percentage calculations handle edge cases (negative values, zero, etc.)
- Responsive design adapts to container width

## Design Tokens Used

```css
/* Colors */
--fever-primary: #ef4444;
--fever-success-text: #166534;
--fever-warning-text: #ff6b35;
--fever-error-text: #dc2626;
--fever-background-subtle: #f6f6f6;

/* Typography */
--fever-font-family: "Aeonik Pro", sans-serif;
--fever-text-xs: 0.75rem;
--fever-text-sm: 0.875rem;
--fever-text-base: 1rem;

/* Spacing */
--fever-spacing-1: 0.25rem;
--fever-spacing-2: 0.5rem;
--fever-spacing-3: 0.75rem;
--fever-spacing-4: 1rem;

/* Border Radius */
--fever-radius-full: 9999px;
```

## Testing Checklist

- [x] Component renders correctly
- [x] All variants work as expected (default, success, warning, error, mixed)
- [x] All sizes work as expected (sm, default, lg)
- [x] All spacing options work (tight, default, loose)
- [x] Props are properly typed with TypeScript
- [x] Accessibility requirements met (semantic HTML, proper contrast)
- [x] Responsive behavior verified
- [x] Design tokens properly applied (fever CSS variables)
- [x] Animation states work correctly (animated vs static)
- [x] Text overflow handled gracefully with ellipsis
- [x] Perfect bar alignment regardless of label length
- [x] Edge cases handled (zero values, empty labels, long text)
- [x] Mixed variant allows individual bar colors
- [x] Custom colors override variant colors correctly

---

**Created:** September 30, 2024
**Last Updated:** September 30, 2024
**Source:** UI Validation Showcase Patterns - Enhanced
**Status:** ✅ Complete