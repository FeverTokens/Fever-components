# Fever Component Library - API Reference

## 🔧 Complete Component API

### Button

```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
  children: React.ReactNode;
}

// Usage Examples
<Button variant="primary" size="lg" onClick={handleClick}>
  Primary Action
</Button>

<Button variant="secondary" disabled>
  Secondary Action
</Button>

<Button variant="ghost" size="sm">
  Subtle Action
</Button>
```

### Input

```tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'error' | 'success';
  size?: 'sm' | 'default' | 'lg';
  icon?: React.ComponentType<{ className?: string }>;
  iconPosition?: 'left' | 'right';
  label?: string;
  helperText?: string;
  error?: string;
}

// Usage Examples
<Input
  label="Email Address"
  type="email"
  icon={Mail}
  iconPosition="left"
  placeholder="Enter your email"
/>

<Input
  variant="error"
  error="Password is required"
  type="password"
  label="Password"
/>
```

### Textarea

```tsx
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextareaElement> {
  variant?: 'default' | 'error' | 'success';
  size?: 'sm' | 'default' | 'lg';
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  label?: string;
  helperText?: string;
  error?: string;
}

// Usage Examples
<Textarea
  label="Message"
  resize="vertical"
  rows={4}
  placeholder="Enter your message..."
/>
```

### Badge

```tsx
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'default' | 'lg';
  children: React.ReactNode;
}

// Usage Examples
<Badge variant="success">Active</Badge>
<Badge variant="warning" size="sm">Pending</Badge>
<Badge variant="error">Failed</Badge>
```

### Alert

```tsx
interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClose?: () => void;
  children?: React.ReactNode;
}

// Usage Examples
<Alert
  variant="success"
  title="Success!"
  description="Your changes have been saved."
  onClose={() => setShowAlert(false)}
/>

<Alert variant="error">
  <p>Something went wrong. Please try again.</p>
</Alert>
```

### Card

```tsx
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

// Usage Examples
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Main content goes here.</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Progress

```tsx
interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0-100
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'default' | 'lg';
  label?: string;
  showPercentage?: boolean;
}

// Usage Examples
<Progress value={75} label="Loading..." showPercentage />
<Progress value={100} variant="success" size="lg" />
<Progress value={25} variant="warning" />
```

### Spinner

```tsx
interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'default' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'secondary';
  speed?: 'slow' | 'default' | 'fast';
  label?: string;
}

// Usage Examples
<Spinner size="lg" label="Loading..." />
<Spinner variant="primary" speed="fast" />
<Spinner size="sm" />
```

### Modal

```tsx
interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onClose: () => void;
  variant?: 'default' | 'confirmation' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'default' | 'lg' | 'xl';
  title?: string;
  description?: string;
  children?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
  showIcon?: boolean;
  primaryAction?: {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'destructive' | 'primary';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  closeOnOverlayClick?: boolean;
  closeOnEscapeKey?: boolean;
  showCloseButton?: boolean;
  centered?: boolean;
}

// Usage Examples
<Modal
  open={isOpen}
  onClose={() => setIsOpen(false)}
  variant="confirmation"
  title="Delete Item"
  description="This action cannot be undone."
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
```

### Search

```tsx
interface SearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'compact';
  size?: 'sm' | 'default' | 'lg';
  onSearch?: (value: string) => void;
  onClear?: () => void;
  loading?: boolean;
  results?: number;
}

// Usage Examples
<Search
  placeholder="Search components..."
  onSearch={handleSearch}
  loading={isSearching}
  results={searchResults.length}
/>
```

### ProgressRing

```tsx
interface ProgressRingProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0-100
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'default' | 'lg' | 'xl';
  thickness?: 'thin' | 'default' | 'thick';
  label?: string;
  showValue?: boolean;
}

// Usage Examples
<ProgressRing value={75} size="lg" showValue label="Completion" />
<ProgressRing value={100} variant="success" thickness="thick" />
```

### BarChart

```tsx
interface BarChartData {
  label: string;
  value: number; // 0-100 (percentage)
  rightLabel?: string;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: BarChartData[];
  variant?: 'default' | 'success' | 'warning' | 'error';
  spacing?: 'tight' | 'default' | 'loose';
}

// Usage Examples
<BarChart
  data={[
    { label: 'Q1', value: 85, rightLabel: '$85K' },
    { label: 'Q2', value: 92, rightLabel: '$92K', variant: 'success' },
    { label: 'Q3', value: 78, rightLabel: '$78K', variant: 'warning' }
  ]}
  spacing="default"
