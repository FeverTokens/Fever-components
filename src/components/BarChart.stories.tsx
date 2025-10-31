import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart } from './BarChart';

const meta: Meta<typeof BarChart> = {
  title: 'Components/BarChart',
  component: BarChart,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof BarChart>;

// Basic Examples
export const Default: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        data={[
          { label: 'Jan', value: 400 },
          { label: 'Feb', value: 300 },
          { label: 'Mar', value: 600 },
          { label: 'Apr', value: 800 },
          { label: 'May', value: 500 },
        ]}
      />
    </div>
  ),
};

export const WithCustomMax: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        data={[
          { label: 'Current', value: 65, max: 100 },
          { label: 'Target', value: 100, max: 100 },
        ]}
        maxValue={100}
      />
    </div>
  ),
};

// Variants
export const Success: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        variant="success"
        data={[
          { label: 'Q1', value: 2500 },
          { label: 'Q2', value: 3200 },
          { label: 'Q3', value: 4100 },
          { label: 'Q4', value: 3800 },
        ]}
      />
    </div>
  ),
};

export const Warning: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        variant="warning"
        data={[
          { label: 'CPU', value: 75 },
          { label: 'Memory', value: 85 },
          { label: 'Disk', value: 60 },
        ]}
        maxValue={100}
      />
    </div>
  ),
};

export const Error: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        variant="error"
        data={[
          { label: 'Failed', value: 15 },
          { label: 'Timeout', value: 8 },
          { label: 'Error', value: 12 },
        ]}
      />
    </div>
  ),
};

export const Mixed: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        variant="mixed"
        data={[
          { label: 'Passed', value: 85, variant: 'success' },
          { label: 'Warning', value: 10, variant: 'warning' },
          { label: 'Failed', value: 5, variant: 'error' },
        ]}
      />
    </div>
  ),
};

// Sizes
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '500px' }}>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Small</h4>
        <BarChart
          size="sm"
          data={[
            { label: 'A', value: 30 },
            { label: 'B', value: 50 },
            { label: 'C', value: 40 },
          ]}
        />
      </div>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Default</h4>
        <BarChart
          size="default"
          data={[
            { label: 'A', value: 30 },
            { label: 'B', value: 50 },
            { label: 'C', value: 40 },
          ]}
        />
      </div>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Large</h4>
        <BarChart
          size="lg"
          data={[
            { label: 'A', value: 30 },
            { label: 'B', value: 50 },
            { label: 'C', value: 40 },
          ]}
        />
      </div>
    </div>
  ),
};

// Spacing Options
export const Spacing: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '500px' }}>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Tight</h4>
        <BarChart
          spacing="tight"
          data={[
            { label: 'A', value: 30 },
            { label: 'B', value: 50 },
            { label: 'C', value: 40 },
            { label: 'D', value: 60 },
          ]}
        />
      </div>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Default</h4>
        <BarChart
          spacing="default"
          data={[
            { label: 'A', value: 30 },
            { label: 'B', value: 50 },
            { label: 'C', value: 40 },
            { label: 'D', value: 60 },
          ]}
        />
      </div>
      <div>
        <h4 style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Loose</h4>
        <BarChart
          spacing="loose"
          data={[
            { label: 'A', value: 30 },
            { label: 'B', value: 50 },
            { label: 'C', value: 40 },
            { label: 'D', value: 60 },
          ]}
        />
      </div>
    </div>
  ),
};

// Custom Labels
export const CustomLabels: Story = {
  render: () => (
    <div style={{ width: '600px' }}>
      <BarChart
        data={[
          { label: 'Product A', leftLabel: 'Product A', value: 1250, rightLabel: '$1,250' },
          { label: 'Product B', leftLabel: 'Product B', value: 2100, rightLabel: '$2,100' },
          { label: 'Product C', leftLabel: 'Product C', value: 890, rightLabel: '$890' },
          { label: 'Product D', leftLabel: 'Product D', value: 1650, rightLabel: '$1,650' },
        ]}
      />
    </div>
  ),
};

// Without Animation
export const WithoutAnimation: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        animated={false}
        data={[
          { label: 'Jan', value: 400 },
          { label: 'Feb', value: 300 },
          { label: 'Mar', value: 600 },
          { label: 'Apr', value: 800 },
        ]}
      />
    </div>
  ),
};

// Hide Labels/Values
export const WithoutLabels: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        showLabels={false}
        showValues={false}
        data={[
          { label: 'A', value: 30 },
          { label: 'B', value: 50 },
          { label: 'C', value: 40 },
          { label: 'D', value: 60 },
          { label: 'E', value: 45 },
        ]}
      />
    </div>
  ),
};

// Custom Colors
export const CustomColors: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <BarChart
        data={[
          { label: 'Red', value: 30, color: '#ef4444' },
          { label: 'Blue', value: 50, color: '#3b82f6' },
          { label: 'Green', value: 40, color: '#10b981' },
          { label: 'Purple', value: 60, color: '#8b5cf6' },
        ]}
      />
    </div>
  ),
};

// Real-World Example: Sales Dashboard
export const SalesDashboard: Story = {
  render: () => (
    <div style={{ width: '700px', padding: '24px', background: '#fafafa', borderRadius: '12px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}>Monthly Revenue</h3>
      <BarChart
        variant="success"
        data={[
          { label: 'Jan', value: 12500, rightLabel: '$12.5K' },
          { label: 'Feb', value: 15200, rightLabel: '$15.2K' },
          { label: 'Mar', value: 18900, rightLabel: '$18.9K' },
          { label: 'Apr', value: 22400, rightLabel: '$22.4K' },
          { label: 'May', value: 19800, rightLabel: '$19.8K' },
          { label: 'Jun', value: 25100, rightLabel: '$25.1K' },
        ]}
      />
    </div>
  ),
};

// Real-World Example: Performance Metrics
export const PerformanceMetrics: Story = {
  render: () => (
    <div style={{ width: '700px', padding: '24px', background: '#fafafa', borderRadius: '12px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}>System Performance</h3>
      <BarChart
        variant="mixed"
        data={[
          { label: 'CPU', leftLabel: 'CPU Usage', value: 45, max: 100, rightLabel: '45%', variant: 'success' },
          { label: 'Memory', leftLabel: 'Memory Usage', value: 72, max: 100, rightLabel: '72%', variant: 'warning' },
          { label: 'Disk', leftLabel: 'Disk Usage', value: 88, max: 100, rightLabel: '88%', variant: 'error' },
          { label: 'Network', leftLabel: 'Network Usage', value: 34, max: 100, rightLabel: '34%', variant: 'success' },
        ]}
      />
    </div>
  ),
};
