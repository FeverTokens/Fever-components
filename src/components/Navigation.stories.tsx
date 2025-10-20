import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Navigation, NavigationItem } from './Navigation';
import { Home, Settings, Users, FileText } from './Icons';
import { ChartBarIcon } from '@heroicons/react/24/outline';

// Rename for consistency
const Activity = ChartBarIcon;

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'pills', 'underline'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultItems: NavigationItem[] = [
  { name: 'Dashboard', href: '#', isActive: true },
  { name: 'Projects', href: '#' },
  { name: 'Analytics', href: '#' },
  { name: 'Settings', href: '#' },
];

const itemsWithIcons: NavigationItem[] = [
  { name: 'Home', href: '#', icon: Home, isActive: true },
  { name: 'Users', href: '#', icon: Users },
  { name: 'Reports', href: '#', icon: FileText },
  { name: 'Activity', href: '#', icon: Activity },
  { name: 'Settings', href: '#', icon: Settings },
];

// Default Navigation
export const Default: Story = {
  args: {
    items: defaultItems,
    variant: 'default',
    size: 'md',
  },
};

// Pills Variant
export const Pills: Story = {
  args: {
    items: defaultItems,
    variant: 'pills',
    size: 'md',
  },
};

// Underline Variant
export const Underline: Story = {
  args: {
    items: defaultItems,
    variant: 'underline',
    size: 'md',
  },
};

// With Icons (Default)
export const WithIconsDefault: Story = {
  args: {
    items: itemsWithIcons,
    variant: 'default',
    size: 'md',
  },
};

// With Icons (Pills)
export const WithIconsPills: Story = {
  args: {
    items: itemsWithIcons,
    variant: 'pills',
    size: 'md',
  },
};

// With Icons (Underline)
export const WithIconsUnderline: Story = {
  args: {
    items: itemsWithIcons,
    variant: 'underline',
    size: 'md',
  },
};

// Small Size
export const Small: Story = {
  args: {
    items: defaultItems,
    variant: 'default',
    size: 'sm',
  },
};

// Medium Size
export const Medium: Story = {
  args: {
    items: defaultItems,
    variant: 'default',
    size: 'md',
  },
};

// Large Size
export const Large: Story = {
  args: {
    items: defaultItems,
    variant: 'default',
    size: 'lg',
  },
};

// Interactive Example
export const Interactive: Story = {
  render: () => {
    const [activeIndex, setActiveIndex] = React.useState(0);
    const items: NavigationItem[] = [
      { name: 'Home', href: '#', icon: Home },
      { name: 'Users', href: '#', icon: Users },
      { name: 'Reports', href: '#', icon: FileText },
      { name: 'Settings', href: '#', icon: Settings },
    ].map((item, idx) => ({
      ...item,
      isActive: idx === activeIndex,
    }));

    return (
      <div>
        <Navigation
          items={items}
          variant="pills"
          size="md"
          onItemClick={(item, e) => {
            e.preventDefault();
            const idx = items.findIndex(i => i.name === item.name);
            setActiveIndex(idx);
          }}
        />
        <div style={{ marginTop: '20px', padding: '10px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0 }}>Active: {items[activeIndex].name}</p>
        </div>
      </div>
    );
  },
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', minWidth: '600px' }}>
      <div>
        <h3 style={{ marginBottom: '10px' }}>Default</h3>
        <Navigation items={itemsWithIcons} variant="default" />
      </div>
      <div>
        <h3 style={{ marginBottom: '10px' }}>Pills</h3>
        <Navigation items={itemsWithIcons} variant="pills" />
      </div>
      <div>
        <h3 style={{ marginBottom: '10px' }}>Underline</h3>
        <Navigation items={itemsWithIcons} variant="underline" />
      </div>
    </div>
  ),
};
