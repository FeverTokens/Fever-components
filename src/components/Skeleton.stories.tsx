import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'text', 'circular', 'rectangular'],
    },
    animation: {
      control: 'select',
      options: ['pulse', 'wave', 'none'],
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Skeleton
export const Default: Story = {
  args: {
    width: 200,
    height: 20,
  },
};

// Text Skeleton
export const Text: Story = {
  args: {
    variant: 'text',
    width: 300,
  },
};

// Circular Skeleton
export const Circular: Story = {
  args: {
    variant: 'circular',
    width: 60,
    height: 60,
  },
};

// Rectangular Skeleton
export const Rectangular: Story = {
  args: {
    variant: 'rectangular',
    width: 300,
    height: 200,
  },
};

// Pulse Animation (Default)
export const PulseAnimation: Story = {
  args: {
    width: 200,
    height: 20,
    animation: 'pulse',
  },
};

// Wave Animation
export const WaveAnimation: Story = {
  args: {
    width: 200,
    height: 20,
    animation: 'wave',
  },
};

// No Animation
export const NoAnimation: Story = {
  args: {
    width: 200,
    height: 20,
    animation: 'none',
  },
};

// Card Skeleton
export const CardSkeleton: Story = {
  render: () => (
    <div style={{
      width: '300px',
      padding: '16px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <Skeleton variant="rectangular" width="100%" height={150} style={{ borderRadius: '8px' }} />
      <div style={{ marginTop: '16px' }}>
        <Skeleton variant="text" width="80%" height={24} />
        <Skeleton variant="text" width="100%" height={16} style={{ marginTop: '8px' }} />
        <Skeleton variant="text" width="100%" height={16} style={{ marginTop: '4px' }} />
        <Skeleton variant="text" width="60%" height={16} style={{ marginTop: '4px' }} />
      </div>
    </div>
  ),
};

// Profile Skeleton
export const ProfileSkeleton: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: 'white', borderRadius: '12px', width: '400px' }}>
      <Skeleton variant="circular" width={60} height={60} />
      <div style={{ flex: 1 }}>
        <Skeleton variant="text" width="60%" height={20} />
        <Skeleton variant="text" width="40%" height={16} style={{ marginTop: '8px' }} />
      </div>
    </div>
  ),
};

// List Skeleton
export const ListSkeleton: Story = {
  render: () => (
    <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'white', borderRadius: '8px' }}>
          <Skeleton variant="circular" width={40} height={40} />
          <div style={{ flex: 1 }}>
            <Skeleton variant="text" width="70%" height={16} />
            <Skeleton variant="text" width="40%" height={14} style={{ marginTop: '6px' }} />
          </div>
        </div>
      ))}
    </div>
  ),
};

// Table Skeleton
export const TableSkeleton: Story = {
  render: () => (
    <div style={{ width: '600px', background: 'white', borderRadius: '12px', padding: '16px' }}>
      <Skeleton variant="text" width="30%" height={24} style={{ marginBottom: '16px' }} />
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
          <Skeleton variant="text" width="30%" height={16} />
          <Skeleton variant="text" width="40%" height={16} />
          <Skeleton variant="text" width="20%" height={16} />
        </div>
      ))}
    </div>
  ),
};

// Article Skeleton
export const ArticleSkeleton: Story = {
  render: () => (
    <div style={{ width: '600px', padding: '24px', background: 'white', borderRadius: '12px' }}>
      <Skeleton variant="text" width="70%" height={32} style={{ marginBottom: '16px' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Skeleton variant="circular" width={40} height={40} />
        <div style={{ flex: 1 }}>
          <Skeleton variant="text" width="40%" height={16} />
          <Skeleton variant="text" width="30%" height={14} style={{ marginTop: '4px' }} />
        </div>
      </div>
      <Skeleton variant="rectangular" width="100%" height={300} style={{ marginBottom: '24px', borderRadius: '8px' }} />
      <Skeleton variant="text" width="100%" height={16} />
      <Skeleton variant="text" width="100%" height={16} style={{ marginTop: '8px' }} />
      <Skeleton variant="text" width="100%" height={16} style={{ marginTop: '8px' }} />
      <Skeleton variant="text" width="80%" height={16} style={{ marginTop: '8px' }} />
    </div>
  ),
};

// Dashboard Skeleton
export const DashboardSkeleton: Story = {
  render: () => (
    <div style={{ width: '800px' }}>
      <Skeleton variant="text" width="30%" height={32} style={{ marginBottom: '24px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '24px' }}>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} style={{ padding: '16px', background: 'white', borderRadius: '12px' }}>
            <Skeleton variant="text" width="50%" height={16} style={{ marginBottom: '12px' }} />
            <Skeleton variant="text" width="70%" height={32} />
          </div>
        ))}
      </div>
      <div style={{ background: 'white', borderRadius: '12px', padding: '24px' }}>
        <Skeleton variant="text" width="25%" height={24} style={{ marginBottom: '20px' }} />
        <Skeleton variant="rectangular" width="100%" height={300} />
      </div>
    </div>
  ),
};

// Form Skeleton
export const FormSkeleton: Story = {
  render: () => (
    <div style={{ width: '400px', padding: '24px', background: 'white', borderRadius: '12px' }}>
      <Skeleton variant="text" width="40%" height={28} style={{ marginBottom: '24px' }} />
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} style={{ marginBottom: '20px' }}>
          <Skeleton variant="text" width="30%" height={16} style={{ marginBottom: '8px' }} />
          <Skeleton variant="rectangular" width="100%" height={44} style={{ borderRadius: '8px' }} />
        </div>
      ))}
      <Skeleton variant="rectangular" width="100%" height={44} style={{ borderRadius: '8px', marginTop: '24px' }} />
    </div>
  ),
};

// Media Card Skeleton
export const MediaCardSkeleton: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', width: '900px' }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <Skeleton variant="rectangular" width="100%" height={180} />
          <div style={{ padding: '16px' }}>
            <Skeleton variant="text" width="80%" height={20} />
            <Skeleton variant="text" width="100%" height={14} style={{ marginTop: '8px' }} />
            <Skeleton variant="text" width="100%" height={14} style={{ marginTop: '4px' }} />
            <Skeleton variant="text" width="60%" height={14} style={{ marginTop: '4px' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
              <Skeleton variant="circular" width={24} height={24} />
              <Skeleton variant="text" width="40%" height={14} />
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Default</p>
        <Skeleton width={300} height={20} />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Text</p>
        <Skeleton variant="text" width={300} />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Circular</p>
        <Skeleton variant="circular" width={60} height={60} />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Rectangular</p>
        <Skeleton variant="rectangular" width={300} height={150} />
      </div>
    </div>
  ),
};
