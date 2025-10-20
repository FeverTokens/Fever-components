# Fever Component Library - Integration Guide

## 🚀 Quick Integration

### 1. Import Components

```tsx
// Named imports for specific components
import { Button, Input, Modal, Card } from '../fever-components/src';

// Import all components
import * as FeverComponents from '../fever-components/src';

// Import with custom naming
import { Button as FeverButton } from '../fever-components/src';
```

### 2. Include Base Styles

The components require the base CSS file to be loaded:

```tsx
// In your main App.tsx or layout component
import '../fever-components/src/styles/base.css';

// Or in your global CSS file
@import '../fever-components/src/styles/base.css';
```

### 3. Basic Usage

```tsx
import React, { useState } from 'react';
import { Button, Alert, Modal } from '../fever-components/src';

function MyApp() {
  const [showAlert, setShowAlert] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-6">
      <Button
        variant="primary"
        onClick={() => setShowAlert(true)}
      >
        Show Alert
      </Button>

      {showAlert && (
        <Alert
          variant="success"
          title="Success!"
          description="Component integration is working!"
          onClose={() => setShowAlert(false)}
        />
      )}

      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Welcome to Fever Components"
        description="You're all set up!"
      />
    </div>
  );
}
```

## 📁 Project Structure Integration

### Recommended File Organization

```
your-project/
├── src/
│   ├── components/
│   │   ├── ui/                    # Your existing components
│   │   └── fever/                 # Fever component customizations
│   ├── pages/
│   └── App.tsx
├── fever-components/              # Fever component library
│   ├── src/
│   │   ├── components/
│   │   ├── styles/
│   │   └── tokens/
│   └── docs/
└── package.json
```

### CSS Loading Strategy

#### Option 1: Global Import (Recommended)
```tsx
// In your main entry point (App.tsx or index.tsx)
import '../fever-components/src/styles/base.css';
import './your-app-styles.css'; // Your custom styles after
```

#### Option 2: Component-Level Import
```tsx
// In individual components that use Fever components
import '../fever-components/src/styles/base.css';
import { Button, Alert } from '../fever-components/src';
```

#### Option 3: Build Tool Integration
```javascript
// In your webpack.config.js or vite.config.js
{
  resolve: {
    alias: {
      '@fever': path.resolve(__dirname, 'fever-components/src')
    }
  }
}

// Then import as:
import { Button } from '@fever';
import '@fever/styles/base.css';
```

## 🔧 Advanced Integration

### Custom Component Wrappers

Create your own wrapper components for custom behavior:

```tsx
// components/fever/FeverButton.tsx
import React from 'react';
import { Button, ButtonProps } from '../../fever-components/src';

interface CustomButtonProps extends ButtonProps {
  loading?: boolean;
  trackingId?: string;
}

export function FeverButton({
  loading,
  trackingId,
  onClick,
  children,
  ...props
}: CustomButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Add your tracking logic
    if (trackingId) {
      analytics.track('button_click', { trackingId });
    }

    if (onClick && !loading) {
      onClick(e);
    }
  };

  return (
    <Button
      {...props}
      onClick={handleClick}
      disabled={loading || props.disabled}
    >
      {loading ? 'Loading...' : children}
    </Button>
  );
}
```

### Theme Customization

Override CSS custom properties to customize the design:

```css
/* your-custom-theme.css */
:root {
  /* Override primary color */
  --fever-primary: #your-brand-color;
  --fever-primary-dark: #your-brand-color-dark;

  /* Override fonts */
  --fever-font-family: 'Your Custom Font', sans-serif;

  /* Override spacing */
  --fever-spacing-scale: 1.2; /* Increase all spacing by 20% */
}

/* Component-specific overrides */
.fever-button-primary {
  border-radius: 2rem; /* Custom button radius */
}

.fever-modal {
  backdrop-filter: blur(8px); /* Add backdrop blur */
}
```

### Type Augmentation

Extend component types for your project:

```tsx
// types/fever-extensions.d.ts
import { ButtonProps as OriginalButtonProps } from '../fever-components/src';

declare module '../fever-components/src' {
  interface ButtonProps extends OriginalButtonProps {
    trackingId?: string;
    analyticsCategory?: string;
  }
}
```

## 🎯 Migration Strategies

### From Existing UI Library

