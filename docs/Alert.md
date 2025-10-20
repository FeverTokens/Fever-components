# Alert Component

Flexible alert component extracted from the UI validation showcase with Fever design system integration for displaying important messages and notifications.

## Features

- **Multiple Variants**: success, warning, error, and info with semantic styling
- **Dismissible**: Optional close button with custom callback and hover animations
- **Flexible Content**: Support for title, description, or custom children
- **Icon Support**: Default icons per variant or custom icon override
- **Smooth Animations**: Built-in transitions and hover effects
- **Interactive Demo**: Live testing environment with animated alerts
- **Accessibility**: Proper ARIA attributes, focus states, and semantic structure
- **Design System Integration**: Uses Fever colors and design tokens

## Basic Usage

```tsx
import { Alert } from '@fever/components';

// Basic alert
<Alert variant="success" title="Success" description="Operation completed successfully." />

// Dismissible alert
<Alert
  variant="warning"
  title="Warning"
  description="Please review before proceeding."
  dismissible
  onDismiss={() => console.log('Alert dismissed')}
/>
```

## Props

```tsx
interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}
```

## Variants

### Success Alert
```tsx
<Alert
  variant="success"
  title="Success"
  description="Your changes have been saved successfully."
/>
```

### Warning Alert
```tsx
<Alert
  variant="warning"
  title="Warning"
  description="Some fields require your attention before proceeding."
/>
```

### Error Alert
```tsx
<Alert
  variant="error"
  title="Error"
  description="Unable to save changes. Please check your connection and try again."
/>
```

### Info Alert
```tsx
<Alert
  variant="info"
  title="Information"
  description="New features are available in your dashboard settings."
/>
```

## Examples

### Basic Alerts with Dismissible Functionality

```tsx
<Alert
  variant="success"
  title="Payment Successful"
  description="Your payment has been processed successfully."
  dismissible
  onDismiss={() => handleDismiss('payment-success')}
/>

<Alert
  variant="error"
  title="Connection Failed"
  description="Unable to connect to the server. Please try again."
  dismissible
  onDismiss={() => handleDismiss('connection-error')}
/>
```

### Alerts without Titles

```tsx
<Alert variant="success">
  File uploaded successfully to your dashboard.
</Alert>

<Alert variant="warning">
  Please review the terms and conditions before continuing.
</Alert>

<Alert variant="info">
  Remember to save your work before closing the application.
</Alert>
```

### Custom Icons

```tsx
import { Icon, FeverIcons } from '@fever/components';

// Custom icon
<Alert
  variant="success"
  icon={<Icon icon={FeverIcons.checkCircle} className="flex-shrink-0 mt-0.5" />}
  title="Payment Successful"
  description="Your payment has been processed successfully."
/>

// Different icon for info variant
<Alert
  variant="info"
  icon={<Bell className="w-5 h-5 flex-shrink-0 mt-0.5" />}
  title="New Notification"
  description="You have 3 unread messages in your inbox."
/>

// No icon
<Alert
  variant="warning"
  icon={null}
  title="No Icon Alert"
  description="This alert shows without any icon."
/>
```

### Compact Toast-style Alerts

```tsx
<Alert variant="success" className="p-3">
  <div className="flex items-center gap-2">
    <Icon icon={FeverIcons.checkCircle} size="sm" />
    <span className="text-label">File uploaded successfully</span>
  </div>
</Alert>

<Alert variant="info" className="p-3">
  <div className="flex items-center gap-2">
    <Bell className="w-4 h-4" />
    <span className="text-label">You have 3 new messages</span>
  </div>
</Alert>
```

### Non-dismissible System Alerts

```tsx
<Alert
  variant="error"
  title="Critical Error"
  description="System maintenance is required. Please contact support."
/>

<Alert
  variant="info"
  title="System Notice"
  description="Scheduled maintenance will occur on Sunday from 2:00 AM - 4:00 AM EST."
/>
```

### Using Children Instead of Description

```tsx
<Alert variant="info" title="Markdown Support">
  This alert supports <strong>rich content</strong> including{' '}
  <a href="#" className="link-inline">links</a> and other HTML elements.
</Alert>

<Alert variant="warning">
  <div>
    <p className="font-medium">Multiple paragraphs supported:</p>
    <ul className="mt-2 list-disc list-inside text-caption">
      <li>First important point</li>
      <li>Second important point</li>
      <li>Third important point</li>
    </ul>
  </div>
</Alert>
```

