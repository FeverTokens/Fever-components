# Icon Integration Requirements

## ⚠️ Important: CSS Integration Required

The fever-components Icon system requires proper CSS integration in the host project to display colors correctly.

## The Issue

The Icon component uses Lucide React icons with CSS variables for colors, but these CSS variables must be defined in the host project's CSS. The fever-components library cannot enforce CSS loading order or override existing styles.

## Working Example

In `ui-validation` page, icons work because:

1. **Imports `globals-enhanced.css`** with proper CSS variables:
   ```css
   --icon-success: #166534;
   --icon-warning: #92400e;
   --icon-error: #ef4444;
   --accent-default: #ef4444;
   ```

2. **Uses CSS classes directly**:
   ```jsx
   <CheckCircle className="w-6 h-6 icon-success" />
   ```

## Integration Steps

### Option 1: Use CSS Classes (Recommended)
Import Lucide React directly and use CSS classes:

```jsx
import { CheckCircle, AlertTriangle, Heart, Star } from 'lucide-react';

// In your component:
<CheckCircle className="w-6 h-6 icon-success" />
<AlertTriangle className="w-6 h-6 icon-warning" />
<Heart className="w-6 h-6 icon-error" />
<Star className="w-6 h-6 icon-accent" />
```

### Option 2: Use CSS Variables with Inline Styles
```jsx
<CheckCircle
  className="w-6 h-6"
  style={{ color: 'var(--icon-success, #166534)' }}
/>
```

### Option 3: Required CSS Variables
If using the fever Icon wrapper, ensure these CSS variables are defined:

```css
:root {
  --icon-default: #0f172a;
  --icon-secondary: #64748b;
  --icon-success: #166534;
  --icon-warning: #92400e;
  --icon-error: #ef4444;
  --icon-hover: #f87171;
  --icon-inverse: #ffffff;
  --accent-default: #ef4444;
}

.icon-default { color: var(--icon-default); }
.icon-secondary { color: var(--icon-secondary); }
.icon-success { color: var(--icon-success); }
.icon-warning { color: var(--icon-warning); }
.icon-error { color: var(--icon-error); }
.icon-accent { color: var(--accent-default); }
.icon-hover { color: var(--icon-hover); }
.icon-inverse { color: var(--icon-inverse); }
```

## Icon Components Available

The fever-components library provides:

- `Icon` - Wrapper component (requires CSS integration)
- `FeverIcons` - Object with all Lucide React exports organized by category

```jsx
import { Icon, FeverIcons } from '../../fever-components/src/components/Icons';

// Available categories:
FeverIcons.play          // Actions
FeverIcons.home          // Navigation
FeverIcons.checkCircle   // Status & Feedback
FeverIcons.file          // Content & Media
FeverIcons.mail          // Communication
FeverIcons.trendingUp    // Business & Analytics
```

## Size Classes

Use Tailwind-style size classes:
- `w-3 h-3` (12px) - xs
- `w-4 h-4` (16px) - sm/default
- `w-5 h-5` (20px) - lg
- `w-6 h-6` (24px) - xl
- `w-8 h-8` (32px) - 2xl

## Recommendation

For maximum compatibility, use **Option 1** (direct Lucide React with CSS classes) as shown in the `ui-validation` page example.