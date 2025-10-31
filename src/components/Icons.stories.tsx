import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import * as Icons from './Icons';

const meta = {
  title: 'Components/Icons',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// All available icons showcase
export const AllIcons: Story = {
  render: () => {
    const iconList = [
      // Actions
      { name: 'Play', component: Icons.Play },
      { name: 'Pause', component: Icons.Pause },
      { name: 'Download', component: Icons.Download },
      { name: 'Upload', component: Icons.Upload },
      { name: 'Settings', component: Icons.Settings },
      { name: 'Edit', component: Icons.Edit },
      { name: 'Trash2', component: Icons.Trash2 },
      { name: 'Plus', component: Icons.Plus },
      { name: 'Minus', component: Icons.Minus },
      { name: 'Search', component: Icons.Search },
      { name: 'Filter', component: Icons.Filter },
      { name: 'Check', component: Icons.Check },
      { name: 'X', component: Icons.X },

      // Navigation
      { name: 'Home', component: Icons.Home },
      { name: 'ArrowLeft', component: Icons.ArrowLeft },
      { name: 'ArrowRight', component: Icons.ArrowRight },
      { name: 'ArrowUp', component: Icons.ArrowUp },
      { name: 'ArrowDown', component: Icons.ArrowDown },
      { name: 'ChevronRight', component: Icons.ChevronRight },
      { name: 'ChevronDown', component: Icons.ChevronDown },
      { name: 'ChevronLeft', component: Icons.ChevronLeft },
      { name: 'ChevronUp', component: Icons.ChevronUp },
      { name: 'Menu', component: Icons.Menu },
      { name: 'MoreHorizontal', component: Icons.MoreHorizontal },
      { name: 'Globe', component: Icons.Globe },
      { name: 'Calendar', component: Icons.Calendar },
      { name: 'Bell', component: Icons.Bell },

      // Status & Feedback
      { name: 'CheckCircle', component: Icons.CheckCircle },
      { name: 'AlertTriangle', component: Icons.AlertTriangle },
      { name: 'AlertCircle', component: Icons.AlertCircle },
      { name: 'Info', component: Icons.Info },
      { name: 'Heart', component: Icons.Heart },
      { name: 'Star', component: Icons.Star },
      { name: 'Share2', component: Icons.Share2 },
      { name: 'Eye', component: Icons.Eye },
      { name: 'EyeOff', component: Icons.EyeOff },
      { name: 'Lock', component: Icons.Lock },
      { name: 'Unlock', component: Icons.Unlock },
      { name: 'Shield', component: Icons.Shield },
      { name: 'Zap', component: Icons.Zap },

      // Content & Media
      { name: 'FileText', component: Icons.FileText },
      { name: 'Folder', component: Icons.Folder },
      { name: 'FolderOpen', component: Icons.FolderOpen },
      { name: 'Image', component: Icons.Image },
      { name: 'Video', component: Icons.Video },
      { name: 'Code', component: Icons.Code },
      { name: 'ShoppingCart', component: Icons.ShoppingCart },

      // Communication
      { name: 'Mail', component: Icons.Mail },
      { name: 'Phone', component: Icons.Phone },
      { name: 'User', component: Icons.User },
      { name: 'Users', component: Icons.Users },
      { name: 'UserPlus', component: Icons.UserPlus },
      { name: 'Send', component: Icons.Send },

      // Business & Analytics
      { name: 'TrendingUp', component: Icons.TrendingUp },
      { name: 'Server', component: Icons.Server },
      { name: 'Database', component: Icons.Database },
      { name: 'Cloud', component: Icons.Cloud },
      { name: 'BarChart', component: Icons.BarChart },
      { name: 'Clock', component: Icons.Clock },
    ];

    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: '16px',
        maxWidth: '1000px',
        padding: '20px'
      }}>
        {iconList.map(({ name, component: IconComponent }) => (
          <div
            key={name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              padding: '16px',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#ef4444';
              e.currentTarget.style.backgroundColor = '#fef2f2';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <IconComponent className="w-6 h-6" />
            <span style={{ fontSize: '12px', textAlign: 'center', color: '#6b7280' }}>
              {name}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <div style={{ textAlign: 'center' }}>
        <Icons.Home className="w-4 h-4" />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Small (w-4 h-4)</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.Home className="w-5 h-5" />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Default (w-5 h-5)</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.Home className="w-6 h-6" />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Medium (w-6 h-6)</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.Home className="w-8 h-8" />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Large (w-8 h-8)</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.Home className="w-12 h-12" />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>XLarge (w-12 h-12)</p>
      </div>
    </div>
  ),
};

// With colors
export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <div style={{ textAlign: 'center' }}>
        <Icons.Heart className="w-8 h-8" style={{ color: '#ef4444' }} />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Red</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.CheckCircle className="w-8 h-8" style={{ color: '#10b981' }} />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Green</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.Info className="w-8 h-8" style={{ color: '#3b82f6' }} />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Blue</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.AlertTriangle className="w-8 h-8" style={{ color: '#f59e0b' }} />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Amber</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icons.Star className="w-8 h-8" style={{ color: '#6b7280' }} />
        <p style={{ fontSize: '12px', marginTop: '8px', color: '#6b7280' }}>Gray</p>
      </div>
    </div>
  ),
};

// Common use cases
export const UseCases: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
        <Icons.User className="w-5 h-5" style={{ color: '#6b7280' }} />
        <span>User Profile</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
        <Icons.Mail className="w-5 h-5" style={{ color: '#6b7280' }} />
        <span>Messages</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
        <Icons.Settings className="w-5 h-5" style={{ color: '#6b7280' }} />
        <span>Settings</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
        <Icons.Bell className="w-5 h-5" style={{ color: '#6b7280' }} />
        <span>Notifications</span>
      </div>
    </div>
  ),
};
