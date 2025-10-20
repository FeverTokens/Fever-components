# Card Component

Flexible layout component system extracted from the UI validation showcase with Fever design system integration. Provides a foundation for building complex card layouts with headers, content, footers, and various styling options.

## Features

- **Modular Design**: Composed of Card, CardHeader, CardContent, CardFooter, CardTitle, and CardDescription
- **Multiple Variants**: elevated, overlay, muted, and ghost styling options
- **Hover Effects**: Optional shadow and lift animations
- **Flexible Padding**: Multiple padding options for different use cases
- **Semantic Structure**: Proper HTML hierarchy and accessibility
- **Design System Integration**: Uses existing surface classes and Fever design tokens

## Components

The Card system consists of several composable components:

- `Card` - Main container with variant and interaction options
- `CardHeader` - Optional header section with styling variants
- `CardContent` - Main content area with padding control
- `CardFooter` - Optional footer section for actions or metadata
- `CardTitle` - Semantic title styling with proper hierarchy
- `CardDescription` - Semantic description with secondary text styling

## Basic Usage

```tsx
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@fever/components';

// Simple card
<Card>
  <CardContent>
    <CardTitle>Simple Card</CardTitle>
    <CardDescription>Basic card with minimal content and styling.</CardDescription>
  </CardContent>
</Card>

// Card with header and footer
<Card padding="none" className="overflow-hidden">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Subtitle text</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here with proper spacing and typography.</p>
  </CardContent>
  <CardFooter variant="actions">
    <Button size="sm">Action</Button>
    <Button variant="secondary" size="sm">Cancel</Button>
  </CardFooter>
</Card>
```

## Props

### Card Props

```tsx
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'overlay' | 'muted' | 'ghost';
  padding?: 'none' | 'sm' | 'default' | 'lg';
  hover?: 'none' | 'shadow' | 'lift';
}
```

### CardHeader Props

```tsx
interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'simple' | 'accent';
}
```

### CardContent Props

```tsx
interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'default' | 'lg';
}
```

### CardFooter Props

```tsx
interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'actions' | 'simple';
}
```

## Variants

### Card Variants

```tsx
// Elevated (default) - Standard card with shadow
<Card variant="elevated">
  <CardContent>
    <CardTitle>Elevated Card</CardTitle>
    <CardDescription>Standard elevated card with shadow</CardDescription>
  </CardContent>
</Card>

// Overlay - Stronger shadow for modal overlays
<Card variant="overlay">
  <CardContent>
    <CardTitle>Overlay Card</CardTitle>
    <CardDescription>Card with stronger shadow for overlays</CardDescription>
  </CardContent>
</Card>

// Muted - Subtle background styling
<Card variant="muted">
  <CardContent>
    <CardTitle>Muted Card</CardTitle>
    <CardDescription>Subtle background with muted styling</CardDescription>
  </CardContent>
</Card>

// Ghost - Transparent with no background
<Card variant="ghost">
  <CardContent>
    <CardTitle>Ghost Card</CardTitle>
    <CardDescription>Transparent card with no background</CardDescription>
  </CardContent>
</Card>
```

### Hover Effects

```tsx
// Shadow hover effect
<Card hover="shadow">
  <CardContent>
    <CardTitle>Shadow Hover</CardTitle>
    <CardDescription>Hover to see shadow effect</CardDescription>
  </CardContent>
</Card>

// Lift hover effect
<Card hover="lift">
  <CardContent>
    <CardTitle>Lift Hover</CardTitle>
    <CardDescription>Hover to see lift animation</CardDescription>
  </CardContent>
</Card>
```

## Examples

### Stats Card

```tsx
<Card>
  <CardContent>
    <div className="flex items-center justify-between mb-2">
      <CardDescription>Total Users</CardDescription>
      <TrendingUp className="w-4 h-4 text-success" />
    </div>
    <div className="text-h2 font-bold text-primary mb-1">12,543</div>
    <div className="text-caption text-success">+12% from last month</div>
  </CardContent>
</Card>
```

### Feature Card

```tsx
<Card hover="shadow">
  <CardContent>
    <div className="w-10 h-10 bg-accent-selected rounded-lg flex items-center justify-center mb-4">
      <Zap className="w-5 h-5" style={{ color: 'var(--accent-default)' }} />
    </div>
    <CardTitle className="mb-2">Fast Performance</CardTitle>
    <CardDescription>
      Lightning-fast loading times with optimized code.
    </CardDescription>
  </CardContent>
</Card>
```

### Product Pricing Card

```tsx
<Card hover="shadow" className="relative">
  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full text-caption font-medium bg-accent text-white">
    Most Popular
  </div>
  <CardContent className="text-center">
    <CardTitle className="mb-2">Premium Plan</CardTitle>
    <div className="text-h2 font-bold mb-4" style={{ color: 'var(--accent-default)' }}>
      $29/month
    </div>
    <div className="space-y-2 mb-6">
      {['10GB Storage', 'Advanced Analytics', 'Priority Support'].map((feature, i) => (
        <div key={i} className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-success" />
          <span className="text-label">{feature}</span>
        </div>
      ))}
    </div>
    <Button className="w-full">Get Started</Button>
  </CardContent>
</Card>
```

