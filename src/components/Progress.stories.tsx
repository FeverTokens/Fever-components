import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from './Progress';

const meta = {
  title: 'Components/Progress',
  component: Progress,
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
      options: ['sm', 'default', 'lg'],
    },
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Progress
export const Default: Story = {
  args: {
    value: 50,
    max: 100,
  },
};

// With Label
export const WithLabel: Story = {
  args: {
    label: 'Upload Progress',
    value: 65,
    max: 100,
  },
};

// With Value Display
export const WithValue: Story = {
  args: {
    label: 'Processing',
    value: 75,
    max: 100,
    showValue: true,
  },
};

// Success Variant
export const Success: Story = {
  args: {
    label: 'Completed',
    value: 100,
    variant: 'success',
    showValue: true,
  },
};

// Warning Variant
export const Warning: Story = {
  args: {
    label: 'Storage Usage',
    value: 85,
    variant: 'warning',
    showValue: true,
  },
};

// Error Variant
export const Error: Story = {
  args: {
    label: 'Failed',
    value: 30,
    variant: 'error',
    showValue: true,
  },
};

// Small Size
export const Small: Story = {
  args: {
    label: 'Small Progress',
    value: 60,
    size: 'sm',
    showValue: true,
  },
};

// Large Size
export const Large: Story = {
  args: {
    label: 'Large Progress',
    value: 70,
    size: 'lg',
    showValue: true,
  },
};

// Indeterminate
export const Indeterminate: Story = {
  args: {
    label: 'Loading...',
    indeterminate: true,
  },
};

// Different Progress Levels
export const ProgressLevels: Story = {
  render: () => (
    <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Progress label="0%" value={0} showValue />
      <Progress label="25%" value={25} showValue />
      <Progress label="50%" value={50} showValue />
      <Progress label="75%" value={75} showValue />
      <Progress label="100%" value={100} variant="success" showValue />
    </div>
  ),
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Progress label="Default" value={60} variant="default" showValue />
      <Progress label="Success" value={100} variant="success" showValue />
      <Progress label="Warning" value={85} variant="warning" showValue />
      <Progress label="Error" value={40} variant="error" showValue />
    </div>
  ),
};

// All Sizes Showcase
export const AllSizes: Story = {
  render: () => (
    <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Progress label="Small" value={60} size="sm" showValue />
      <Progress label="Default" value={60} size="default" showValue />
      <Progress label="Large" value={60} size="lg" showValue />
    </div>
  ),
};

// File Upload Example
export const FileUploadExample: Story = {
  render: () => {
    const [progress, setProgress] = React.useState(0);
    const [isUploading, setIsUploading] = React.useState(false);

    const startUpload = () => {
      setIsUploading(true);
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 500);
    };

    return (
      <div style={{ width: '400px' }}>
        <Progress
          label="Uploading file.pdf"
          value={progress}
          variant={progress === 100 ? 'success' : 'default'}
          showValue
        />
        <button
          onClick={startUpload}
          disabled={isUploading}
          style={{
            marginTop: '16px',
            padding: '8px 16px',
            background: isUploading ? '#ccc' : '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isUploading ? 'not-allowed' : 'pointer',
          }}
        >
          {isUploading ? 'Uploading...' : progress === 100 ? 'Upload Again' : 'Start Upload'}
        </button>
      </div>
    );
  },
};

// Multi-step Progress Example
export const MultiStepProgress: Story = {
  render: () => {
    const [currentStep, setCurrentStep] = React.useState(1);
    const totalSteps = 4;
    const progress = (currentStep / totalSteps) * 100;

    const steps = [
      'Personal Information',
      'Account Details',
      'Preferences',
      'Confirmation',
    ];

    return (
      <div style={{ width: '500px' }}>
        <Progress
          label={`Step ${currentStep} of ${totalSteps}: ${steps[currentStep - 1]}`}
          value={progress}
          showValue
        />
        <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            style={{
              padding: '8px 16px',
              background: currentStep === 1 ? '#ccc' : '#666',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
            disabled={currentStep === totalSteps}
            style={{
              padding: '8px 16px',
              background: currentStep === totalSteps ? '#ccc' : '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: currentStep === totalSteps ? 'not-allowed' : 'pointer',
            }}
          >
            Next
          </button>
        </div>
      </div>
    );
  },
};
