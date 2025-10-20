# Metric Card

## Overview
Professional metric card component for dashboards, KPI displays, and data visualization. Features trend indicators with automatic color coding, custom icons, and flexible layouts optimized for responsive grid systems.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | **Required** | Main label for the metric |
| `value` | `string \| number` | **Required** | Primary value to display |
| `change` | `string` | - | Change value (e.g., "+12%", "-0.5%") |
| `trend` | `"up" \| "down" \| "neutral"` | `"neutral"` | Trend direction affecting color coding |
| `icon` | `React.ComponentType` | - | Custom icon component (Lucide, etc.) |
| `variant` | `"elevated" \| "muted" \| "ghost"` | `"elevated"` | Visual style variant |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Overall size affecting text and spacing |
| `showTrendIcon` | `boolean` | `true` | Whether to display trend arrow icon |
| `description` | `string` | - | Additional context text below the change |
| `animated` | `boolean` | `true` | Whether to show hover animations |
| `className` | `string` | - | Additional CSS classes |

## Basic Usage

### Simple Metric Cards
```tsx
<MetricCard
  title="Total Revenue"
  value="$156.2k"
  change="+12.5%"
  trend="up"
  description="from last month"
/>
```

### Dashboard Grid Layout
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <MetricCard title="Active Users" value="12,543" change="+8.2%" trend="up" />
  <MetricCard title="Conversion Rate" value="3.24%" change="-0.5%" trend="down" />
  <MetricCard title="Avg. Order Value" value="$84.32" change="+2.1%" trend="up" />
  <MetricCard title="Bounce Rate" value="34.2%" change="0%" trend="neutral" />
</div>
```

## Advanced Usage

### Size Variants
```tsx
{/* Compact for dense dashboards */}
<MetricCard size="sm" title="CPU Usage" value="75%" change="+5%" trend="up" />

{/* Large for featured metrics */}
<MetricCard
  size="lg"
  title="Monthly Recurring Revenue"
  value="$45,892"
  change="+18.5%"
  trend="up"
  description="Growth continues strong"
/>
```

### Visual Variants
```tsx
{/* Elevated with shadow (default) */}
<MetricCard variant="elevated" title="Sales" value="$24.5k" change="+12%" trend="up" />

{/* Muted background */}
<MetricCard variant="muted" title="Page Views" value="125.4k" change="+8%" trend="up" />

{/* Minimal ghost style */}
<MetricCard variant="ghost" title="API Calls" value="2.4M" change="+15%" trend="up" />
```

### Custom Icons
```tsx
import { Heart, CheckCircle, Star, AlertTriangle } from 'lucide-react';

<MetricCard
  title="Heart Rate"
  value="72 BPM"
  change="+2%"
  trend="up"
  icon={Heart}
  description="Within normal range"
/>

<MetricCard
  title="User Rating"
  value="4.8"
  change="+0.2"
  trend="up"
  icon={Star}
  description="App store rating"
/>
```

### Trend Control
```tsx
{/* Hide trend arrows */}
<MetricCard
  title="Clean Metric"
  value="$12,345"
  change="+5.2%"
  trend="up"
  showTrendIcon={false}
/>

{/* Neutral trends (no color coding) */}
<MetricCard
  title="Temperature"
  value="68°F"
  change="±0°"
  trend="neutral"
  description="Optimal range"
/>

{/* No trend data */}
<MetricCard
  title="Status"
  value="Online"
  description="System operational"
/>
```

## Design System Integration

### Advanced Color System
- **Trend Positive**: Professional Green (`#059669`) - Sophisticated positive trends
- **Trend Negative**: Muted Red (`#dc2626`) - Less alarming negative trends
- **Trend Neutral**: Refined Gray (`#6b7280`) - Neutral states and no change
- **Context-Aware**: Colors automatically adjust based on metric meaning
- **Background**: Uses fever background tokens for consistency
- **Text**: Follows fever typography hierarchy

### Typography Scale
- **Title**: `.fever-text-sm` (14px) - Secondary color for labels
- **Value**: `.fever-text-2xl` (24px) - Bold primary text for metrics
- **Change**: `.fever-text-sm` (14px) - Trend-colored change values
- **Description**: `.fever-text-xs` (12px) - Secondary color for context

### Spacing & Layout
- **Small**: `padding: 0.75rem` - Compact for dense layouts
- **Default**: `padding: 1rem` - Standard dashboard cards
- **Large**: `padding: 1.5rem` - Featured metrics and highlights
- **Icon Size**: 16px for trends, configurable for custom icons

## Accessibility

- [x] **Semantic HTML**: Proper div structure with meaningful text content
- [x] **Color Contrast**: All text colors meet WCAG AA standards
- [x] **Trend Indicators**: Uses both color and directional arrows for accessibility
- [x] **Keyboard Navigation**: Not applicable (display component)
- [x] **Screen Readers**: Clear text hierarchy and semantic order

### Color-Blind Friendly
- **Directional Arrows**: Visual indicators beyond just color
- **Text Context**: Trend information available in text form
- **High Contrast**: Strong color differentiation for trends

## Real-World Examples