## Animations and Interactions

The Alert component includes smooth animations and transitions:

### Built-in Animations
- **Hover Effects**: Dismiss button scales on hover with smooth transitions
- **Focus States**: Keyboard navigation with visible focus rings
- **Enter/Exit**: Support for custom animations (see testing environment)

### Interactive Testing Environment

The component testing environment at `http://localhost:3000/fever-components-testing` includes:

- **Live Demo Buttons**: Click buttons to trigger alerts with animations
- **Animated Alert Queue**: See alerts appear and disappear with smooth transitions
- **Real-world Scenarios**: Form actions, system notifications, and error handling demos

### Animation Examples

```tsx
// Alert with entrance animation
<div className="transition-all duration-300 ease-in-out opacity-0 translate-y-2">
  <Alert
    variant="success"
    title="Success!"
    description="Operation completed successfully."
    dismissible
    onDismiss={() => setVisible(false)}
  />
</div>

// Staggered alerts
{alerts.map((alert, index) => (
  <div
    key={alert.id}
    className="transition-all duration-300 ease-in-out"
    style={{ transitionDelay: `${index * 100}ms` }}
  >
    <Alert {...alert} />
  </div>
))}
```

## Design System Integration

### Colors per Variant

- **Success**: Light green background (`#dcfce7`) with dark green text (`#166534`)
- **Warning**: Light orange background (`#fff4ed`) with orange text (`#ff6b35`)
- **Error**: Light red background (`#fef2f2`) with red text (`#ef4444`)
- **Info**: Light fever red background (`var(--accent-selected)`) with fever red text (`#ef4444`)

### Typography

- **Title**: `.text-label` with `font-medium` (14px, medium weight)
- **Description**: `.text-caption` (12px, regular weight)
- **Border**: 4px left border in variant color

### Spacing

- **Padding**: `p-4` (16px all around)
- **Gap**: `gap-3` (12px between icon and content)
- **Icon Size**: `w-5 h-5` (20x20px) for default icons
- **Dismiss Button**: `w-4 h-4` (16x16px) for close icon

## Accessibility

- Semantic HTML structure with proper heading hierarchy
- ARIA labels for dismiss buttons
- Screen reader friendly content structure
- Keyboard navigation support for dismissible alerts
- Color contrast compliance for all variants

## CSS Classes Used

The Alert component uses the following CSS classes from `globals-enhanced.css`:

### Background Classes
- `.bg-success` - Success background color
- `.bg-warning` - Warning background color
- `.bg-error` - Error background color

### Text Classes
- `.text-success` - Success text color
- `.text-warning` - Warning text color
- `.text-error` - Error text color

### Border Classes
- `.border-success-strong` - Success border color
- `.border-warning-strong` - Warning border color
- `.border-error-strong` - Error border color

### Typography Classes
- `.text-label` - Title styling
- `.text-caption` - Description styling

## Best Practices

1. **Use appropriate variants** for the message type
2. **Provide clear, actionable titles** when possible
3. **Keep descriptions concise** but informative
4. **Use dismissible sparingly** - only for non-critical alerts
5. **Handle onDismiss callbacks** properly to update application state
6. **Consider placement** - alerts should be visible but not disruptive
7. **Group related alerts** instead of showing multiple separate ones

## Common Use Cases

### Form Validation
```tsx
<Alert
  variant="error"
  title="Validation Error"
  description="Please fix the following fields: Email, Password"
/>
```

### Success Feedback
```tsx
<Alert
  variant="success"
  title="Changes Saved"
  description="Your profile has been updated successfully."
  dismissible
  onDismiss={() => clearAlert()}
/>
```

### System Notifications
```tsx
<Alert
  variant="info"
  title="Maintenance Notice"
  description="System will be down for maintenance on Sunday 2-4 AM EST."
/>
```

### Error Handling
```tsx
<Alert
  variant="error"
  title="Upload Failed"
  description="The file could not be uploaded. Please try again."
  dismissible
  onDismiss={() => retryUpload()}
/>
```

## Browser Support

Compatible with all modern browsers that support:
- CSS Grid and Flexbox
- CSS Custom Properties (CSS Variables)
- ES6+ JavaScript features
- React 16.8+ (Hooks support)