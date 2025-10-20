# Badge Component

## Overview

The Badge component provides versatile status indicators, count badges, and removable tags extracted from the Data Display section of the UI validation showcase. It includes comprehensive variants with proper Fever design system integration.

## Features

- **Multiple Variants**: Success, warning, error, neutral, and primary styles
- **Flexible Sizing**: Small, default, and count-specific sizes
- **Status Dots**: Optional colored status indicators
- **Removable Tags**: Built-in remove functionality with X button
- **Count Badges**: Specialized badges for notification counts
- **Hover Effects**: Subtle scale and shadow animations
- **TypeScript**: Full type safety with IntelliSense support

## Usage

### Basic Usage

```tsx
import { Badge } from '@fever/components';

function MyComponent() {
  return (
    <div>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="error">Failed</Badge>
    </div>
  );
}
```

### Count Badges

```tsx
import { Badge } from '@fever/components';
import { Mail, Bell, ShoppingCart } from 'lucide-react';

function NotificationBadges() {
  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2">
        <Mail className="w-5 h-5" />
        <span>Messages</span>
        <Badge size="count" count={3} />
      </div>

      <div className="flex items-center gap-2">
        <Bell className="w-5 h-5" />
        <span>Notifications</span>
        <Badge size="count" count={12} />
      </div>

      <div className="flex items-center gap-2">
        <ShoppingCart className="w-5 h-5" />
        <span>Cart</span>
        <Badge size="count" count="99+" />
      </div>
    </div>
  );
}
```

### Removable Tags

```tsx
import { Badge } from '@fever/components';

function TagList() {
  const [tags, setTags] = useState(['React', 'TypeScript', 'Next.js']);

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge
          key={tag}
          variant="primary"
          removable
          onRemove={() => removeTag(tag)}
          showDot={false}
        >
          {tag}
        </Badge>
      ))}
    </div>
  );
}
```

### Badges without Status Dots

```tsx
import { Badge } from '@fever/components';

function SimpleLabels() {
  return (
    <div>
      <Badge variant="success" showDot={false}>Verified</Badge>
      <Badge variant="warning" showDot={false}>Review</Badge>
      <Badge variant="error" showDot={false}>Rejected</Badge>
    </div>
  );
}
```

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'success' \| 'warning' \| 'error' \| 'neutral' \| 'primary'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'default' \| 'count'` | `'default'` | Badge size |
| `showDot` | `boolean` | `true` | Whether to show status dot indicator |
| `removable` | `boolean` | `false` | Whether badge is removable (shows X button) |
| `onRemove` | `() => void` | - | Callback when remove button is clicked |
| `count` | `string \| number` | - | Content for count badges |
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Badge content |

All standard HTML span attributes are also supported.

## Variants

### Success
Green background with success styling. Use for positive status indicators.

```tsx
<Badge variant="success">Active</Badge>
<Badge variant="success">Verified</Badge>
<Badge variant="success">Completed</Badge>
```

### Warning
Orange background with warning styling. Use for cautionary status indicators.

```tsx
<Badge variant="warning">Pending</Badge>
<Badge variant="warning">Review</Badge>
<Badge variant="warning">Limited</Badge>
```

### Error
Red background with error styling. Use for negative status indicators.

```tsx
<Badge variant="error">Failed</Badge>
<Badge variant="error">Rejected</Badge>
<Badge variant="error">Expired</Badge>
```

### Neutral
Gray background for neutral status indicators.

```tsx
<Badge variant="neutral">Draft</Badge>
<Badge variant="neutral">Inactive</Badge>
<Badge variant="neutral">Archived</Badge>
```

### Primary
Fever red accent styling. Use for featured or important status indicators.

```tsx
<Badge variant="primary">Featured</Badge>
<Badge variant="primary">Premium</Badge>
<Badge variant="primary">Popular</Badge>
```

## Sizes

### Small
Compact badge for tight layouts.

```tsx
<Badge size="sm" variant="success">New</Badge>
```

### Default
Standard badge size for most use cases.

```tsx
<Badge variant="primary">Standard</Badge>
```

### Count
Specialized size for notification counts and numerical indicators.

```tsx
<Badge size="count" count={42} />
<Badge size="count" count="99+" />
```

## Status Dots

Badges include optional colored dots that match the variant styling:

```tsx
{/* With status dot (default) */}
<Badge variant="success">Active</Badge>

{/* Without status dot */}
<Badge variant="success" showDot={false}>Active</Badge>
```

The status dots use semantic colors:
- **Success**: Dark green dot
- **Warning**: Orange dot
- **Error**: Red dot
- **Neutral**: Gray dot
- **Primary**: Fever red dot

## Removable Functionality

Badges can be made removable with a built-in X button:

```tsx
<Badge
  variant="primary"
  removable
  onRemove={() => handleRemove()}
>
  Removable Tag
</Badge>
```

The remove button:
- Stops event propagation to prevent parent click handlers
- Has hover effects (background change to red)
- Scales on group hover for better visual feedback
- Includes proper accessibility markup

## Design System Integration

The Badge component integrates seamlessly with the Fever design system:

- **Colors**: Uses proper Fever status colors with CSS custom properties
- **Typography**: Aeonik Pro font family with caption sizing
- **Spacing**: Consistent padding using design tokens
- **Hover Effects**: Subtle scale transform and shadow elevation
- **Transitions**: Smooth animations using design system timing
- **Focus States**: Proper accessibility for interactive elements

## Accessibility

- **Semantic Elements**: Uses span elements with proper role attributes
- **Color Contrast**: WCAG AA compliant color combinations
- **Interactive Elements**: Removable badges have proper button semantics
- **Keyboard Support**: Remove buttons are keyboard accessible
- **Screen Readers**: Appropriate labeling for assistive technologies

## Examples

### Status Dashboard
```tsx
function StatusDashboard() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span>Server Status:</span>
        <Badge variant="success">Online</Badge>
      </div>

      <div className="flex items-center gap-3">
        <span>Database:</span>
        <Badge variant="warning">Maintenance</Badge>
      </div>

      <div className="flex items-center gap-3">
        <span>API:</span>
        <Badge variant="error">Offline</Badge>
      </div>
    </div>
  );
}
```

### Product Tags
```tsx
function ProductTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge
          key={tag}
          variant="neutral"
          size="sm"
          showDot={false}
        >
          {tag}
        </Badge>
      ))}
    </div>
  );
}
```

### User Notifications
```tsx
function UserNotifications() {
  return (
    <nav className="flex items-center gap-4">
      <div className="flex items-center gap-1">
        <Mail className="w-5 h-5" />
        <Badge size="count" count={5} />
      </div>

      <div className="flex items-center gap-1">
        <Bell className="w-5 h-5" />
        <Badge size="count" count={23} />
      </div>
    </nav>
  );
}
```

## Source

Extracted from the Badges & Tags section of the UI validation showcase (`/app/ui-validation/page.tsx`, lines 1333-1412).

## Dependencies

- `class-variance-authority` - For variant management
- `clsx` - For conditional class names
- `tailwind-merge` - For CSS class merging
- `lucide-react` - For the X icon in removable badges

## Notes

- Status dots are automatically sized based on the badge size
- Count badges automatically hide status dots and override children with count prop
- The component uses CSS custom properties from the design system
- Hover effects include both scale transform and shadow elevation
- Remove functionality includes click event stopPropagation to prevent unwanted parent interactions