/>
```

### MetricCard

```tsx
interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  change?: {
    value: number;
    period: string;
    direction: 'up' | 'down' | 'neutral';
  };
  icon?: React.ComponentType<{ className?: string }>;
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'default' | 'lg';
  loading?: boolean;
}

// Usage Examples
<MetricCard
  title="Total Revenue"
  value="$124,500"
  change={{ value: 12.5, period: "vs last month", direction: "up" }}
  icon={DollarSign}
  variant="success"
/>
```

### FileUpload

```tsx
interface FileItem {
  file: File;
  id: string;
  status: 'uploading' | 'completed' | 'error';
  progress: number;
  error?: string;
}

interface FileUploadProps extends React.HTMLAttributes<HTMLDivElement> {
  acceptedTypes?: string[];
  maxSize?: number; // in bytes
  maxFiles?: number;
  onFilesChange?: (files: FileItem[]) => void;
  onUpload?: (files: File[]) => Promise<void>;
  disabled?: boolean;
  variant?: 'default' | 'compact';
}

// Usage Examples
<FileUpload
  acceptedTypes={['image/*', 'application/pdf']}
  maxSize={10 * 1024 * 1024} // 10MB
  maxFiles={5}
  onFilesChange={handleFilesChange}
  onUpload={handleUpload}
/>
```

### Icons

```tsx
interface IconProps {
  name: keyof typeof FeverIcons;
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  className?: string;
}

// Available Icons
const FeverIcons = {
  heart: Heart,
  star: Star,
  check: CheckCircle,
  alert: AlertTriangle,
  info: Info,
  close: X,
  search: Search,
  upload: Upload,
  download: Download,
  // ... and more
};

// Usage Examples
<Icon name="heart" size="lg" className="text-red-500" />
<Icon name="check" size="sm" />
```

## 🎨 Design Token Reference

### CSS Custom Properties

```css
/* Primary Colors */
--fever-primary: #ef4444;
--fever-primary-light: #f87171;
--fever-primary-dark: #dc2626;

/* Status Colors */
--fever-success: #dcfce7;
--fever-success-text: #166534;
--fever-warning: #fff4ed;
--fever-warning-text: #ff6b35;
--fever-error: #fef2f2;
--fever-error-text: #ef4444;

/* Background Colors */
--fever-background: #ffffff;
--fever-background-subtle: #f6f6f6;
--fever-background-muted: #f1f5f9;

/* Text Colors */
--fever-text: #000000;
--fever-text-secondary: #64748b;
--fever-text-tertiary: #94a3b8;

/* Spacing */
--fever-spacing-1: 0.25rem;
--fever-spacing-2: 0.5rem;
--fever-spacing-3: 0.75rem;
--fever-spacing-4: 1rem;
--fever-spacing-6: 1.5rem;
--fever-spacing-8: 2rem;

/* Typography */
--fever-text-xs: 0.75rem;
--fever-text-sm: 0.875rem;
--fever-text-base: 1rem;
--fever-text-lg: 1.125rem;
--fever-text-xl: 1.25rem;

/* Border Radius */
--fever-radius-sm: 0.25rem;
--fever-radius-md: 0.375rem;
--fever-radius-lg: 0.5rem;
--fever-radius-full: 9999px;
```

## 🔥 TypeScript Support

All components are fully typed with TypeScript. Import types directly:

```tsx
import type {
  ButtonProps,
  InputProps,
  ModalProps,
  BarChartData,
  FileItem
} from '../fever-components/src';
```

## 🎯 Event Handling

### Common Event Patterns

```tsx
// Button clicks
<Button onClick={(e: React.MouseEvent) => handleClick(e)}>
  Click me
</Button>

// Input changes
<Input onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)} />

// Modal actions
<Modal
  primaryAction={{
    label: "Confirm",
    onClick: () => {
      // Handle confirmation
      onClose();
    }
  }}
/>

// File upload progress
<FileUpload
  onFilesChange={(files: FileItem[]) => {
    files.forEach(file => {
      console.log(`${file.file.name}: ${file.progress}%`);
    });
  }}
/>
```

---

*This API reference covers all 11 components in the Fever Component Library. For usage examples and interactive demos, visit the [testing page](../../../app/fever-components-testing/).*