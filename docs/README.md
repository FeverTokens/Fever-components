# Fever Component Library Documentation

## 🎯 Overview

The Fever Component Library is a comprehensive, self-contained React component library built on the Fever Design System. All components are styled with internal design tokens and provide consistent, professional UI elements for modern web applications.

## 🚀 Quick Start

```bash
# Import components from the library
import { Button, Input, Modal, Card } from '../fever-components/src';

# Use components with TypeScript support
<Button variant="primary" size="lg">
  Click me
</Button>
```

## 📦 Components

### Foundation Components (Phase 2) ✅
- **[Button](./Button.md)** - Primary, secondary, ghost variants with sizes and states
- **[Input](./Input.md)** - Text fields with icons, validation, and accessibility
- **[Textarea](./Textarea.md)** - Multi-line text input with resizing options
- **[Badge](./Badge.md)** - Status indicators with color variants
- **[Alert](./Alert.md)** - Success, warning, error, info feedback messages

### Layout Components (Phase 3) ✅
- **[Card](./Card.md)** - Flexible container with header, content, footer sections
- **[Progress](./Progress.md)** - Linear progress bars with variants and animations
- **[Spinner](./Spinner.md)** - Loading indicators with multiple sizes and speeds
- **[Icons](./Icons.md)** - Fever icon system with lucide-react integration

### Advanced Components (Phase 4) ✅
- **[Search](./Search.md)** - Interactive search with icons and states
- **[ProgressRing](./ProgressRing.md)** - Circular progress indicators
- **[BarChart](./BarChart.md)** - Horizontal bar charts for data visualization
- **[MetricCard](./MetricCard.md)** - Context-aware metric display with trends
- **[FileUpload](./FileUpload.md)** - Professional drag & drop with validation
- **[Modal](./Modal.md)** - Confirmation, success, warning, error dialogs

## 🎨 Design System

### Color Palette
- **Primary**: `#ef4444` (Fever Red)
- **Success**: `#166534` (Professional Green)
- **Warning**: `#ff6b35` (Orange)
- **Error**: `#ef4444` (Red)
- **Text**: `#000000` / `#64748b` (Primary/Secondary)

### Typography
- **Font Family**: Aeonik Pro
- **Classes**: `.text-h1`, `.text-h2`, `.text-body`, `.text-label`, `.text-caption`
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

### Spacing & Layout
- **Design Tokens**: Consistent 8px base spacing scale
- **Border Radius**: 4px, 8px, 12px, 16px, full
- **Shadows**: Subtle elevation with consistent shadow tokens

## 🔧 Technical Features

### Self-Contained Architecture
- ✅ **No External Dependencies**: Uses only internal CSS variables
- ✅ **Design Token System**: Consistent `--fever-*` CSS custom properties
- ✅ **TypeScript Support**: Full type definitions for all props
- ✅ **Accessibility**: ARIA labels, keyboard navigation, focus management
- ✅ **Animation System**: Smooth transitions and micro-interactions

### Component Features
- **Variant Support**: Multiple visual styles for each component
- **Size Options**: Small, default, large sizing across components
- **State Management**: Hover, focus, active, disabled states
- **Responsive Design**: Mobile-first responsive behavior
- **Theme Consistency**: Unified color and spacing system

## 📖 Usage Patterns

### Basic Component Usage
```tsx
import { Button, Alert, Card } from '../fever-components/src';

function MyComponent() {
  return (
    <Card>
      <Card.Header>
        <Card.Title>Welcome</Card.Title>
      </Card.Header>
      <Card.Content>
        <Alert variant="success">
          Operation completed successfully!
        </Alert>
        <Button variant="primary" size="lg">
          Get Started
        </Button>
      </Card.Content>
    </Card>
  );
}
```

### Advanced Component Usage
```tsx
import { Modal, FileUpload, BarChart } from '../fever-components/src';

function AdvancedExample() {
  const [modalOpen, setModalOpen] = useState(false);

  const chartData = [
    { label: 'Revenue', value: 85, rightLabel: '$85K' },
    { label: 'Profit', value: 65, rightLabel: '$65K' },
  ];

  return (
    <>
      <BarChart
        data={chartData}
        variant="success"
        spacing="default"
      />

      <FileUpload
        maxSize={10 * 1024 * 1024}
        acceptedTypes={['image/*', 'application/pdf']}
        onFilesChange={(files) => console.log(files)}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        variant="confirmation"
        title="Delete Item"
        description="Are you sure you want to delete this item?"
        primaryAction={{
          label: "Delete",
          onClick: () => handleDelete(),
          variant: "destructive"
        }}
        secondaryAction={{
          label: "Cancel",
          onClick: () => setModalOpen(false)
        }}
      />
    </>
  );
}
```

## 🎯 Best Practices

### Component Selection
- Use **Button** for primary actions, **Badge** for status indicators
- Choose **Alert** for feedback, **Modal** for confirmations
- Leverage **Card** for content grouping, **Progress** for loading states

### Styling Guidelines
- Always use component variants instead of custom CSS
- Leverage the built-in size options (sm, default, lg, xl)
- Use the design token system for consistent spacing and colors

### Accessibility
- All components include proper ARIA labels and roles
- Focus management is handled automatically
- Keyboard navigation is supported throughout

## 📊 Component Matrix

| Component | Variants | Sizes | Interactive | Self-Sufficient |
|-----------|----------|-------|-------------|-----------------|
| Button | primary, secondary, ghost | sm, default, lg | ✅ | ✅ |
| Input | default, error, success | sm, default, lg | ✅ | ✅ |
| Badge | default, success, warning, error | sm, default, lg | ❌ | ✅ |
| Alert | success, warning, error, info | default | ✅ | ✅ |
| Card | default | default | ❌ | ✅ |
| Progress | default, success, warning, error | sm, default, lg | ❌ | ✅ |
| Modal | default, confirmation, success, warning, error | sm, default, lg, xl | ✅ | ✅ |
| FileUpload | default | default | ✅ | ✅ |

## 🔗 Related Resources

- **[Testing Page](../../../app/fever-components-testing/)** - Interactive component playground
- **[Progress Tracker](../progress.md)** - Development status and roadmap
- **[Design Tokens](../src/tokens/)** - Complete token system reference
- **[Base Styles](../src/styles/base.css)** - Core CSS implementation

---

**Built with ❤️ by the Fever Team**
*Last Updated: September 30, 2024*