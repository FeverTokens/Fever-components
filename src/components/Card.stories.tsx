import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from './Card';
import { Button } from './Button';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'overlay', 'muted', 'ghost', 'gray'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'default', 'lg'],
    },
    hover: {
      control: 'select',
      options: ['none', 'shadow', 'lift'],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic card variants
export const Elevated: Story = {
  render: () => (
    <Card variant="elevated" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Elevated Card</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>This card has a subtle shadow elevation</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Card content goes here. This is the main body of the card with important information.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

export const Overlay: Story = {
  render: () => (
    <Card variant="overlay" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Overlay Card</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>This card has a stronger shadow for overlays</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Perfect for modals and floating content that needs to stand out.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

export const Muted: Story = {
  render: () => (
    <Card variant="muted" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Muted Card</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>This card has a subtle background</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Great for secondary content or less important information.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

export const Ghost: Story = {
  render: () => (
    <Card variant="ghost" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Ghost Card</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>This card has a transparent background</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Perfect for content that should blend with the background.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

export const Gray: Story = {
  render: () => (
    <Card variant="gray" style={{ width: '350px' }}>
      <CardContent>
        <CardTitle className="fever-card-gray-title">Gray Card</CardTitle>
        <CardDescription className="fever-card-gray-description">
          Fixed dark gray (600) background that stays consistent in both themes
        </CardDescription>
        <p className="fever-card-gray-description" style={{ margin: 0, fontSize: '0.875rem', marginTop: '0.75rem' }}>
          Title text is bold white in light theme and bold black in dark theme.
          Content text uses a lighter shade of gray for better readability.
        </p>
      </CardContent>
    </Card>
  ),
};

// Card with footer
export const WithFooter: Story = {
  render: () => (
    <Card variant="elevated" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Card with Footer</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>This card includes footer actions</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Card content with action buttons in the footer.</p>
        </div>
      </CardContent>
      <CardFooter variant="actions" style={{ paddingTop: '1rem' }}>
        <Button variant="primary" size="sm">Accept</Button>
        <Button variant="ghost" size="sm">Cancel</Button>
      </CardFooter>
    </Card>
  ),
};

// Different padding options
export const PaddingNone: Story = {
  render: () => (
    <Card variant="elevated" padding="none" style={{ width: '350px' }}>
      <div style={{ padding: '1rem', background: 'var(--fever-accent-selected)' }}>
        <CardTitle>No Padding Card</CardTitle>
        <CardDescription>Custom padding control</CardDescription>
      </div>
      <div style={{ padding: '1rem' }}>
        <p>Useful when you need full control over spacing.</p>
      </div>
    </Card>
  ),
};

export const PaddingSmall: Story = {
  render: () => (
    <Card variant="elevated" padding="sm" style={{ width: '350px' }}>
      <CardTitle>Small Padding</CardTitle>
      <p>Compact card with reduced padding.</p>
    </Card>
  ),
};

export const PaddingLarge: Story = {
  render: () => (
    <Card variant="elevated" padding="lg" style={{ width: '350px' }}>
      <CardTitle>Large Padding</CardTitle>
      <p>Spacious card with generous padding.</p>
    </Card>
  ),
};

// Hover effects
export const HoverShadow: Story = {
  render: () => (
    <Card variant="elevated" hover="shadow" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Hover Shadow</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>Shadow increases on hover</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Hover over this card to see the shadow effect.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

export const HoverLift: Story = {
  render: () => (
    <Card variant="elevated" hover="lift" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Hover Lift</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>Card lifts up on hover</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Hover over this card to see it lift with transform.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

// Header variants
export const HeaderSimple: Story = {
  render: () => (
    <Card variant="elevated" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Simple Header</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>No border, minimal style</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Clean and simple header without a border.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

export const HeaderAccent: Story = {
  render: () => (
    <Card variant="elevated" style={{ width: '350px' }}>
      <CardContent>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Accent Header</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>Highlighted with accent color</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ margin: 0 }}>Header with accent background for emphasis.</p>
        </div>
      </CardContent>
    </Card>
  ),
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', maxWidth: '800px' }}>
      <Card variant="elevated" padding="default">
        <CardHeader>
          <CardTitle>Elevated</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Standard elevation</p>
        </CardContent>
      </Card>
      <Card variant="overlay" padding="default">
        <CardHeader>
          <CardTitle>Overlay</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Strong shadow</p>
        </CardContent>
      </Card>
      <Card variant="muted" padding="default">
        <CardHeader>
          <CardTitle>Muted</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Subtle background</p>
        </CardContent>
      </Card>
      <Card variant="ghost" padding="default">
        <CardHeader>
          <CardTitle>Ghost</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Transparent</p>
        </CardContent>
      </Card>
      <Card variant="gray" padding="default">
        <CardHeader>
          <CardTitle>Gray</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Fixed gray background</p>
        </CardContent>
      </Card>
    </div>
  ),
};

// Complex example
export const ComplexCard: Story = {
  render: () => (
    <Card variant="elevated" hover="lift" style={{ width: '400px' }}>
      <CardContent style={{ paddingBottom: '1.5rem' }}>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Project Dashboard</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280' }}>Track your project progress</p>
        </div>
        <div style={{
          padding: '1rem',
          background: 'rgba(0, 0, 0, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          marginBottom: '0.75rem'
        }}>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Progress</span>
              <span style={{ fontWeight: 'bold' }}>75%</span>
            </div>
            <div style={{
              height: '8px',
              background: 'var(--fever-background-subtle)',
              borderRadius: '999px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '75%',
                height: '100%',
                background: 'var(--fever-primary)',
                transition: 'width 0.3s'
              }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{
              padding: '4px 12px',
              background: 'var(--fever-success)',
              color: 'var(--fever-success-text)',
              borderRadius: '999px',
              fontSize: '12px'
            }}>
              On Track
            </span>
            <span style={{
              padding: '4px 12px',
              background: 'var(--fever-background-subtle)',
              borderRadius: '999px',
              fontSize: '12px'
            }}>
              5 Tasks
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter variant="actions" style={{ paddingTop: '1rem' }}>
        <Button variant="primary" size="sm">View Details</Button>
        <Button variant="ghost" size="sm">Edit</Button>
      </CardFooter>
    </Card>
  ),
};
