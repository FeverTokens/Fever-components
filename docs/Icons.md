# Icon System

## Overview

The Fever Component Library uses Font Awesome 6 as its primary icon system, providing a comprehensive set of icons with consistent styling and design token integration.

## Features

- **Font Awesome 6 Integration**: Complete access to Font Awesome's solid icon set
- **Design Token Integration**: Icons use Fever design system colors and sizing
- **Variant System**: Multiple color variants (default, accent, success, warning, error)
- **Size System**: Consistent sizing with CSS-based scaling (xs, sm, default, lg, xl, 2xl)
- **Interactive States**: Hover effects and transitions built-in
- **TypeScript Support**: Full type safety with icon definitions
- **Semantic Organization**: Icons organized by category for easy discovery

## Basic Usage

```tsx
import { Icon, FeverIcons } from '@fever/components';

// Basic icon
<Icon icon={FeverIcons.play} />

// With size variant
<Icon icon={FeverIcons.settings} size="lg" />

// With color variant
<Icon icon={FeverIcons.checkCircle} color="success" />

// Interactive icon
<Icon icon={FeverIcons.heart} interactive />

// Combined variants
<Icon icon={FeverIcons.star} size="sm" color="accent" interactive />
```

## Available Icons

### Actions
- `play` - Play button
- `download` - Download action
- `upload` - Upload action
- `settings` - Settings/configuration
- `edit` - Edit/modify
- `trash` - Delete/remove
- `plus` - Add/create
- `minus` - Remove/subtract
- `search` - Search functionality
- `filter` - Filter/sort
- `check` - Confirm/complete
- `close` - Close/cancel

### Navigation
- `home` - Home page
- `arrowLeft` - Previous/back
- `arrowRight` - Next/forward
- `arrowUp` - Up direction
- `arrowDown` - Down direction
- `chevronRight` - Expand/next
- `chevronDown` - Collapse/dropdown
- `menu` - Menu/hamburger
- `moreHorizontal` - More options
- `globe` - Web/global
- `calendar` - Date/schedule
- `bell` - Notifications

### Status & Feedback
- `checkCircle` - Success state
- `warning` - Warning/caution
- `info` - Information
- `heart` - Favorite/like
- `star` - Rating/featured
- `share` - Share content
- `eye` - View/visible
- `eyeOff` - Hidden/private
- `lock` - Secure/locked
- `unlock` - Unlocked/open
- `shield` - Security/protection
- `bolt` - Energy/fast

### Content & Media
- `file` - Document/file
- `folder` - Directory/folder
- `image` - Image/photo
- `video` - Video content
- `code` - Code/development

### Communication
- `mail` - Email/message
- `phone` - Call/contact
- `user` - Person/profile
- `users` - Team/group
- `userPlus` - Add user
- `send` - Send message
- `reply` - Reply/respond
- `at` - Mention/email
- `hashtag` - Tag/topic
- `smile` - Emoji/mood

### Business & Analytics
- `trendingUp` - Growth/analytics
- `megaphone` - Announcement/marketing
- `server` - Infrastructure/backend
- `wifi` - Connection/network
- `database` - Data/storage
- `cloud` - Cloud services

## Color Variants

```tsx
// Default colors
<Icon icon={FeverIcons.home} color="default" />     // Primary text color
<Icon icon={FeverIcons.user} color="secondary" />   // Secondary text color

// Status colors
<Icon icon={FeverIcons.checkCircle} color="success" />  // Success green
<Icon icon={FeverIcons.warning} color="warning" />      // Warning orange
<Icon icon={FeverIcons.warning} color="error" />        // Error red

// Brand colors
<Icon icon={FeverIcons.star} color="accent" />      // Fever red accent
<Icon icon={FeverIcons.heart} color="hover" />      // Hover state
<Icon icon={FeverIcons.shield} color="inverse" />   // Inverse/white
```

## Size Variants