### E-commerce Dashboard
```tsx
const ecommerceMetrics = [
  { title: 'Total Revenue', value: '$156.2k', change: '+12.5%', trend: 'up' },
  { title: 'Orders', value: '1,247', change: '+8%', trend: 'up' },
  { title: 'Conversion Rate', value: '3.24%', change: '-0.5%', trend: 'down' },
  { title: 'Cart Abandonment', value: '67.8%', change: '-2.1%', trend: 'down' },
];

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {ecommerceMetrics.map((metric, index) => (
    <MetricCard key={index} {...metric} description="vs last month" />
  ))}
</div>
```

### System Monitoring
```tsx
import { Cpu, HardDrive, Wifi, AlertTriangle } from 'lucide-react';

const systemMetrics = [
  { title: 'CPU Usage', value: '75%', change: '+5%', trend: 'up', icon: Cpu },
  { title: 'Memory', value: '8.2GB', change: '-2%', trend: 'down', icon: HardDrive },
  { title: 'Network', value: '45MB/s', change: '0%', trend: 'neutral', icon: Wifi },
  { title: 'Alerts', value: '3', change: '+1', trend: 'up', icon: AlertTriangle },
];

<div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
  {systemMetrics.map((metric, index) => (
    <MetricCard
      key={index}
      size="sm"
      variant="muted"
      {...metric}
      description="Current status"
    />
  ))}
</div>
```

### SaaS Analytics
```tsx
const saasMetrics = [
  {
    title: 'Monthly Recurring Revenue',
    value: '$45,892',
    change: '+18.5%',
    trend: 'up',
    description: 'Strong growth trajectory'
  },
  {
    title: 'Customer Churn Rate',
    value: '2.8%',
    change: '-0.3%',
    trend: 'down',
    description: 'Retention improving'
  },
  {
    title: 'Net Promoter Score',
    value: '72',
    change: '+4',
    trend: 'up',
    description: 'Customer satisfaction up'
  }
];

<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {saasMetrics.map((metric, index) => (
    <MetricCard key={index} size="lg" {...metric} />
  ))}
</div>
```

## Related Components

- **[BarChart]** - For detailed trend visualization and comparisons
- **[ProgressRing]** - For circular progress and completion metrics
- **[Progress]** - For linear progress and goal tracking
- **[Card]** - For general content containers and layout
- **[Badge]** - For status indicators and labels

## Implementation Notes

### Source
Built following dashboard patterns from UI validation showcase with enhanced trend visualization and responsive grid optimization.

### Key Features
- **Automatic Color Coding**: Trend-based colors for up/down/neutral states
- **Flexible Icons**: Support for any React icon library (Lucide, etc.)
- **Responsive Design**: Optimized for dashboard grid layouts
- **Hover Effects**: Smooth elevation and shadow transitions
- **Self-Sufficient**: Uses only fever design tokens
- **Professional Polish**: Production-ready styling and animations

### Technical Considerations
- Uses CSS custom properties for all styling consistency
- Trend arrows use SVG for crisp rendering at all sizes
- Hover animations use `transform` for optimal performance
- Grid-friendly design prevents layout shift during data updates
- Supports both string and numeric values with proper formatting
- Icon integration supports any component-based icon library
- **Defensive CSS**: Uses `!important` classes to override global CSS conflicts
- **Context-Aware Logic**: Automatically inverts colors for error metrics

### Performance Notes
- Lightweight SVG icons minimize bundle size
- CSS animations use hardware acceleration
- Efficient re-rendering with React.forwardRef
- No external dependencies beyond class-variance-authority

## Design Tokens Used

```css
/* Layout & Structure */
--fever-radius-lg: 0.5rem;
--fever-spacing-1: 0.25rem;
--fever-spacing-2: 0.5rem;
--fever-spacing-3: 0.75rem;
--fever-spacing-4: 1rem;
--fever-spacing-6: 1.5rem;

/* Colors */
--fever-background: #ffffff;
--fever-background-subtle: #f8fafc;
--fever-border: #e2e8f0;
--fever-border-subtle: #f1f5f9;

/* Text Colors */
--fever-text-primary: #0f172a;
--fever-text-secondary: #64748b;
--fever-text-tertiary: #94a3b8;
--fever-success-text: #166534;
--fever-error-text: #ef4444;

/* Typography */
--fever-text-xs: 0.75rem;
--fever-text-sm: 0.875rem;
--fever-text-2xl: 1.5rem;
--fever-text-3xl: 1.875rem;

/* Shadows */
--fever-shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--fever-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
```

## Testing Checklist

- [x] Component renders correctly
- [x] All variants work as expected (elevated, muted, ghost)
- [x] All sizes work as expected (sm, default, lg)
- [x] Trend indicators display proper colors (up: green, down: red, neutral: gray)
- [x] Props are properly typed with TypeScript
- [x] Accessibility requirements met (semantic HTML, color contrast)
- [x] Responsive behavior verified in grid layouts
- [x] Design tokens properly applied (fever CSS variables)
- [x] Hover animations work correctly
- [x] Custom icons integrate properly
- [x] Trend arrows rotate correctly for down trends
- [x] Optional props work as expected (description, change, etc.)
- [x] Text overflow handled gracefully
- [x] Grid layouts maintain consistent alignment
- [x] Loading states and data updates work smoothly

---

**Created:** January 15, 2025
**Last Updated:** January 15, 2025
**Source:** UI Validation Showcase Patterns - Dashboard Cards
**Status:** ✅ Complete