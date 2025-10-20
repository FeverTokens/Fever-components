# 🔥 Fever Component Library

> **Self-contained React component library with Fever design tokens**

A complete, production-ready component library that you can drop into any React project. Built with TypeScript, accessible by design, and styled with the Fever Design System.

## 🚀 Quick Start

### 1. Copy to Your Project

```bash
# Copy the entire fever-components folder to your project
cp -r fever-components /path/to/your/project/
```

### 2. Install Dependencies

```bash
# In your project root
npm install class-variance-authority clsx lucide-react

# Or with yarn
yarn add class-variance-authority clsx lucide-react
```

### 3. Import and Use

```tsx
// Import the CSS (do this once, preferably in your App.tsx or main layout)
import './fever-components/src/styles/base.css';

// Import components
import { Button, Input, Modal, Card } from './fever-components/src';

function App() {
  return (
    <Card>
      <Card.Header>
        <Card.Title>Welcome to Fever Components!</Card.Title>
      </Card.Header>
      <Card.Content>
        <Button variant="primary" size="lg">
          Get Started
        </Button>
      </Card.Content>
    </Card>
  );
}
```

## 📦 What's Included

### 🧱 Foundation Components
- **Button** - Primary, secondary, ghost variants
- **Input** - Text fields with icons and validation
- **Textarea** - Multi-line text input
- **Badge** - Status indicators
- **Alert** - Feedback messages

### 📐 Layout Components
- **Card** - Flexible containers
- **Progress** - Loading bars
- **Spinner** - Loading indicators
- **Icons** - Lucide React integration

### 🔥 Advanced Components
- **Search** - Interactive search
- **ProgressRing** - Circular progress
- **BarChart** - Data visualization
- **MetricCard** - Key metrics display
- **FileUpload** - Drag & drop files
- **Modal** - Dialogs and confirmations

## 🎨 Design System

