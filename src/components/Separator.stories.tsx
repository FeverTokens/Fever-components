import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from './Separator';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    decorative: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

// Horizontal Separator
export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
  },
  render: (args) => (
    <div style={{ width: '300px' }}>
      <p>Content above</p>
      <Separator {...args} />
      <p>Content below</p>
    </div>
  ),
};

// Vertical Separator
export const Vertical: Story = {
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', height: '100px', gap: '20px' }}>
      <div>Left content</div>
      <Separator {...args} />
      <div>Right content</div>
    </div>
  ),
};

// In a Card
export const InCard: Story = {
  render: () => (
    <div style={{
      width: '400px',
      padding: '20px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <h2 style={{ marginTop: 0 }}>Card Title</h2>
      <p>This is some content in the card.</p>
      <Separator />
      <div style={{ marginTop: '16px' }}>
        <h3>Section Title</h3>
        <p>More content here after the separator.</p>
      </div>
    </div>
  ),
};

// In a Menu
export const InMenu: Story = {
  render: () => (
    <div style={{
      width: '250px',
      padding: '8px',
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <div style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: '4px' }}>
        Profile
      </div>
      <div style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: '4px' }}>
        Settings
      </div>
      <div style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: '4px' }}>
        Billing
      </div>
      <Separator style={{ margin: '8px 0' }} />
      <div style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: '4px', color: '#ef4444' }}>
        Logout
      </div>
    </div>
  ),
};

// In a Form
export const InForm: Story = {
  render: () => (
    <div style={{ width: '400px', padding: '20px', background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginTop: 0 }}>Personal Information</h2>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Name</label>
        <input type="text" placeholder="Enter your name" className="input" style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Email</label>
        <input type="email" placeholder="Enter your email" className="input" style={{ width: '100%' }} />
      </div>

      <Separator style={{ margin: '24px 0' }} />

      <h2>Account Settings</h2>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Password</label>
        <input type="password" placeholder="Enter password" className="input" style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
          <input type="checkbox" />
          Enable two-factor authentication
        </label>
      </div>
    </div>
  ),
};

// Vertical in Toolbar
export const VerticalInToolbar: Story = {
  render: () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '12px 16px',
      background: '#f5f5f5',
      borderRadius: '8px',
    }}>
      <button style={{ padding: '8px 12px', background: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Bold
      </button>
      <button style={{ padding: '8px 12px', background: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Italic
      </button>
      <button style={{ padding: '8px 12px', background: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Underline
      </button>

      <Separator orientation="vertical" style={{ height: '24px' }} />

      <button style={{ padding: '8px 12px', background: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Align Left
      </button>
      <button style={{ padding: '8px 12px', background: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Align Center
      </button>
      <button style={{ padding: '8px 12px', background: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        Align Right
      </button>
    </div>
  ),
};

// In Navigation
export const InNavigation: Story = {
  render: () => (
    <div style={{
      width: '250px',
      padding: '16px',
      background: '#18181b',
      borderRadius: '8px',
      color: 'white',
    }}>
      <div style={{ marginBottom: '8px', padding: '8px', background: 'rgba(239, 68, 68, 0.2)', borderRadius: '6px', cursor: 'pointer' }}>
        Dashboard
      </div>
      <div style={{ marginBottom: '8px', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
        Projects
      </div>
      <div style={{ marginBottom: '8px', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
        Analytics
      </div>

      <Separator style={{ margin: '12px 0', background: 'rgba(255,255,255,0.2)' }} />

      <div style={{ fontSize: '12px', fontWeight: '600', padding: '8px', color: 'rgba(255,255,255,0.6)' }}>
        SETTINGS
      </div>
      <div style={{ marginBottom: '8px', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
        Profile
      </div>
      <div style={{ marginBottom: '8px', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
        Preferences
      </div>
    </div>
  ),
};

// Custom Styling
export const CustomStyling: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <p>Default separator</p>
      <Separator />

      <p style={{ marginTop: '20px' }}>Thicker separator</p>
      <Separator style={{ height: '2px', background: '#666' }} />

      <p style={{ marginTop: '20px' }}>Colored separator</p>
      <Separator style={{ height: '2px', background: '#ef4444' }} />

      <p style={{ marginTop: '20px' }}>Dashed separator</p>
      <Separator style={{ height: '1px', background: 'transparent', borderTop: '1px dashed #ccc' }} />
    </div>
  ),
};

// With Text
export const WithText: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <p>Content above</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '20px 0' }}>
        <Separator style={{ flex: 1 }} />
        <span style={{ fontSize: '14px', color: '#666' }}>OR</span>
        <Separator style={{ flex: 1 }} />
      </div>
      <p>Content below</p>
    </div>
  ),
};

// Multiple Sections
export const MultipleSections: Story = {
  render: () => (
    <div style={{ width: '500px', padding: '20px', background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <section>
        <h3 style={{ marginTop: 0 }}>Section 1</h3>
        <p>This is the first section with some content.</p>
      </section>

      <Separator style={{ margin: '20px 0' }} />

      <section>
        <h3 style={{ marginTop: 0 }}>Section 2</h3>
        <p>This is the second section with more content.</p>
      </section>

      <Separator style={{ margin: '20px 0' }} />

      <section>
        <h3 style={{ marginTop: 0 }}>Section 3</h3>
        <p>This is the third section with additional content.</p>
      </section>
    </div>
  ),
};
