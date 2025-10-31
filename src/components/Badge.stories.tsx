import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'warning', 'error', 'neutral', 'primary'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'count'],
    },
    showDot: {
      control: 'boolean',
    },
    removable: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Primary: Story = {
  args: {
    children: 'Primary',
    variant: 'primary',
  },
};

export const Success: Story = {
  args: {
    children: 'Success',
    variant: 'success',
  },
};

export const Warning: Story = {
  args: {
    children: 'Warning',
    variant: 'warning',
  },
};

export const Error: Story = {
  args: {
    children: 'Error',
    variant: 'error',
  },
};

export const Neutral: Story = {
  args: {
    children: 'Neutral',
    variant: 'neutral',
  },
};

// Sizes
export const Small: Story = {
  args: {
    children: 'Small Badge',
    size: 'sm',
    variant: 'primary',
  },
};

export const Default: Story = {
  args: {
    children: 'Default Badge',
    size: 'default',
    variant: 'primary',
  },
};

// With dot indicator
export const WithDot: Story = {
  args: {
    children: 'Active',
    showDot: true,
    variant: 'success',
  },
};

// Removable
export const Removable: Story = {
  args: {
    children: 'Removable',
    removable: true,
    onRemove: () => alert('Badge removed!'),
    variant: 'primary',
  },
};

// Count badge
export const Count: Story = {
  args: {
    count: '5',
    size: 'count',
  },
};

export const CountHighNumber: Story = {
  args: {
    count: '99+',
    size: 'count',
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="neutral">Neutral</Badge>
    </div>
  ),
};

// All sizes showcase
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Badge size="sm" variant="primary">Small</Badge>
      <Badge size="default" variant="primary">Default</Badge>
      <Badge size="count" count="5" />
    </div>
  ),
};
