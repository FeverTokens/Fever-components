import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './Alert';
import { Zap, Heart, Shield } from './Icons';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'warning', 'error', 'info'],
    },
    dismissible: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Information',
    description: 'This is an informational alert message.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Success',
    description: 'Your changes have been saved successfully.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Warning',
    description: 'Please review your settings before proceeding.',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Error',
    description: 'An error occurred while processing your request.',
  },
};

// With only title
export const TitleOnly: Story = {
  args: {
    variant: 'info',
    title: 'Quick notification',
  },
};

// With only description
export const DescriptionOnly: Story = {
  args: {
    variant: 'success',
    description: 'Operation completed successfully.',
  },
};

// Dismissible
export const Dismissible: Story = {
  args: {
    variant: 'info',
    title: 'Dismissible Alert',
    description: 'Click the X button to dismiss this alert.',
    dismissible: true,
    onDismiss: () => alert('Alert dismissed!'),
  },
};

// Custom icon
export const CustomIcon: Story = {
  args: {
    variant: 'info',
    title: 'Custom Icon',
    description: 'This alert uses a custom icon instead of the default.',
    icon: <Zap className="w-5 h-5" />,
  },
};

// No icon
export const NoIcon: Story = {
  args: {
    variant: 'warning',
    title: 'No Icon Alert',
    description: 'This alert has no icon.',
    icon: null,
  },
};

// Long content
export const LongContent: Story = {
  args: {
    variant: 'warning',
    title: 'Important Notice',
    description: 'This is a longer alert message that contains more detailed information about the situation. It demonstrates how the alert component handles multiple lines of text and maintains proper spacing and readability throughout the entire message.',
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '500px' }}>
      <Alert variant="info" title="Info" description="This is an informational message." />
      <Alert variant="success" title="Success" description="Operation completed successfully." />
      <Alert variant="warning" title="Warning" description="Please proceed with caution." />
      <Alert variant="error" title="Error" description="Something went wrong." />
    </div>
  ),
};

// Real-world examples
export const FormValidation: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '500px' }}>
      <Alert
        variant="error"
        title="Form Validation Failed"
        description="Please correct the errors below before submitting."
      />
      <Alert
        variant="warning"
        title="Unsaved Changes"
        description="You have unsaved changes. Click save to keep your work."
      />
    </div>
  ),
};

export const SystemNotifications: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '500px' }}>
      <Alert
        variant="success"
        title="Update Complete"
        description="Your profile has been updated successfully."
        dismissible
      />
      <Alert
        variant="info"
        title="New Feature Available"
        description="Check out our new dashboard analytics feature."
        icon={<Zap className="w-5 h-5" />}
        dismissible
      />
      <Alert
        variant="warning"
        title="Maintenance Scheduled"
        description="System maintenance will occur on Sunday at 2 AM EST."
        dismissible
      />
    </div>
  ),
};

export const PaymentAlerts: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '500px' }}>
      <Alert
        variant="success"
        title="Payment Successful"
        description="Your payment of $99.00 has been processed."
      />
      <Alert
        variant="warning"
        title="Payment Pending"
        description="Your payment is being processed. This may take up to 24 hours."
      />
      <Alert
        variant="error"
        title="Payment Failed"
        description="We couldn't process your payment. Please check your card details."
      />
    </div>
  ),
};

export const InteractiveExample: Story = {
  render: () => {
    const [visible, setVisible] = React.useState(true);

    return (
      <div style={{ width: '500px' }}>
        {visible ? (
          <Alert
            variant="info"
            title="Welcome!"
            description="This is a dismissible alert. Click the X to dismiss."
            dismissible
            onDismiss={() => setVisible(false)}
          />
        ) : (
          <button
            onClick={() => setVisible(true)}
            style={{
              padding: '8px 16px',
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Show Alert Again
          </button>
        )}
      </div>
    );
  },
};

export const WithCustomIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '500px' }}>
      <Alert
        variant="success"
        title="Favorite Added"
        description="Item has been added to your favorites."
        icon={<Heart className="w-5 h-5" />}
      />
      <Alert
        variant="info"
        title="Secure Connection"
        description="Your connection is encrypted and secure."
        icon={<Shield className="w-5 h-5" />}
      />
      <Alert
        variant="warning"
        title="High Performance Mode"
        description="Performance mode is enabled."
        icon={<Zap className="w-5 h-5" />}
      />
    </div>
  ),
};
