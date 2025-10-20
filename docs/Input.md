# Input Component

Flexible input components extracted from the UI validation showcase with Fever design system integration.

## Components

- `Input` - Standard text input with full feature support
- `Textarea` - Multi-line text input with same styling system

## Features

- **Multiple Input Types**: text, email, password, search, url, and more
- **Icon Support**: Left-aligned icons with proper spacing
- **Validation States**: error, success, and default states
- **Helper Text**: Support for helper text, error messages, and success messages
- **Accessibility**: Automatic ID generation and proper label association
- **Forward Refs**: Full ref forwarding support for form libraries

## Basic Usage

```tsx
import { Input, Textarea } from '@fever/components';

// Basic input
<Input
  label="Email"
  type="email"
  placeholder="user@example.com"
/>

// Input with icon
<Input
  label="Search"
  type="search"
  placeholder="Search..."
  icon={<Search className="w-4 h-4" />}
/>

// Textarea
<Textarea
  label="Description"
  rows={4}
  placeholder="Enter description..."
/>
```

## Props

### Input Props

```tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;           // Input label text
  helperText?: string;      // Helper text below input
  errorText?: string;       // Error message (overrides variant)
  successText?: string;     // Success message (overrides variant)
  icon?: React.ReactNode;   // Icon element for input
  variant?: 'default' | 'error' | 'success';
}
```

### Textarea Props

```tsx
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;           // Textarea label text
  helperText?: string;      // Helper text below textarea
  errorText?: string;       // Error message (overrides variant)
  successText?: string;     // Success message (overrides variant)
  variant?: 'default' | 'error' | 'success';
}
```

## Examples

### Input Types

```tsx
// Text input
<Input label="Name" type="text" placeholder="Enter your name" />

// Email input
<Input label="Email" type="email" placeholder="user@example.com" />

// Password input
<Input label="Password" type="password" placeholder="Enter password" />

// Search input
<Input label="Search" type="search" placeholder="Search..." />

// URL input
<Input label="Website" type="url" placeholder="https://example.com" />
```

### With Icons

```tsx
import { Mail, Lock, Search, User } from 'lucide-react';

<Input
  label="Email"
  type="email"
  icon={<Mail className="w-4 h-4" />}
  placeholder="user@example.com"
/>

<Input
  label="Password"
  type="password"
  icon={<Lock className="w-4 h-4" />}
  placeholder="Enter password"
/>

<Input
  label="Username"
  icon={<User className="w-4 h-4" />}
  placeholder="Enter username"
/>
```

### Validation States

```tsx
// Error state
<Input
  label="Email"
  type="email"
  value="invalid-email"
  errorText="Please enter a valid email address"
/>

// Success state
<Input
  label="Email"
  type="email"
  value="user@example.com"
  successText="Email verified successfully"
/>

// Disabled state
<Input
  label="Disabled"
  placeholder="This field is disabled"
  disabled
/>
```

### Helper Text

```tsx
<Input
  label="Username"
  helperText="Must be 3-20 characters long and contain only letters, numbers, and underscores"
  placeholder="Enter username"
/>

<Input
  label="Website URL"
  type="url"
  helperText="Include the full URL with protocol (https://)"
  placeholder="https://example.com"
/>
```

### Textarea Examples

```tsx
// Basic textarea
<Textarea
  label="Description"
  rows={4}
  placeholder="Enter description..."
/>

// With helper text
<Textarea
  label="Comments"
  rows={3}
  helperText="Maximum 500 characters"
  placeholder="Add your comments..."
/>

// With error
<Textarea
  label="Required Field"
  rows={4}
  errorText="This field is required"
/>
```

### Controlled Inputs

```tsx
const [values, setValues] = useState({
  email: '',
  description: ''
});

<Input
  label="Email"
  type="email"
  value={values.email}
  onChange={(e) => setValues(prev => ({ ...prev, email: e.target.value }))}
/>

<Textarea
  label="Description"
  rows={4}
  value={values.description}
  onChange={(e) => setValues(prev => ({ ...prev, description: e.target.value }))}
/>
```

## CSS Classes Used

These components use the following CSS classes from `globals-enhanced.css`:

### Base Classes
- `.input` - Base input styling
- `.label` - Label styling

### Validation Classes
- `.input-error` - Error state styling
- `.input-success` - Success state styling

### Icon Classes
- `.input-group` - Container for input with icon
- `.input-with-icon` - Input with left padding for icon
- `.input-icon` - Icon positioning and styling

### Helper Text Classes
- `.input-error-text` - Error message styling
- `.input-success-text` - Success message styling

## Design System Integration

### Colors
- **Focus State**: Fever red border with subtle shadow
- **Error State**: Red border and text using design system error color
- **Success State**: Green border and text using design system success color
- **Disabled State**: Muted background and disabled text color

### Typography
- **Labels**: Medium weight, small size (14px)
- **Input Text**: Regular weight, small size (14px)
- **Helper Text**: Small size (12px) with appropriate semantic colors

### Spacing
- **Padding**: Medium horizontal, small vertical padding
- **Icon Spacing**: Left padding adjusted for icon size
- **Vertical Spacing**: Consistent spacing between label, input, and helper text

## Accessibility

- Automatic ID generation for proper label association
- Proper ARIA attributes for validation states
- Forward ref support for form library integration
- Semantic HTML structure
- Screen reader friendly helper text positioning

## Best Practices

1. **Always provide labels** for accessibility
2. **Use appropriate input types** for better UX and validation
3. **Provide helpful placeholder text** that doesn't repeat the label
4. **Use error and success text** for clear feedback
5. **Choose appropriate icons** that enhance understanding
6. **Consider helper text** for complex validation rules

## Browser Support

Compatible with all modern browsers that support:
- CSS Grid
- CSS Custom Properties (CSS Variables)
- ES6+ JavaScript features