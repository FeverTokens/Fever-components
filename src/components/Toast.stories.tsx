import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast, ToastProvider, useToast } from './Toast';
import { Button } from './Button';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Demo Component
const ToastDemo = () => {
  const { addToast } = useToast();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '300px' }}>
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'info',
            title: 'Info',
            description: 'This is an informational message.',
            duration: 5000,
          });
        }}
      >
        Show Info Toast
      </Button>
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'success',
            title: 'Success',
            description: 'Your changes have been saved successfully.',
            duration: 5000,
          });
        }}
      >
        Show Success Toast
      </Button>
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'warning',
            title: 'Warning',
            description: 'Please review your changes before continuing.',
            duration: 5000,
          });
        }}
      >
        Show Warning Toast
      </Button>
      <Button
        variant="destructive"
        onClick={() => {
          addToast({
            variant: 'error',
            title: 'Error',
            description: 'Something went wrong. Please try again.',
            duration: 5000,
          });
        }}
      >
        Show Error Toast
      </Button>
    </div>
  );
};

// Default Toast
export const Default: Story = {
  render: () => <ToastDemo />,
};

// Success Toast
export const Success: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'success',
            title: 'Success!',
            description: 'Your operation completed successfully.',
            duration: 5000,
          });
        }}
      >
        Show Success Toast
      </Button>
    );
  },
};

// Warning Toast
export const Warning: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'warning',
            title: 'Warning',
            description: 'This action requires your attention.',
            duration: 5000,
          });
        }}
      >
        Show Warning Toast
      </Button>
    );
  },
};

// Error Toast
export const Error: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <Button
        variant="destructive"
        onClick={() => {
          addToast({
            variant: 'error',
            title: 'Error',
            description: 'Failed to process your request.',
            duration: 5000,
          });
        }}
      >
        Show Error Toast
      </Button>
    );
  },
};

// Info Toast
export const Info: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'info',
            title: 'Information',
            description: 'Here is some useful information.',
            duration: 5000,
          });
        }}
      >
        Show Info Toast
      </Button>
    );
  },
};

// Without Dismiss Button
export const WithoutDismissButton: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'success',
            title: 'Auto Dismiss',
            description: 'This toast will auto-dismiss in 3 seconds.',
            dismissible: false,
            duration: 3000,
          });
        }}
      >
        Show Auto-Dismiss Toast
      </Button>
    );
  },
};

// No Auto Dismiss
export const NoAutoDismiss: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'info',
            title: 'Manual Dismiss',
            description: 'This toast will stay until you dismiss it.',
            duration: 0,
          });
        }}
      >
        Show Persistent Toast
      </Button>
    );
  },
};

// Multiple Toasts
export const MultipleToasts: Story = {
  render: () => {
    const { addToast } = useToast();

    const showMultiple = () => {
      addToast({
        variant: 'info',
        title: 'First Toast',
        description: 'This is the first toast.',
        duration: 5000,
      });

      setTimeout(() => {
        addToast({
          variant: 'success',
          title: 'Second Toast',
          description: 'This is the second toast.',
          duration: 5000,
        });
      }, 500);

      setTimeout(() => {
        addToast({
          variant: 'warning',
          title: 'Third Toast',
          description: 'This is the third toast.',
          duration: 5000,
        });
      }, 1000);
    };

    return (
      <Button variant="primary" onClick={showMultiple}>
        Show Multiple Toasts
      </Button>
    );
  },
};

// Different Positions
export const DifferentPositions: Story = {
  render: () => {
    const [position, setPosition] = React.useState<'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'>('top-right');

    return (
      <ToastProvider position={position}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '300px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
              Toast Position
            </label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value as any)}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '8px',
                border: '1px solid #ddd',
              }}
            >
              <option value="top-right">Top Right</option>
              <option value="top-left">Top Left</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="top-center">Top Center</option>
              <option value="bottom-center">Bottom Center</option>
            </select>
          </div>
          <ToastDemo />
        </div>
      </ToastProvider>
    );
  },
};

// Action Toast
export const ActionToast: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <Button
        variant="primary"
        onClick={() => {
          addToast({
            variant: 'success',
            title: 'Item deleted',
            description: 'The item has been successfully deleted.',
            duration: 5000,
          });
        }}
      >
        Delete Item
      </Button>
    );
  },
};

// Loading Toast
export const LoadingToast: Story = {
  render: () => {
    const { addToast, removeToast } = useToast();

    const handleUpload = () => {
      const toastId = addToast({
        variant: 'info',
        title: 'Uploading...',
        description: 'Please wait while we upload your file.',
        duration: 0,
        dismissible: false,
      });

      setTimeout(() => {
        removeToast(toastId);
        addToast({
          variant: 'success',
          title: 'Upload Complete',
          description: 'Your file has been uploaded successfully.',
          duration: 5000,
        });
      }, 3000);
    };

    return (
      <Button variant="primary" onClick={handleUpload}>
        Upload File
      </Button>
    );
  },
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => {
    const { addToast } = useToast();

    const showAll = () => {
      addToast({
        variant: 'info',
        title: 'Info',
        description: 'This is an informational message.',
        duration: 5000,
      });

      setTimeout(() => {
        addToast({
          variant: 'success',
          title: 'Success',
          description: 'Operation completed successfully.',
          duration: 5000,
        });
      }, 300);

      setTimeout(() => {
        addToast({
          variant: 'warning',
          title: 'Warning',
          description: 'Please review this carefully.',
          duration: 5000,
        });
      }, 600);

      setTimeout(() => {
        addToast({
          variant: 'error',
          title: 'Error',
          description: 'Something went wrong.',
          duration: 5000,
        });
      }, 900);
    };

    return (
      <Button variant="primary" onClick={showAll}>
        Show All Toast Variants
      </Button>
    );
  },
};

// Real-World Examples
export const RealWorldExamples: Story = {
  render: () => {
    const { addToast } = useToast();

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '300px' }}>
        <Button
          variant="primary"
          onClick={() => {
            addToast({
              variant: 'success',
              title: 'Message sent',
              description: 'Your message has been sent successfully.',
              duration: 5000,
            });
          }}
        >
          Send Message
        </Button>

        <Button
          variant="primary"
          onClick={() => {
            addToast({
              variant: 'success',
              title: 'Settings saved',
              description: 'Your preferences have been updated.',
              duration: 5000,
            });
          }}
        >
          Save Settings
        </Button>

        <Button
          variant="primary"
          onClick={() => {
            addToast({
              variant: 'warning',
              title: 'Slow connection',
              description: 'Your connection is slower than usual.',
              duration: 5000,
            });
          }}
        >
          Check Connection
        </Button>

        <Button
          variant="destructive"
          onClick={() => {
            addToast({
              variant: 'error',
              title: 'Payment failed',
              description: 'Unable to process your payment. Please try again.',
              duration: 5000,
            });
          }}
        >
          Process Payment
        </Button>

        <Button
          variant="primary"
          onClick={() => {
            addToast({
              variant: 'info',
              title: 'New update available',
              description: 'A new version is available. Update now?',
              duration: 10000,
            });
          }}
        >
          Check for Updates
        </Button>
      </div>
    );
  },
};
