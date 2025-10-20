# Search

## Overview
Interactive search input component with built-in icons, clear functionality, loading states, and customizable layouts. Built for versatile search experiences with comprehensive keyboard navigation and accessibility features.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"default" \| "filled" \| "outlined"` | `"default"` | The visual style variant of the search input |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | The size of the search input |
| `state` | `"default" \| "loading" \| "success" \| "error"` | `"default"` | The current state of the search input |
| `placeholder` | `string` | `"Search..."` | Placeholder text displayed when input is empty |
| `onSearch` | `(value: string) => void` | - | Callback fired when Enter key is pressed |
| `onClear` | `() => void` | - | Callback fired when clear button is clicked |
| `showClearButton` | `boolean` | `true` | Whether to show the clear button when input has value |
| `loading` | `boolean` | `false` | Whether to show loading state with spinner |
| `icon` | `React.ReactNode` | - | Custom icon to display (overrides leftIcon) |
| `leftIcon` | `React.ReactNode` | - | Custom icon for left side of input |
| `rightIcon` | `React.ReactNode` | - | Custom icon for right side of input |
| `containerClassName` | `string` | - | Additional CSS classes for the container |
| `className` | `string` | - | Additional CSS classes for the input element |

## Variants

### Default
```tsx
<Search placeholder="Search anything..." />
<Search placeholder="Find users..." />
```

### Filled
```tsx
<Search variant="filled" placeholder="Search with filled background..." />
```

### Outlined
```tsx
<Search variant="outlined" placeholder="Search with thick border..." />
```

## Sizes

```tsx
<Search size="sm" placeholder="Small search..." />
<Search size="default" placeholder="Default search..." />
<Search size="lg" placeholder="Large search..." />
```

## States

### Loading State
```tsx
<Search loading placeholder="Searching..." />
<Search loading value="Loading query..." />
```

### Success and Error States
```tsx
<Search state="success" placeholder="Successful search..." />
<Search state="error" placeholder="Error in search..." />
```

## Custom Icons

### Left Icon Override
```tsx
<Search
  placeholder="Search users..."
  leftIcon={
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 10c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4Z" fill="currentColor"/>
    </svg>
  }
/>
```

### Right Icon
```tsx
<Search
  placeholder="Search with filter..."
  rightIcon={
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M1 1h14l-6 7v5l-2 2v-7L1 1Z" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
  }
/>
```

## Interactive Features

### Search Callbacks
```tsx
<Search
  placeholder="Try typing and pressing Enter..."
  onSearch={(value) => console.log(`Searching for: "${value}"`)}
  onClear={() => console.log('Search cleared!')}
/>
```

### Without Clear Button
```tsx
<Search
  placeholder="No clear button..."
  showClearButton={false}
/>
```

## Design System Integration

### Colors Used
- **Default**: Fever primary (`#ef4444`) for focus states and icons
- **Success**: Success Green (`#166534`) for success state borders and icons
- **Error**: Error Red (`#dc2626`) for error state borders and text
- **Backgrounds**: Uses fever background tokens for variants

### Typography
- **Font**: Aeonik Pro
- **Input Text**: `.fever-text-base` for default, `.fever-text-sm` for small, `.fever-text-lg` for large
- **Placeholder**: Muted text color following fever design tokens

### Spacing
- **Internal Padding**: Uses fever spacing tokens for consistent spacing
- **Icon Spacing**: Balanced spacing between icons and text
- **Heights**: 32px (sm), 40px (default), 48px (lg)

## Accessibility

- [x] **Keyboard Navigation**: Full keyboard support with Enter to search
- [x] **Screen Readers**: Proper input labeling and ARIA attributes
- [x] **Focus States**: Clear focus indicators with fever red focus rings
- [x] **Color Contrast**: All text and icons meet WCAG AA standards
- [x] **Semantic HTML**: Uses proper input element with search type

### ARIA Support
- Input automatically gets `type="text"` for maximum compatibility
- Clear button has `aria-label="Clear search"` for screen readers
- Loading state provides visual feedback without breaking screen reader flow
- Focus management handled automatically by browser

### Keyboard Support
- **Enter Key**: Triggers onSearch callback with current value
- **Tab Navigation**: Natural tab order through input and clear button
- **Escape**: Can be handled externally to clear or close search

