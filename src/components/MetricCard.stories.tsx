import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MetricCard } from './MetricCard';
import { TrendingUp, Users, AlertTriangle } from './Icons';
import { ArrowTrendingDownIcon, CurrencyDollarIcon, ChartBarIcon } from '@heroicons/react/24/outline';

// Rename for consistency with Icons
const TrendingDown = ArrowTrendingDownIcon;
const DollarSign = CurrencyDollarIcon;
const Activity = ChartBarIcon;

const meta = {
  title: 'Components/MetricCard',
  component: MetricCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'muted', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
    trend: {
      control: 'select',
      options: ['up', 'down', 'neutral'],
    },
    context: {
      control: 'select',
      options: ['financial', 'performance', 'error', 'neutral'],
    },
  },
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Metric Card
export const Default: Story = {
  args: {
    title: 'Total Revenue',
    value: '$45,231',
    change: '+20.1% from last month',
    trend: 'up',
  },
};

// With Icon
export const WithIcon: Story = {
  args: {
    title: 'Total Revenue',
    value: '$45,231',
    change: '+20.1% from last month',
    trend: 'up',
    icon: DollarSign,
  },
};

// Trending Up (Financial)
export const TrendingUpFinancial: Story = {
  args: {
    title: 'Sales',
    value: '$12,234',
    change: '+15.2%',
    trend: 'up',
    icon: TrendingUp,
    context: 'financial',
  },
};

// Trending Down (Financial)
export const TrendingDownFinancial: Story = {
  args: {
    title: 'Expenses',
    value: '$8,234',
    change: '-5.4%',
    trend: 'down',
    icon: TrendingDown,
    context: 'financial',
  },
};

// Trending Up (Error Context - Bad)
export const TrendingUpErrors: Story = {
  args: {
    title: 'Error Rate',
    value: '12.5%',
    change: '+3.2%',
    trend: 'up',
    icon: AlertTriangle,
    context: 'error',
  },
};

// Trending Down (Error Context - Good)
export const TrendingDownErrors: Story = {
  args: {
    title: 'Failed Requests',
    value: '2.1%',
    change: '-5.8%',
    trend: 'down',
    icon: AlertTriangle,
    context: 'error',
  },
};

// Neutral Trend
export const NeutralTrend: Story = {
  args: {
    title: 'Active Users',
    value: '2,350',
    change: 'No change',
    trend: 'neutral',
    icon: Users,
  },
};

// With Description
export const WithDescription: Story = {
  args: {
    title: 'Page Views',
    value: '125,432',
    change: '+12.5%',
    trend: 'up',
    icon: Activity,
    description: 'Last 30 days',
  },
};

// Elevated Variant
export const Elevated: Story = {
  args: {
    title: 'Total Users',
    value: '3,245',
    change: '+5.1%',
    trend: 'up',
    icon: Users,
    variant: 'elevated',
  },
};

// Muted Variant
export const Muted: Story = {
  args: {
    title: 'Total Users',
    value: '3,245',
    change: '+5.1%',
    trend: 'up',
    icon: Users,
    variant: 'muted',
  },
};

// Ghost Variant
export const Ghost: Story = {
  args: {
    title: 'Total Users',
    value: '3,245',
    change: '+5.1%',
    trend: 'up',
    icon: Users,
    variant: 'ghost',
  },
};

// Small Size
export const Small: Story = {
  args: {
    title: 'Revenue',
    value: '$45K',
    change: '+20.1%',
    trend: 'up',
    icon: DollarSign,
    size: 'sm',
  },
};

// Large Size
export const Large: Story = {
  args: {
    title: 'Total Revenue',
    value: '$45,231',
    change: '+20.1% from last month',
    trend: 'up',
    icon: DollarSign,
    size: 'lg',
  },
};

// Without Trend Icon
export const WithoutTrendIcon: Story = {
  args: {
    title: 'Active Sessions',
    value: '1,234',
    change: '+12.5%',
    trend: 'up',
    icon: Activity,
    showTrendIcon: false,
  },
};

// Dashboard Example
export const DashboardExample: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', maxWidth: '1200px' }}>
      <MetricCard
        title="Total Revenue"
        value="$45,231.89"
        change="+20.1% from last month"
        trend="up"
        icon={DollarSign}
        context="financial"
      />
      <MetricCard
        title="Subscriptions"
        value="+2,350"
        change="+180.1% from last month"
        trend="up"
        icon={Users}
        context="performance"
      />
      <MetricCard
        title="Sales"
        value="+12,234"
        change="+19% from last month"
        trend="up"
        icon={Activity}
        context="financial"
      />
      <MetricCard
        title="Error Rate"
        value="2.4%"
        change="-5.2% from last month"
        trend="down"
        icon={AlertTriangle}
        context="error"
      />
    </div>
  ),
};