### Content/Article Card

```tsx
<Card hover="shadow" padding="none" className="overflow-hidden">
  <div className="h-32 flex items-center justify-center bg-surface-muted">
    <Image className="w-12 h-12 text-disabled" />
  </div>
  <CardContent>
    <div className="flex items-center gap-2 mb-2">
      <Badge variant="primary" showDot={false}>Design</Badge>
      <span className="text-caption text-secondary">5 min read</span>
    </div>
    <CardTitle className="mb-2">Building Scalable Design Systems</CardTitle>
    <CardDescription className="mb-3">
      Learn how to create design systems that grow with your team and product.
    </CardDescription>
    <div className="flex items-center justify-between">
      <span className="text-caption text-secondary">By Sarah Chen</span>
      <Button variant="ghost" size="sm">Read More</Button>
    </div>
  </CardContent>
</Card>
```

### Form Card

```tsx
<Card>
  <CardHeader>
    <CardTitle>Login</CardTitle>
    <CardDescription>Enter your credentials to access your account</CardDescription>
  </CardHeader>
  <CardContent>
    <form className="space-y-4">
      <Input
        label="Email"
        type="email"
        placeholder="user@example.com"
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
      />
    </form>
  </CardContent>
  <CardFooter variant="actions" className="flex gap-2">
    <Button className="flex-1">Sign In</Button>
    <Button variant="ghost">Forgot Password?</Button>
  </CardFooter>
</Card>
```

### Dashboard Widget

```tsx
<Card hover="shadow">
  <CardHeader variant="simple">
    <div className="flex items-center justify-between">
      <CardTitle>Revenue</CardTitle>
      <Button variant="ghost" size="icon-sm">
        <MoreHorizontal className="w-4 h-4" />
      </Button>
    </div>
  </CardHeader>
  <CardContent>
    <div className="text-h2 font-bold mb-2">$12,543</div>
    <div className="flex items-center gap-2">
      <div className="text-caption text-success">+12%</div>
      <div className="text-caption text-secondary">from last month</div>
    </div>
  </CardContent>
</Card>
```

## Composition Patterns

### Basic Card Structure

```tsx
<Card>
  <CardContent>
    {/* Simple content */}
  </CardContent>
</Card>
```

### Full Card Structure

```tsx
<Card padding="none" className="overflow-hidden">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Main content */}
  </CardContent>
  <CardFooter variant="actions">
    {/* Action buttons */}
  </CardFooter>
</Card>
```

### Grid Layouts

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map((item, i) => (
    <Card key={i} hover="shadow">
      <CardContent>
        <CardTitle>{item.title}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardContent>
    </Card>
  ))}
</div>
```

## CSS Classes Used

The Card component uses the following CSS classes from `globals-enhanced.css`:

### Surface Classes
- `.surface-elevated` - Standard elevated card styling with shadow
- `.surface-overlay` - Stronger shadow for modal overlays
- `.surface-muted` - Subtle background styling

### Layout Classes
- `.rounded-lg` - Card border radius
- `.p-4`, `.p-6`, `.p-8` - Padding variants
- `.border-stroke` - Header/footer borders

### Typography Classes
- `.text-body` - Title text styling
- `.text-caption` - Description text styling

## Design System Integration

### Colors
- **Background**: Uses surface classes that integrate with design system
- **Borders**: Stroke color from design tokens
- **Text**: Primary and secondary text colors

### Spacing
- **Padding**: Consistent spacing scale (sm: 16px, default: 24px, lg: 32px)
- **Gap**: Proper spacing between card elements
- **Margins**: Consistent margins for content separation

### Shadows
- **Elevated**: Subtle shadow for standard cards
- **Overlay**: Stronger shadow for modal overlays
- **Hover**: Enhanced shadows on interaction

## Accessibility

- **Semantic HTML**: Proper heading hierarchy with CardTitle
- **Focus Management**: Proper focus states for interactive cards
- **Screen Readers**: Semantic structure for assistive technologies
- **Keyboard Navigation**: Accessible for keyboard users

## Best Practices

1. **Use semantic structure** with CardTitle and CardDescription for proper hierarchy
2. **Choose appropriate variants** based on context and visual hierarchy
3. **Consider hover effects** for interactive cards
4. **Manage padding** effectively - use `padding="none"` with subcomponents for precise control
5. **Combine with other components** like Button, Badge, and Input for rich experiences
6. **Use grid layouts** for responsive card collections
7. **Test accessibility** with screen readers and keyboard navigation

## Browser Support

Compatible with all modern browsers that support:
- CSS Grid and Flexbox
- CSS Custom Properties (CSS Variables)
- CSS Transforms (for hover effects)
- ES6+ JavaScript features
- React 16.8+ (Hooks support)