#### Gradual Migration
```tsx
// Step 1: Import both libraries
import { Button as OldButton } from 'your-old-library';
import { Button as FeverButton } from '../fever-components/src';

// Step 2: Use component aliases during migration
const Button = process.env.NODE_ENV === 'development'
  ? FeverButton
  : OldButton;

// Step 3: Gradually replace components
function MyComponent() {
  return (
    <div>
      <OldButton>Legacy Button</OldButton>
      <FeverButton variant="primary">New Fever Button</FeverButton>
    </div>
  );
}
```

#### Component Mapping
```tsx
// Create a mapping file for easy migration
// migration/component-map.ts
export const ComponentMap = {
  // Map old components to new ones
  'Button': () => import('../fever-components/src').then(m => m.Button),
  'Input': () => import('../fever-components/src').then(m => m.Input),
  'Modal': () => import('../fever-components/src').then(m => m.Modal),
};

// Use in your components
const Button = ComponentMap.Button;
```

## 🔨 Development Workflow

### Hot Reloading Setup

For development, you may want to link the component library:

```bash
# In fever-components directory
npm link

# In your project directory
npm link fever-components
```

### Testing Integration

```tsx
// __tests__/FeverIntegration.test.tsx
import { render, screen } from '@testing-library/react';
import { Button, Alert } from '../fever-components/src';

// Mock CSS imports for testing
jest.mock('../fever-components/src/styles/base.css', () => ({}));

describe('Fever Components Integration', () => {
  test('Button renders correctly', () => {
    render(<Button>Test Button</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  test('Alert displays message', () => {
    render(
      <Alert title="Test Alert" description="Test message" />
    );
    expect(screen.getByText('Test Alert')).toBeInTheDocument();
  });
});
```

### Bundle Size Optimization

```javascript
// webpack.config.js - Tree shaking setup
module.exports = {
  optimization: {
    usedExports: true,
    sideEffects: [
      '*.css',
      '../fever-components/src/styles/base.css'
    ]
  }
};

// Only import what you need
import { Button, Input } from '../fever-components/src';
// Instead of: import * from '../fever-components/src';
```

## 🎨 Design System Integration

### Using Design Tokens

```tsx
// Access design tokens in your components
import { tokens } from '../fever-components/src';

function CustomComponent() {
  return (
    <div style={{
      color: tokens.colors.primary,
      fontSize: tokens.typography.textSizes.lg,
      padding: tokens.spacing.spacing4
    }}>
      Custom styled with Fever tokens
    </div>
  );
}
```

### CSS Custom Properties

```css
/* Use Fever tokens in your CSS */
.custom-element {
  background: var(--fever-primary);
  color: var(--fever-background);
  padding: var(--fever-spacing-4);
  border-radius: var(--fever-radius-md);
  transition: all 0.2s ease;
}

.custom-element:hover {
  background: var(--fever-primary-dark);
  transform: translateY(-1px);
}
```

## 🚨 Common Issues & Solutions

### Issue: Components not styled correctly
```tsx
// ❌ Missing CSS import
import { Button } from '../fever-components/src';

// ✅ Include CSS import
import '../fever-components/src/styles/base.css';
import { Button } from '../fever-components/src';
```

### Issue: TypeScript errors
```tsx
// ❌ Missing type imports
const button: ButtonProps = { variant: 'primary' };

// ✅ Import types
import type { ButtonProps } from '../fever-components/src';
const button: ButtonProps = { variant: 'primary' };
```

### Issue: CSS conflicts
```css
/* ❌ Global styles overriding Fever components */
button {
  background: blue !important;
}

/* ✅ Scope your styles */
.my-app button:not([class*="fever-"]) {
  background: blue;
}
```

## 📦 Production Deployment

### Build Optimization

```javascript
// vite.config.js
export default {
  build: {
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    }
  }
};
```

### CDN Integration (Future)

```html
<!-- Future CDN setup -->
<link rel="stylesheet" href="https://cdn.fever.com/components/latest/styles.css">
<script src="https://cdn.fever.com/components/latest/index.js"></script>
```

## 🤝 Contributing Back

### Component Requests
- Create issues for missing components
- Follow the existing component patterns
- Include use cases and design requirements

### Bug Reports
- Include component version and browser info
- Provide minimal reproduction examples
- Check the testing page first

### Feature Enhancements
- Propose via GitHub issues
- Consider backward compatibility
- Include documentation updates

---

**🔥 Ready to build with Fever Components?**

Start with the [Quick Start](#-quick-integration) section and check out our [interactive testing page](../../../app/fever-components-testing/) for live examples!

*Need help? Check our [API Reference](./API.md) or visit the [main documentation](./README.md).*