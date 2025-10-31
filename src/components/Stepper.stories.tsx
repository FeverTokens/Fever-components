import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper } from './Stepper';
import { useState } from 'react';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Orientation of the stepper',
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'Size variant',
    },
    currentStep: {
      control: 'number',
      description: 'Current active step index (0-based)',
    },
    allowStepClick: {
      control: 'boolean',
      description: 'Allow clicking on completed steps',
    },
    showStepNumber: {
      control: 'boolean',
      description: 'Show step numbers in circles',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleSteps = [
  {
    id: 1,
    label: 'Account Details',
    description: 'Enter your email and password',
  },
  {
    id: 2,
    label: 'Personal Information',
    description: 'Tell us about yourself',
  },
  {
    id: 3,
    label: 'Preferences',
    description: 'Choose your settings',
    optional: true,
  },
  {
    id: 4,
    label: 'Review',
    description: 'Confirm your information',
  },
];

// Interactive wrapper for controlled stepper
const InteractiveStepper = (args: any) => {
  const [currentStep, setCurrentStep] = useState(args.currentStep || 0);

  return (
    <div className="space-y-8">
      <Stepper
        {...args}
        currentStep={currentStep}
        onStepClick={setCurrentStep}
      />
      <div className="flex gap-4 justify-center">
        <button
          className="btn btn-secondary"
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button
          className="btn btn-primary"
          onClick={() => setCurrentStep(Math.min(args.steps.length - 1, currentStep + 1))}
          disabled={currentStep === args.steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export const Default: Story = {
  args: {
    steps: sampleSteps,
    currentStep: 1,
    orientation: 'horizontal',
    size: 'default',
    showStepNumber: true,
    allowStepClick: false,
  },
};

export const Vertical: Story = {
  args: {
    steps: sampleSteps,
    currentStep: 2,
    orientation: 'vertical',
    size: 'default',
    showStepNumber: true,
    allowStepClick: false,
  },
};

export const SmallSize: Story = {
  args: {
    steps: sampleSteps,
    currentStep: 1,
    orientation: 'horizontal',
    size: 'sm',
    showStepNumber: true,
    allowStepClick: false,
  },
};

export const LargeSize: Story = {
  args: {
    steps: sampleSteps,
    currentStep: 1,
    orientation: 'horizontal',
    size: 'lg',
    showStepNumber: true,
    allowStepClick: false,
  },
};

export const WithoutNumbers: Story = {
  args: {
    steps: sampleSteps,
    currentStep: 1,
    orientation: 'horizontal',
    size: 'default',
    showStepNumber: false,
    allowStepClick: false,
  },
};

export const ClickableSteps: Story = {
  render: (args) => <InteractiveStepper {...args} />,
  args: {
    steps: sampleSteps,
    currentStep: 2,
    orientation: 'horizontal',
    size: 'default',
    showStepNumber: true,
    allowStepClick: true,
  },
};

export const WithError: Story = {
  args: {
    steps: sampleSteps,
    currentStep: 2,
    errorStep: 1,
    orientation: 'horizontal',
    size: 'default',
    showStepNumber: true,
    allowStepClick: false,
  },
};

export const AllComplete: Story = {
  args: {
    steps: sampleSteps,
    currentStep: 4,
    orientation: 'horizontal',
    size: 'default',
    showStepNumber: true,
    allowStepClick: true,
  },
};

export const VerticalWithDescription: Story = {
  args: {
    steps: [
      {
        id: 1,
        label: 'Create Account',
        description: 'Set up your account with email and password. This information will be used to log in.',
      },
      {
        id: 2,
        label: 'Verify Email',
        description: 'Check your inbox for a verification link and click it to confirm your email address.',
      },
      {
        id: 3,
        label: 'Complete Profile',
        description: 'Add your personal details and preferences to personalize your experience.',
      },
      {
        id: 4,
        label: 'Start Using',
        description: 'You\'re all set! Begin exploring the platform and its features.',
      },
    ],
    currentStep: 1,
    orientation: 'vertical',
    size: 'default',
    showStepNumber: true,
    allowStepClick: false,
  },
};

export const Interactive: Story = {
  render: (args) => <InteractiveStepper {...args} />,
  args: {
    steps: sampleSteps,
    currentStep: 0,
    orientation: 'horizontal',
    size: 'default',
    showStepNumber: true,
    allowStepClick: true,
  },
};
