import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressRing } from './ProgressRing';

const meta = {
  title: 'Components/ProgressRing',
  component: ProgressRing,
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
      options: ['sm', 'default', 'lg', 'xl'],
    },
    thickness: {
      control: 'select',
      options: ['thin', 'default', 'thick'],
    },
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
  },
} satisfies Meta<typeof ProgressRing>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Progress Ring
export const Default: Story = {
  args: {
    value: 65,
    max: 100,
  },
};

// With Label
export const WithLabel: Story = {
  args: {
    value: 75,
    max: 100,
    label: 'Complete',
  },
};

// Success Variant
export const Success: Story = {
  args: {
    value: 100,
    variant: 'success',
    label: 'Done',
  },
};

// Warning Variant
export const Warning: Story = {
  args: {
    value: 85,
    variant: 'warning',
    label: 'High',
  },
};

// Error Variant
export const Error: Story = {
  args: {
    value: 30,
    variant: 'error',
    label: 'Low',
  },
};

// Small Size
export const Small: Story = {
  args: {
    value: 60,
    size: 'sm',
    label: 'Small',
  },
};

// Large Size
export const Large: Story = {
  args: {
    value: 70,
    size: 'lg',
    label: 'Large',
  },
};

// Extra Large Size
export const ExtraLarge: Story = {
  args: {
    value: 80,
    size: 'xl',
    label: 'XL',
  },
};

// Thin Thickness
export const Thin: Story = {
  args: {
    value: 65,
    thickness: 'thin',
  },
};

// Thick Thickness
export const Thick: Story = {
  args: {
    value: 65,
    thickness: 'thick',
  },
};

// Square Linecap
export const SquareLinecap: Story = {
  args: {
    value: 75,
    strokeLinecap: 'square',
  },
};

// Butt Linecap
export const ButtLinecap: Story = {
  args: {
    value: 75,
    strokeLinecap: 'butt',
  },
};

// Without Value Display
export const WithoutValue: Story = {
  args: {
    value: 65,
    showValue: false,
    label: 'Progress',
  },
};

// Not Animated
export const NotAnimated: Story = {
  args: {
    value: 65,
    animated: false,
  },
};

// Custom Children
export const CustomChildren: Story = {
  args: {
    value: 85,
  },
  render: (args) => (
    <ProgressRing {...args}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444' }}>
          85
        </div>
        <div style={{ fontSize: '12px', color: '#666' }}>
          Tasks Done
        </div>
      </div>
    </ProgressRing>
  ),
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
      <ProgressRing value={60} variant="default" label="Default" />
      <ProgressRing value={100} variant="success" label="Success" />
      <ProgressRing value={85} variant="warning" label="Warning" />
      <ProgressRing value={30} variant="error" label="Error" />
    </div>
  ),
};

// All Sizes Showcase
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
      <ProgressRing value={65} size="sm" label="SM" />
      <ProgressRing value={65} size="default" label="MD" />
      <ProgressRing value={65} size="lg" label="LG" />
      <ProgressRing value={65} size="xl" label="XL" />
    </div>
  ),
};

// All Thickness Showcase
export const AllThickness: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
      <ProgressRing value={65} thickness="thin" label="Thin" />
      <ProgressRing value={65} thickness="default" label="Default" />
      <ProgressRing value={65} thickness="thick" label="Thick" />
    </div>
  ),
};

// Dashboard Example
export const DashboardExample: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', maxWidth: '800px' }}>
      <ProgressRing value={92} variant="success" label="CPU" />
      <ProgressRing value={65} variant="default" label="Memory" />
      <ProgressRing value={87} variant="warning" label="Storage" />
      <ProgressRing value={45} variant="default" label="Network" />
    </div>
  ),
};

// Interactive Example
export const Interactive: Story = {
  render: () => {
    const [value, setValue] = React.useState(0);
    const [isRunning, setIsRunning] = React.useState(false);

    const startProgress = () => {
      setIsRunning(true);
      setValue(0);
      const interval = setInterval(() => {
        setValue((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsRunning(false);
            return 100;
          }
          return prev + 1;
        });
      }, 50);
    };

    return (
      <div>
        <ProgressRing
          value={value}
          variant={value === 100 ? 'success' : 'default'}
          label={value === 100 ? 'Done' : 'Loading'}
        />
        <button
          onClick={startProgress}
          disabled={isRunning}
          style={{
            marginTop: '20px',
            padding: '8px 16px',
            background: isRunning ? '#ccc' : '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isRunning ? 'not-allowed' : 'pointer',
          }}
        >
          {isRunning ? 'Running...' : value === 100 ? 'Run Again' : 'Start'}
        </button>
      </div>
    );
  },
};

// Skill Levels Example
export const SkillLevelsExample: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '20px', maxWidth: '600px' }}>
      <div style={{ textAlign: 'center' }}>
        <ProgressRing value={95} variant="success" size="sm" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>React</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <ProgressRing value={88} variant="success" size="sm" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>TypeScript</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <ProgressRing value={75} variant="default" size="sm" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Node.js</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <ProgressRing value={60} variant="warning" size="sm" />
        <p style={{ marginTop: '10px', fontSize: '14px' }}>Python</p>
      </div>
    </div>
  ),
};
