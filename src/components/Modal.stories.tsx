import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal } from './Modal';
import { Button } from './Button';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'confirmation', 'success', 'warning', 'error'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg', 'xl'],
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Modal
export const Default: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Modal
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Modal Title"
          description="This is a description of what this modal does."
        >
          <p>This is the main content of the modal.</p>
        </Modal>
      </>
    );
  },
};

// Confirmation Modal
export const Confirmation: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Delete Item
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          variant="confirmation"
          title="Are you sure?"
          description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
          primaryAction={{
            label: 'Delete',
            onClick: () => {
              console.log('Deleted');
              setOpen(false);
            },
            variant: 'destructive',
          }}
          secondaryAction={{
            label: 'Cancel',
            onClick: () => setOpen(false),
          }}
        />
      </>
    );
  },
};

// Success Modal
export const Success: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Show Success
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          variant="success"
          title="Success!"
          description="Your changes have been saved successfully."
          primaryAction={{
            label: 'Done',
            onClick: () => setOpen(false),
          }}
        />
      </>
    );
  },
};

// Warning Modal
export const Warning: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Show Warning
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          variant="warning"
          title="Warning"
          description="Please review your changes before continuing. Some data may be lost."
          primaryAction={{
            label: 'Continue',
            onClick: () => setOpen(false),
          }}
          secondaryAction={{
            label: 'Cancel',
            onClick: () => setOpen(false),
          }}
        />
      </>
    );
  },
};

// Error Modal
export const Error: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Show Error
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          variant="error"
          title="Error"
          description="Something went wrong. Please try again later."
          primaryAction={{
            label: 'Close',
            onClick: () => setOpen(false),
            variant: 'destructive',
          }}
        />
      </>
    );
  },
};

// Small Size
export const Small: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Small Modal
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          size="sm"
          title="Small Modal"
          description="This is a small modal."
          primaryAction={{
            label: 'Close',
            onClick: () => setOpen(false),
          }}
        />
      </>
    );
  },
};

// Large Size
export const Large: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Large Modal
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          size="lg"
          title="Large Modal"
          description="This modal has more space for content."
        >
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris.
          </p>
        </Modal>
      </>
    );
  },
};

// Extra Large Size
export const ExtraLarge: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Extra Large Modal
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          size="xl"
          title="Extra Large Modal"
          description="This modal has the most space available."
        >
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <p>This is an extra large modal with plenty of room for complex content.</p>
          </div>
        </Modal>
      </>
    );
  },
};

// No Icon
export const NoIcon: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          No Icon Modal
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          showIcon={false}
          title="No Icon"
          description="This modal doesn't display an icon."
          primaryAction={{
            label: 'Close',
            onClick: () => setOpen(false),
          }}
        />
      </>
    );
  },
};

// No Close Button
export const NoCloseButton: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          No Close Button
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          showCloseButton={false}
          title="No Close Button"
          description="This modal can only be closed using the button below."
          primaryAction={{
            label: 'Close Modal',
            onClick: () => setOpen(false),
          }}
        />
      </>
    );
  },
};

// No Overlay Click
export const NoOverlayClick: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          No Overlay Click
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          closeOnOverlayClick={false}
          title="No Overlay Click"
          description="Clicking outside won't close this modal."
          primaryAction={{
            label: 'Close',
            onClick: () => setOpen(false),
          }}
        />
      </>
    );
  },
};