```tsx
<Icon icon={FeverIcons.play} size="xs" />    // 12px
<Icon icon={FeverIcons.play} size="sm" />    // 14px
<Icon icon={FeverIcons.play} />              // 16px (default)
<Icon icon={FeverIcons.play} size="lg" />    // 18px
<Icon icon={FeverIcons.play} size="xl" />    // 20px
<Icon icon={FeverIcons.play} size="2xl" />   // 24px
```

## Interactive Icons

```tsx
// Interactive hover effects
<Icon icon={FeverIcons.heart} interactive />

// Button with interactive icon
<Button>
  <Icon icon={FeverIcons.download} className="mr-2" interactive />
  Download
</Button>
```

## Migration from Lucide React

If migrating from Lucide React, use this mapping:

| Lucide React | Font Awesome (FeverIcons) |
|--------------|---------------------------|
| `Play` | `FeverIcons.play` |
| `Download` | `FeverIcons.download` |
| `Settings` | `FeverIcons.settings` |
| `Trash2` | `FeverIcons.trash` |
| `Heart` | `FeverIcons.heart` |
| `Star` | `FeverIcons.star` |
| `Share2` | `FeverIcons.share` |
| `MoreHorizontal` | `FeverIcons.moreHorizontal` |
| `Search` | `FeverIcons.search` |
| `Mail` | `FeverIcons.mail` |
| `Lock` | `FeverIcons.lock` |
| `User` | `FeverIcons.user` |
| `CheckCircle` | `FeverIcons.checkCircle` |
| `AlertTriangle` | `FeverIcons.warning` |
| `AlertCircle` | `FeverIcons.warning` |
| `Info` | `FeverIcons.info` |
| `X` | `FeverIcons.close` |

## Component Props

```tsx
interface IconProps {
  icon: IconDefinition;           // Font Awesome icon definition
  size?: 'xs' | 'sm' | 'default' | 'lg' | 'xl' | '2xl';
  color?: 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'accent' | 'hover' | 'inverse';
  interactive?: boolean;          // Enable hover effects
  className?: string;             // Additional CSS classes
}
```

## CSS Classes

The icon system provides CSS classes for consistent styling:

```css
.icon-default { color: var(--fever-text); }
.icon-secondary { color: var(--fever-text-secondary); }
.icon-success { color: var(--fever-success-text); }
.icon-warning { color: var(--fever-warning-text); }
.icon-error { color: var(--fever-error-text); }
.icon-accent { color: var(--fever-primary); }
.icon-hover { color: var(--fever-text-hover); }
.icon-inverse { color: var(--fever-primary-foreground); }
.icon-interactive { transition: all 0.2s ease; cursor: pointer; }
.icon-interactive:hover { transform: scale(1.1); }
```

## Design Tokens

Icons use the following design tokens:

```css
/* Sizes */
--fever-icon-xs: 0.75rem;    /* 12px */
--fever-icon-sm: 0.875rem;   /* 14px */
--fever-icon-base: 1rem;     /* 16px */
--fever-icon-lg: 1.125rem;   /* 18px */
--fever-icon-xl: 1.25rem;    /* 20px */
--fever-icon-2xl: 1.5rem;    /* 24px */

/* Colors inherit from text tokens */
--fever-icon-default: var(--fever-text);
--fever-icon-secondary: var(--fever-text-secondary);
/* etc... */
```

## Best Practices

1. **Consistent Sizing**: Use the size prop instead of custom CSS for consistent scaling
2. **Semantic Colors**: Use color variants that match the icon's meaning (success, warning, error)
3. **Interactive States**: Add `interactive` prop for clickable icons
4. **Accessibility**: Always provide proper aria-labels for icon-only buttons
5. **Performance**: Icons are tree-shakeable - only imported icons are bundled

## Dependencies

- `@fortawesome/fontawesome-svg-core` - Core Font Awesome functionality
- `@fortawesome/free-solid-svg-icons` - Solid icon set
- `@fortawesome/react-fontawesome` - React Font Awesome component
- `class-variance-authority` - Variant management