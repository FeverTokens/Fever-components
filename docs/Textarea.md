# Textarea Component

Multi-line text input component extracted from the UI validation showcase with Fever design system integration.

## Overview

The Textarea component provides a multi-line text input with the same styling system and features as the Input component. It's designed for longer text content like descriptions, comments, and messages.

## Features

- **Resizable**: Supports both horizontal and vertical resizing
- **Validation States**: error, success, and default states
- **Helper Text**: Support for helper text, error messages, and success messages
- **Accessibility**: Automatic ID generation and proper label association
- **Forward Refs**: Full ref forwarding support for form libraries
- **Row Control**: Configurable number of visible rows

## Basic Usage

```tsx
import { Textarea } from '@fever/components';

<Textarea
  label="Description"
  rows={4}
  placeholder="Enter your description..."
/>
```

## Props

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

### Basic Textarea

```tsx
<Textarea
  label="Comments"
  rows={3}
  placeholder="Add your comments here..."
/>
```

### With Helper Text

```tsx
<Textarea
  label="Description"
  rows={4}
  placeholder="Describe your project..."
  helperText="Maximum 500 characters"
/>
```

### Validation States

```tsx
// Error state
<Textarea
  label="Required Field"
  rows={3}
  errorText="This field is required"
/>

// Success state
<Textarea
  label="Feedback"
  rows={4}
  value="Great service!"
  successText="Thank you for your feedback"
/>

// Disabled state
<Textarea
  label="Read Only"
  rows={2}
  value="This content cannot be edited"
  disabled
/>
```

### Controlled Component

```tsx
const [description, setDescription] = useState('');

<Textarea
  label="Project Description"
  rows={5}
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  helperText={`${description.length}/500 characters`}
  maxLength={500}
/>
```

### Different Sizes

```tsx
// Small textarea
<Textarea
  label="Short Note"
  rows={2}
  placeholder="Brief note..."
/>

// Medium textarea
<Textarea
  label="Description"
  rows={4}
  placeholder="Detailed description..."
/>

// Large textarea
<Textarea
  label="Article Content"
  rows={8}
  placeholder="Write your article..."
/>
```

## CSS Classes Used

The Textarea component uses the same CSS classes as the Input component:

### Base Classes
- `.input` - Base styling (shared with Input)
- `.label` - Label styling

### Validation Classes
- `.input-error` - Error state styling
- `.input-success` - Success state styling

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
- **Textarea Text**: Regular weight, small size (14px)
- **Helper Text**: Small size (12px) with appropriate semantic colors

### Spacing
- **Padding**: Medium horizontal, small vertical padding
- **Vertical Spacing**: Consistent spacing between label, textarea, and helper text
- **Row Height**: Proper line height for readable text

## Accessibility

- Automatic ID generation for proper label association
- Proper ARIA attributes for validation states
- Forward ref support for form library integration
- Semantic HTML structure with `<textarea>` element
- Screen reader friendly helper text positioning
- Proper resize behavior announcement

## Best Practices

1. **Set appropriate row count** based on expected content length
2. **Provide clear labels** that describe the expected content
3. **Use helper text** to indicate character limits or formatting requirements
4. **Consider maxLength** for data validation and UX feedback
5. **Handle resize behavior** appropriately in your layout
6. **Provide validation feedback** for required fields or format requirements

## Common Use Cases

### Comments and Feedback
```tsx
<Textarea
  label="Comments"
  rows={3}
  placeholder="Share your thoughts..."
  helperText="Help us improve our service"
/>
```

### Long Form Content
```tsx
<Textarea
  label="Article Content"
  rows={8}
  placeholder="Write your article content here..."
  helperText="Use markdown formatting for styling"
/>
```

### Code Input
```tsx
<Textarea
  label="Custom CSS"
  rows={6}
  placeholder="/* Enter your custom CSS */"
  style={{ fontFamily: 'monospace' }}
/>
```

### Message Composition
```tsx
<Textarea
  label="Message"
  rows={4}
  placeholder="Type your message..."
  helperText="Press Ctrl+Enter to send"
  maxLength={1000}
/>
```

## Browser Support

Compatible with all modern browsers that support:
- CSS Grid
- CSS Custom Properties (CSS Variables)
- HTML5 textarea element
- ES6+ JavaScript features