- **Colors**: Fever Red (#ef4444) primary with success, warning, error variants
- **Typography**: Aeonik Pro font family with consistent sizing
- **Spacing**: 8px base scale with CSS custom properties
- **Accessibility**: ARIA labels, keyboard navigation, focus management

## 💡 Key Features

- ✅ **Zero Configuration** - Works out of the box
- ✅ **Self-Contained** - No external CSS dependencies
- ✅ **TypeScript Ready** - Full type definitions included
- ✅ **Accessible** - WCAG compliant with ARIA support
- ✅ **Customizable** - CSS custom properties for theming
- ✅ **Tree Shakeable** - Import only what you need
- ✅ **Modern React** - Hooks, forwardRef, and latest patterns

## 📖 Documentation

- **[Complete Documentation](./docs/README.md)** - Comprehensive component guide
- **[API Reference](./docs/API.md)** - Full TypeScript interfaces and props
- **[Integration Guide](./docs/INTEGRATION.md)** - Advanced setup and customization

## 🔧 Dependencies

### Required Peer Dependencies
```json
{
  "react": ">=18.0.0",
  "react-dom": ">=18.0.0"
}
```

### Package Dependencies
```json
{
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.0.0",
  "lucide-react": "^0.263.1"
}
```

## 🎯 Usage Examples

### Basic Components
```tsx
import { Button, Alert, Badge } from './fever-components/src';

// Buttons with variants
<Button variant="primary">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
<Button variant="ghost">Subtle Action</Button>

// Alerts for feedback
<Alert variant="success" title="Success!" description="Operation completed" />
<Alert variant="error" title="Error" description="Something went wrong" />

// Badges for status
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
```

### Advanced Components
```tsx
import { Modal, FileUpload, BarChart } from './fever-components/src';

// Modal dialogs
<Modal
  open={isOpen}
  onClose={() => setIsOpen(false)}
  variant="confirmation"
  title="Delete Item"
  primaryAction={{
    label: "Delete",
    onClick: handleDelete,
    variant: "destructive"
  }}
  secondaryAction={{
    label: "Cancel",
    onClick: () => setIsOpen(false)
  }}
/>

// File upload with drag & drop
<FileUpload
  acceptedTypes={['image/*', 'application/pdf']}
  maxSize={10 * 1024 * 1024} // 10MB
  onFilesChange={handleFiles}
/>

// Data visualization
<BarChart
  data={[
    { label: 'Q1', value: 85, rightLabel: '$85K' },
    { label: 'Q2', value: 92, rightLabel: '$92K' }
  ]}
/>
```

## 🛠️ Customization

### Theme Customization
```css
/* Override CSS custom properties */
:root {
  --fever-primary: #your-brand-color;
  --fever-font-family: 'Your Font', sans-serif;
  --fever-radius-md: 8px;
}
```

### Component Styling
```css
/* Target specific components */
.fever-button-primary {
  border-radius: 2rem;
}

.fever-modal {
  backdrop-filter: blur(8px);
}
```

## 📁 File Structure

```
fever-components/
├── src/
│   ├── components/          # All React components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── ...
│   ├── styles/
│   │   └── base.css         # All component styles
│   ├── tokens/              # Design tokens
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   └── index.ts
│   ├── utils/               # Utility functions
│   │   └── cn.ts
│   └── index.ts             # Main export file
├── docs/                    # Documentation
│   ├── README.md
│   ├── API.md
│   └── INTEGRATION.md
├── package.json             # Package configuration
└── README.md                # This file
```

## 🚦 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 📋 Requirements

- **Node.js**: >=16.0.0
- **React**: >=18.0.0
- **TypeScript**: >=4.5.0 (optional but recommended)

## 🔗 Links

- **Documentation**: [./docs/README.md](./docs/README.md)
- **API Reference**: [./docs/API.md](./docs/API.md)
- **Integration Guide**: [./docs/INTEGRATION.md](./docs/INTEGRATION.md)

## 📊 Component Status

| Component | Status | Features |
|-----------|--------|----------|
| Button | ✅ Complete | 3 variants, 3 sizes, full accessibility |
| Input | ✅ Complete | Icons, validation, error states |
| Modal | ✅ Complete | 5 variants, animations, focus management |
| FileUpload | ✅ Complete | Drag & drop, validation, progress |
| All Others | ✅ Complete | Full feature set with documentation |

## 🎉 Ready to Use

This component library is **production-ready** and **self-contained**. Just copy the folder to your project, install the dependencies, and start building!

---

**Built with ❤️ using the Fever Design System**
*Version 1.0.0 - Production Ready*

- **Aeonik Pro typography** - Professional font integration
- **Fever color palette** - Brand-consistent colors (Fever Red, Success Green, Warning Orange)
- **Design tokens** - Systematic approach to spacing, sizing, and styling
- **Accessibility** - WCAG AA compliant components
- **TypeScript** - Full type safety and IntelliSense support

## 📁 Structure

```
fever-components/
├── src/
│   ├── components/          # React components
│   ├── tokens/              # Design system tokens
│   ├── utils/               # Utility functions
│   ├── types/               # TypeScript types
│   └── index.ts             # Main export
├── docs/                    # Component documentation
├── examples/                # Usage examples
├── tests/                   # Component tests
└── progress.md              # Development tracking
```

## 🚀 Installation

```bash
# Once published to npm (internal)
npm install @fever/components

# Or import directly from source
import { Button } from '../fever-components/src';
```

## 📖 Usage

```tsx
import { Button, Input, Badge } from '@fever/components';

function MyApp() {
  return (
    <div>
      <Button variant="primary" size="lg">
        Fever Button
      </Button>

      <Input
        placeholder="Search..."
        className="my-4"
      />

      <Badge variant="success">
        Active
      </Badge>
    </div>
  );
}
```

## 🎨 Design Tokens

```tsx
import { tokens } from '@fever/components';

// Access design tokens
const feverRed = tokens.colors.primary.DEFAULT; // #ef4444
const aeonikFont = tokens.typography.fontFamily.base; // 'Aeonik Pro', sans-serif
const spacing = tokens.spacing.md; // 1rem
```

## 📋 Available Components

### ✅ Foundation Components
- [ ] **Button** - Primary, secondary, ghost variants
- [ ] **Input** - Text fields with Fever focus states
- [ ] **Badge** - Status indicators with enhanced styling
- [ ] **Alert** - Success, warning, error, info notifications

### ⏳ Layout Components
- [ ] **Card** - Product cards, content cards
- [ ] **Progress** - Progress bars with correct colors
- [ ] **Spinner** - Loading spinners with multiple variants
- [ ] **Form** - Multi-step forms, contact forms

### ⏳ Advanced Components
- [ ] **Search** - Search with filtering capabilities
- [ ] **Charts** - Bar charts, progress rings
- [ ] **FileUpload** - Drag & drop file uploads
- [ ] **Modal** - Confirmation and success modals

## 🛠️ Development

### Building Components

Each component is extracted from the UI validation showcase and follows this process:

1. **Extract from UI Validation** - Copy working code from showcase
2. **Create Component Interface** - Define props and variants
3. **Apply Design Tokens** - Use proper color, typography, spacing tokens
4. **Add Documentation** - Complete usage guide with examples
5. **Test & Validate** - Ensure component works in isolation

### Component Standards

- **TypeScript** - All components are fully typed
- **Accessibility** - WCAG AA compliance
- **Design Tokens** - All styling uses design system tokens
- **Documentation** - Each component has complete documentation
- **Testing** - Unit tests and visual regression tests

## 📊 Progress Tracking

See [progress.md](./progress.md) for detailed development progress and component status.

## 🎯 Design System

### Colors
- **Primary**: Fever Red (`#ef4444`)
- **Success**: Success Green (`#166534`)
- **Warning**: Warning Orange (`#ff6b35`)
- **Error**: Error Red (`#ef4444`)

### Typography
- **Font**: Aeonik Pro (Light 300, Regular 400, Bold 500-700)
- **Sizes**: Caption (12px) → Display XL (72px)
- **Weights**: Light, Regular, Medium, Semibold, Bold

### Spacing
- **Scale**: 4px increments (xs: 4px → 5xl: 96px)
- **Components**: Consistent padding and margins
- **Layout**: Responsive grid system

## ⚠️ Important: Icon Integration

**Icons require CSS integration in the host project.** See [ICON-INTEGRATION.md](./ICON-INTEGRATION.md) for detailed setup instructions.

The fever-components Icon wrapper requires CSS variables to be defined in your project. For immediate use, import Lucide React directly:

```jsx
import { CheckCircle } from 'lucide-react';
<CheckCircle className="w-6 h-6 icon-success" />
```

## 🔧 Technical Details

- **React**: 18+ with hooks and modern patterns
- **TypeScript**: Full type safety
- **Styling**: CSS-in-JS with design tokens
- **Icons**: Lucide React for consistency (requires CSS integration)
- **Build**: Ready for bundling and distribution

## 📝 Documentation

Each component includes:
- **Props documentation** - Complete API reference
- **Usage examples** - Basic and advanced patterns
- **Accessibility notes** - WCAG compliance details
- **Design integration** - How it fits in the design system

## 🤝 Contributing

1. **Follow the extraction process** - Use UI validation as source
2. **Maintain design system** - Always use design tokens
3. **Document thoroughly** - Each component needs complete docs
4. **Test before commit** - Ensure component works independently

---

**Source**: UI Validation Showcase
**Design System**: Fever Design System
**Status**: In Development
**Version**: 0.1.0