## Usage Examples

### Basic Usage
```tsx
import { Search } from '@fever/components';

function MyComponent() {
  return (
    <Search placeholder="Search products..." />
  );
}
```

### Controlled Search with State
```tsx
import { Search } from '@fever/components';
import { useState } from 'react';

function SearchExample() {
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (value) => {
    setIsLoading(true);
    try {
      // Perform search
      console.log('Searching for:', value);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Search
      value={searchValue}
      onChange={(e) => setSearchValue(e.target.value)}
      onSearch={handleSearch}
      loading={isLoading}
      placeholder="Search anything..."
    />
  );
}
```

### Advanced Search with Custom Icons
```tsx
import { Search } from '@fever/components';

function AdvancedSearch() {
  return (
    <div className="space-y-4">
      <Search
        variant="filled"
        size="lg"
        placeholder="Search users..."
        leftIcon={<UserIcon />}
        onSearch={(value) => searchUsers(value)}
      />

      <Search
        variant="outlined"
        placeholder="Search with filters..."
        rightIcon={<FilterIcon />}
        onSearch={(value) => searchWithFilters(value)}
      />
    </div>
  );
}
```

### Search with Different States
```tsx
import { Search } from '@fever/components';

function SearchStates() {
  return (
    <div className="space-y-4">
      {/* Loading state */}
      <Search
        loading
        placeholder="Searching..."
        value="current search"
      />

      {/* Success state */}
      <Search
        state="success"
        placeholder="Search completed successfully"
      />

      {/* Error state */}
      <Search
        state="error"
        placeholder="Search failed, please try again"
      />
    </div>
  );
}
```

## Related Components

- **[Input]** - For basic text input without search-specific features
- **[Button]** - For search submit buttons in forms
- **[Spinner]** - For loading states in search results
- **[Alert]** - For search error messages and notifications

## Implementation Notes

### Source
Built from scratch following fever design system patterns, inspired by modern search input patterns and optimized for the fever component architecture.

### Key Features
- Controlled and uncontrolled input support
- Built-in loading states with animated spinner
- Customizable icons with proper sizing
- Responsive design across all breakpoints
- Self-sufficient styling using fever tokens
- Accessibility-first implementation

### Technical Considerations
- Uses forwardRef for proper ref handling
- Supports both controlled and uncontrolled usage patterns
- Optimized icon sizing for different input sizes
- Smooth transitions for state changes
- Proper event handling for search and clear actions

## Design Tokens Used

```css
/* Colors */
--fever-primary: #ef4444;
--fever-success-text: #166534;
--fever-error-text: #dc2626;
--fever-text-primary: #000000;
--fever-text-muted: #6b7280;
--fever-background-default: #ffffff;
--fever-background-subtle: #f6f6f6;
--fever-background-hover: #f3f4f6;
--fever-border-default: #d1d5db;
--fever-border-hover: #9ca3af;

/* Typography */
--fever-font-family: "Aeonik Pro", sans-serif;
--fever-text-sm: 0.875rem;
--fever-text-base: 1rem;
--fever-text-lg: 1.125rem;

/* Spacing */
--fever-spacing-1: 0.25rem;
--fever-spacing-2: 0.5rem;
--fever-spacing-3: 0.75rem;
--fever-spacing-4: 1rem;

/* Border Radius */
--fever-radius-sm: 0.25rem;
--fever-radius-md: 0.375rem;
```

## Testing Checklist

- [x] Component renders correctly
- [x] All variants work as expected (default, filled, outlined)
- [x] All sizes work as expected (sm, default, lg)
- [x] All states work as expected (default, loading, success, error)
- [x] Props are properly typed with TypeScript
- [x] Accessibility requirements met (ARIA attributes, keyboard support)
- [x] Responsive behavior verified
- [x] Design tokens properly applied (fever CSS variables)
- [x] Custom icons render correctly in all positions
- [x] Loading state animation works smoothly
- [x] Clear button functionality works correctly
- [x] Search callback triggered on Enter key
- [x] Controlled and uncontrolled usage both supported

---

**Created:** September 30, 2024
**Last Updated:** September 30, 2024
**Source:** Custom Design - Fever Design System Patterns
**Status:** ✅ Complete