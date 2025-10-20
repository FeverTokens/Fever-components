# [Component Name]

## Overview
Brief description of the component and its purpose within the Fever design system.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `string` | `"default"` | The visual variant of the component |
| `size` | `string` | `"md"` | The size of the component |
| `disabled` | `boolean` | `false` | Whether the component is disabled |
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Child elements |

## Variants

### Default
```tsx
<ComponentName>Default variant</ComponentName>
```

### Primary
```tsx
<ComponentName variant="primary">Primary variant</ComponentName>
```

### Secondary
```tsx
<ComponentName variant="secondary">Secondary variant</ComponentName>
```

## Sizes

```tsx
<ComponentName size="sm">Small</ComponentName>
<ComponentName size="md">Medium (default)</ComponentName>
<ComponentName size="lg">Large</ComponentName>
```

## States

### Default State
```tsx
<ComponentName>Normal state</ComponentName>
```

### Disabled State
```tsx
<ComponentName disabled>Disabled state</ComponentName>
```

### Loading State (if applicable)
```tsx
<ComponentName loading>Loading state</ComponentName>
```

## Design System Integration

### Colors Used
- **Primary**: Fever Red (`#ef4444`)
- **Success**: Success Green (`#166534`)
- **Warning**: Warning Orange (`#ff6b35`)
- **Error**: Error Red (`#ef4444`)

### Typography
- **Font**: Aeonik Pro
- **Classes**: `.text-label`, `.text-caption`, etc.

### Spacing
- **Padding**: Uses design system spacing tokens
- **Margins**: Consistent with design system

## Accessibility

- [ ] **Keyboard Navigation**: Supports tab navigation
- [ ] **Screen Readers**: Proper ARIA labels and roles
- [ ] **Focus States**: Visible focus indicators with Fever red
- [ ] **Color Contrast**: Meets WCAG AA standards
- [ ] **Semantic HTML**: Uses appropriate HTML elements

## Usage Examples

### Basic Usage
```tsx
import { ComponentName } from '@fever/components';

function MyComponent() {
  return (
    <ComponentName>
      Basic usage example
    </ComponentName>
  );
}
```

### Advanced Usage
```tsx
import { ComponentName } from '@fever/components';

function AdvancedExample() {
  return (
    <ComponentName
      variant="primary"
      size="lg"
      onClick={() => console.log('clicked')}
    >
      Advanced usage example
    </ComponentName>
  );
}
```

### With Form Integration
```tsx
import { ComponentName } from '@fever/components';

function FormExample() {
  return (
    <form>
      <ComponentName
        name="example"
        required
        aria-describedby="example-help"
      >
        Form integration example
      </ComponentName>
      <p id="example-help">Helper text for the component</p>
    </form>
  );
}
```

## Related Components

- **[Related Component 1]** - Brief description of relationship
- **[Related Component 2]** - Brief description of relationship

## Implementation Notes

### Source
Extracted from UI Validation showcase section: **[Section Name]**

### Key Features
- Feature 1
- Feature 2
- Feature 3

### Technical Considerations
- Implementation detail 1
- Implementation detail 2
- Browser compatibility notes

## Design Tokens Used

```css
/* Colors */
--accent-default: #ef4444;
--text-success: #166534;
--text-warning: #ff6b35;

/* Typography */
--font-family-base: 'Aeonik Pro', sans-serif;
--font-size-label: 14px;

/* Spacing */
--space-sm: 0.5rem;
--space-md: 1rem;
```

## Testing Checklist

- [ ] Component renders correctly
- [ ] All variants work as expected
- [ ] Props are properly typed
- [ ] Accessibility requirements met
- [ ] Responsive behavior verified
- [ ] Design tokens properly applied
- [ ] Error states handled gracefully

---

**Created:** [Date]
**Last Updated:** [Date]
**Source:** UI Validation - [Section Name]
**Status:** [Status]