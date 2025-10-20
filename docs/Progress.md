# Progress

## Overview
Progress bars and indicators for showing completion states, loading progress, and user advancement through workflows. Built with accessibility features and smooth animations, supporting both determinate and indeterminate states.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"default" \| "success" \| "warning" \| "error"` | `"default"` | The visual variant of the progress bar |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | The height/size of the progress bar |
| `value` | `number` | `0` | Current progress value (0-100) |
| `max` | `number` | `100` | Maximum progress value |
| `label` | `string` | - | Optional label text displayed above the progress bar |
| `showValue` | `boolean` | `false` | Whether to display the percentage value |
| `indeterminate` | `boolean` | `false` | Whether to show animated loading state for unknown progress |
| `className` | `string` | - | Additional CSS classes |

## Variants

### Default
```tsx
<Progress value={50} />
<Progress value={75} label="Processing..." showValue />
```

### Success
```tsx
<Progress value={90} variant="success" label="Upload Complete" showValue />
```

### Warning
```tsx
<Progress value={60} variant="warning" label="Storage Almost Full" showValue />
```

### Error
```tsx
<Progress value={25} variant="error" label="Failed Operations" showValue />
```

## Sizes

```tsx
<Progress value={50} size="sm" label="Small" />
<Progress value={65} size="default" label="Default" />
<Progress value={80} size="lg" label="Large" />
```

## States

### Determinate Progress
```tsx
<Progress value={30} label="Installing..." showValue />
<Progress value={65} label="Processing..." showValue />
<Progress value={100} label="Complete!" showValue />
```

### Indeterminate Progress
```tsx
<Progress indeterminate label="Loading..." />
<Progress indeterminate variant="success" label="Processing..." />
<Progress indeterminate variant="warning" label="Uploading..." />
```

## Design System Integration

### Colors Used
- **Default**: Fever Red (`#ef4444`) - Primary brand color
- **Success**: Success Green (`#166534`) - Completion states
- **Warning**: Warning Orange (`#ff6b35`) - Caution states
- **Error**: Dark Red (`#dc2626`) with light red track (`#fee2e2`) - Error states

### Typography
- **Font**: Aeonik Pro
- **Label**: `.fever-text-sm` with medium weight
- **Value**: `.fever-text-sm` with secondary color

### Spacing
- **Container**: Full width with optional header spacing
- **Track Height**: 4px (sm), 8px (default), 12px (lg)
- **Margins**: Uses fever spacing tokens

## Accessibility

- [x] **Keyboard Navigation**: Not applicable (display component)
- [x] **Screen Readers**: Proper `role="progressbar"` and ARIA attributes
- [x] **Focus States**: Not applicable (display component)
- [x] **Color Contrast**: High contrast progress bars meet WCAG AA standards
- [x] **Semantic HTML**: Uses appropriate progress bar semantics

### ARIA Support
- `role="progressbar"` for screen readers
- `aria-valuenow` for current value (not set for indeterminate)
- `aria-valuemin="0"` and `aria-valuemax` for value range
- `aria-label` for accessible labeling

## Usage Examples

### Basic Usage
```tsx
import { Progress } from '@fever/components';

function MyComponent() {
  return (
    <Progress value={50} />
  );
}
```

### With Labels and Values
```tsx
import { Progress } from '@fever/components';

function UploadProgress() {
  const [progress, setProgress] = useState(0);

  return (
    <Progress
      value={progress}
      label="Uploading files..."
      showValue
    />
  );
}
```

### Loading States
```tsx
import { Progress } from '@fever/components';

function LoadingExample() {
  return (
    <div>
      <Progress indeterminate label="Loading data..." />
      <Progress
        indeterminate
        variant="success"
        label="Processing..."
        size="lg"
      />
    </div>
  );
}
```

### Multi-step Process
```tsx
import { Progress } from '@fever/components';

function MultiStepForm({ currentStep, totalSteps }) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <Progress
      value={progress}
      label={`Step ${currentStep} of ${totalSteps}`}
      showValue
      variant={progress === 100 ? "success" : "default"}
    />
  );
}
```

## Related Components

- **[Spinner]** - For simple loading indicators without progress tracking
- **[Alert]** - For completion notifications and status messages
- **[Badge]** - For status indicators and completion badges

## Implementation Notes

### Source
Extracted from UI Validation showcase section: **Data Display** (inferred - component designed to match Fever design system patterns)

### Key Features
- Smooth width transitions with CSS animations
- Indeterminate loading animation
- Responsive design with multiple size options
- Self-sufficient styling using fever tokens
- Accessibility-first implementation

### Technical Considerations
- Uses CSS custom properties for all styling
- Animations are hardware-accelerated for smooth performance
- Percentage calculations handle edge cases (negative values, exceeding max)
- Indeterminate animation optimized for performance

## Design Tokens Used

```css
/* Colors */
--fever-primary: #ef4444;
--fever-success-text: #166534;
--fever-warning-text: #ff6b35;
--fever-background-subtle: #f6f6f6;

/* Typography */
--fever-text-sm: 0.875rem;
--fever-font-medium: 500;

/* Spacing */
--fever-spacing-1: 0.25rem;
--fever-spacing-2: 0.5rem;

/* Border Radius */
--fever-radius-full: 9999px;
```

## Testing Checklist

- [x] Component renders correctly
- [x] All variants work as expected (default, success, warning, error)
- [x] All sizes work as expected (sm, default, lg)
- [x] Props are properly typed with TypeScript
- [x] Accessibility requirements met (ARIA attributes)
- [x] Responsive behavior verified
- [x] Design tokens properly applied (fever CSS variables)
- [x] Error states handled gracefully (negative values, exceeding max)
- [x] Indeterminate animation works smoothly
- [x] Label and value display work correctly

---

**Created:** September 30, 2024
**Last Updated:** September 30, 2024
**Source:** Custom Design - Fever Design System Patterns
**Status:** ✅ Complete