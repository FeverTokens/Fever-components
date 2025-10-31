import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'default', 'lg', 'xl'],
    },
    speed: {
      control: 'select',
      options: ['slow', 'default', 'fast'],
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Spinner
export const Default: Story = {
  args: {},
};

// With Label
export const WithLabel: Story = {
  args: {
    label: 'Loading...',
    showLabel: true,
  },
};

// Success Variant
export const Success: Story = {
  args: {
    variant: 'success',
  },
};

// Warning Variant
export const Warning: Story = {
  args: {
    variant: 'warning',
  },
};

// Error Variant
export const Error: Story = {
  args: {
    variant: 'error',
  },
};

// Extra Small Size
export const ExtraSmall: Story = {
  args: {
    size: 'xs',
  },
};

// Small Size
export const Small: Story = {
  args: {
    size: 'sm',
  },
};

// Large Size
export const Large: Story = {
  args: {
    size: 'lg',
  },
};

// Extra Large Size
export const ExtraLarge: Story = {
  args: {
    size: 'xl',
  },
};

// Slow Speed
export const SlowSpeed: Story = {
  args: {
    speed: 'slow',
    label: 'Loading slowly...',
    showLabel: true,
  },
};

// Fast Speed
export const FastSpeed: Story = {
  args: {
    speed: 'fast',
    label: 'Loading quickly...',
    showLabel: true,
  },
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <Spinner variant="default" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Default</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner variant="success" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Success</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner variant="warning" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Warning</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner variant="error" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Error</p>
      </div>
    </div>
  ),
};

// All Sizes Showcase
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="xs" />
        <p style={{ marginTop: '10px', fontSize: '12px' }}>XS</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="sm" />
        <p style={{ marginTop: '10px', fontSize: '12px' }}>SM</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="default" />
        <p style={{ marginTop: '10px', fontSize: '12px' }}>Default</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="lg" />
        <p style={{ marginTop: '10px', fontSize: '12px' }}>LG</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner size="xl" />
        <p style={{ marginTop: '10px', fontSize: '12px' }}>XL</p>
      </div>
    </div>
  ),
};

// All Speeds Showcase
export const AllSpeeds: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <Spinner speed="slow" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Slow</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner speed="default" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Default</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Spinner speed="fast" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Fast</p>
      </div>
    </div>
  ),
};

// In Button
export const InButton: Story = {
  render: () => (
    <button
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 20px',
        background: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
      }}
    >
      <Spinner size="sm" />
      Loading...
    </button>
  ),
};

// In Card
export const InCard: Story = {
  render: () => (
    <div style={{
      width: '300px',
      height: '200px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <Spinner size="lg" />
      <p style={{ marginTop: '16px', fontSize: '14px', color: '#666' }}>Loading content...</p>
    </div>
  ),
};

// Overlay Loading
export const OverlayLoading: Story = {
  render: () => (
    <div style={{ position: 'relative', width: '400px', height: '300px' }}>
      <div style={{
        width: '100%',
        height: '100%',
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
      }}>
        <h2>Page Content</h2>
        <p>This is some content that is being loaded...</p>
      </div>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255, 255, 255, 0.9)',
        borderRadius: '12px',
      }}>
        <Spinner size="lg" label="Loading..." showLabel />
      </div>
    </div>
  ),
};

// Loading States
export const LoadingStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '300px' }}>
      <div style={{ padding: '16px', background: '#e3f2fd', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Spinner size="sm" variant="default" />
        <span style={{ fontSize: '14px' }}>Processing...</span>
      </div>
      <div style={{ padding: '16px', background: '#d4edda', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Spinner size="sm" variant="success" />
        <span style={{ fontSize: '14px' }}>Uploading...</span>
      </div>
      <div style={{ padding: '16px', background: '#fff3cd', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Spinner size="sm" variant="warning" />
        <span style={{ fontSize: '14px' }}>Slow connection...</span>
      </div>
      <div style={{ padding: '16px', background: '#f8d7da', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Spinner size="sm" variant="error" />
        <span style={{ fontSize: '14px' }}>Retrying...</span>
      </div>
    </div>
  ),
};

// Full Page Loader
export const FullPageLoader: Story = {
  render: () => (
    <div style={{
      width: '600px',
      height: '400px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f5f5f5',
      borderRadius: '12px',
    }}>
      <Spinner size="xl" />
      <p style={{ marginTop: '24px', fontSize: '18px', fontWeight: '500' }}>Loading Application</p>
      <p style={{ marginTop: '8px', fontSize: '14px', color: '#666' }}>Please wait while we set things up...</p>
    </div>
  ),
};

// Inline with Text
export const InlineWithText: Story = {
  render: () => (
    <div style={{ width: '400px', padding: '20px', background: 'white', borderRadius: '12px' }}>
      <p style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
        <Spinner size="xs" />
        <span>Updating data...</span>
      </p>
      <p style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '12px 0 0 0' }}>
        <Spinner size="xs" variant="success" />
        <span>Syncing changes...</span>
      </p>
      <p style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '12px 0 0 0' }}>
        <Spinner size="xs" variant="warning" />
        <span>Processing payment...</span>
      </p>
    </div>
  ),
};
