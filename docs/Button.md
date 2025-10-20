# Button Component

## Overview

The Button component provides a comprehensive set of interactive buttons extracted from the UI validation showcase. It includes all essential variants and sizes with proper Fever design system integration.

## Features

- **Multiple Variants**: Primary, secondary, ghost, and destructive styles
- **Flexible Sizing**: Small, default, large, and icon-specific sizes
- **Loading States**: Built-in loading spinner support
- **Icon Support**: Easy integration with Font Awesome 6 icons
- **Accessibility**: Proper focus states and keyboard navigation
- **TypeScript**: Full type safety with IntelliSense support

## Usage

### Basic Usage

```tsx
import { Button } from '@fever/components';

function MyComponent() {
  return (
    <div>
      <Button>Default Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      <Button variant="ghost">Ghost Button</Button>
    </div>
  );
}
```

### With Icons

```tsx
import { Button, Icon, FeverIcons } from '@fever/components';

function ButtonsWithIcons() {
  return (
    <div>
      <Button>
        <Icon icon={FeverIcons.play} className="mr-2" size="sm" />
        Play Video
      </Button>

      <Button variant="secondary">
        <Icon icon={FeverIcons.download} className="mr-2" size="sm" />
        Download
      </Button>

      <Button variant="ghost" size="icon">
        <Icon icon={FeverIcons.settings} size="sm" />
      </Button>
    </div>
  );
}
```

### Loading States

```tsx
import { Button } from '@fever/components';

function LoadingButton() {
  const [loading, setLoading] = useState(false);

  return (
    <Button
      loading={loading}
      onClick={() => {
        setLoading(true);
        // Simulate async operation
        setTimeout(() => setLoading(false), 2000);
      }}
    >
      {loading ? 'Loading...' : 'Load Data'}
    </Button>
  );
}
```

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'destructive'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'default' \| 'lg' \| 'icon' \| 'icon-sm'` | `'default'` | Button size |
| `loading` | `boolean` | `false` | Shows loading spinner and disables button |
| `disabled` | `boolean` | `false` | Disables the button |
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Button content |
| `onClick` | `(event: MouseEvent) => void` | - | Click handler |

All standard HTML button attributes are also supported.

## Variants

### Primary
The default button style with Fever red background. Use for primary actions.

```tsx
<Button variant="primary">Primary Action</Button>
```

### Secondary
Outlined button with Fever red border. Use for secondary actions.

```tsx
<Button variant="secondary">Secondary Action</Button>
```

### Ghost
Transparent button with subtle hover effects. Use for tertiary actions.

```tsx
<Button variant="ghost">Ghost Action</Button>
```

### Destructive
Red background for destructive actions like delete operations.

```tsx
<Button variant="destructive">Delete Item</Button>
```

## Sizes

### Small
Compact button for tight layouts.

```tsx
<Button size="sm">Small Button</Button>
```

### Default
Standard button size for most use cases.

```tsx
<Button>Default Button</Button>
```

### Large
Larger button for prominent actions.

```tsx
<Button size="lg">Large Button</Button>
```

### Icon
Square button designed for single icons.

```tsx
<Button size="icon">
  <Icon icon={FeverIcons.heart} size="sm" />
</Button>
```

### Icon Small
Compact square button for icons in tight layouts.

```tsx
<Button size="icon-sm">
  <Plus className="w-3 h-3" />
</Button>
```

## Design System Integration

The Button component integrates seamlessly with the Fever design system:

- **Colors**: Uses Fever red (`#ef4444`) as the primary color
- **Typography**: Aeonik Pro font family with proper weights
- **Spacing**: Consistent padding using design tokens
- **Focus States**: Fever red focus rings with proper accessibility
- **Hover Effects**: Subtle transform and shadow effects
- **Transitions**: Smooth animations using design system timing

## Accessibility

- **Keyboard Navigation**: Full keyboard support with proper focus indicators
- **Screen Readers**: Semantic button elements with proper labeling
- **Color Contrast**: WCAG AA compliant color combinations
- **Focus Management**: Clear focus states with Fever red focus rings
- **Disabled States**: Proper disabled state handling

## Examples

### Form Actions
```tsx
<div className="flex gap-3">
  <Button type="submit">Save Changes</Button>
  <Button variant="secondary" type="button">Cancel</Button>
</div>
```

### Card Actions
```tsx
<div className="flex justify-between items-center">
  <Button variant="ghost" size="sm">View Details</Button>
  <div className="flex gap-2">
    <Button size="icon-sm" variant="ghost">
      <Edit className="w-3 h-3" />
    </Button>
    <Button size="icon-sm" variant="destructive">
      <Icon icon={FeverIcons.trash} size="xs" />
    </Button>
  </div>
</div>
```

### Loading Operations
```tsx
function DataLoader() {
  const [loading, setLoading] = useState(false);

  const handleLoad = async () => {
    setLoading(true);
    try {
      await fetchData();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button loading={loading} onClick={handleLoad}>
      Load Data
    </Button>
  );
}
```

## Source

Extracted from the Interactive Elements section of the UI validation showcase (`/app/ui-validation/page.tsx`, lines 214-308).

## Dependencies

- `class-variance-authority` - For variant management
- `clsx` - For conditional class names
- `tailwind-merge` - For Tailwind class merging
- `@fortawesome/react-fontawesome` - For Font Awesome 6 icons

## Notes

- The loading spinner requires the `.loading-spinner` CSS class to be available
- All CSS classes are defined in `globals-enhanced.css` using design tokens
- Icon components should be imported from `@fever/components` as `FeverIcons`
- The component forwards refs for advanced use cases