import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'error', 'success'],
    },
    disabled: {
      control: 'boolean',
    },
    rows: {
      control: 'number',
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Default: Story = {
  args: {
    placeholder: 'Enter your text here...',
    rows: 4,
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter a description',
    rows: 4,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Tell us about yourself',
    helperText: 'Maximum 500 characters',
    rows: 5,
  },
};

export const Error: Story = {
  args: {
    label: 'Message',
    placeholder: 'Enter your message',
    errorText: 'This field is required',
    variant: 'error',
    rows: 4,
  },
};

export const Success: Story = {
  args: {
    label: 'Feedback',
    placeholder: 'Your feedback',
    successText: 'Thank you for your feedback!',
    variant: 'success',
    rows: 4,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Textarea',
    placeholder: 'Cannot edit',
    disabled: true,
    rows: 4,
  },
};

// Different sizes
export const Small: Story = {
  args: {
    label: 'Short Note',
    placeholder: 'Quick note...',
    rows: 2,
  },
};

export const Medium: Story = {
  args: {
    label: 'Comment',
    placeholder: 'Add a comment...',
    rows: 5,
  },
};

export const Large: Story = {
  args: {
    label: 'Article',
    placeholder: 'Write your article...',
    rows: 10,
  },
};

// With character counter
export const WithCharacterCounter: Story = {
  render: () => {
    const [text, setText] = React.useState('');
    const maxLength = 200;

    return (
      <div style={{ width: '400px' }}>
        <Textarea
          label="Description"
          placeholder="Enter description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          helperText={`${text.length}/${maxLength} characters`}
        />
      </div>
    );
  },
};

// Auto-resize
export const WithValue: Story = {
  args: {
    label: 'Pre-filled Content',
    value: 'This is some pre-filled content in the textarea.\n\nYou can edit this text.',
    rows: 4,
  },
};

// All states showcase
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <Textarea placeholder="Default state" rows={3} />
      <Textarea placeholder="With helper text" helperText="This is helper text" rows={3} />
      <Textarea placeholder="Error state" errorText="This field has an error" variant="error" rows={3} />
      <Textarea placeholder="Success state" successText="Looks good!" variant="success" rows={3} />
      <Textarea placeholder="Disabled state" disabled rows={3} />
    </div>
  ),
};

// Form example
export const FormExample: Story = {
  render: () => (
    <div style={{ width: '500px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Textarea
        label="Project Name"
        placeholder="Enter project name"
        rows={2}
      />
      <Textarea
        label="Description"
        placeholder="Describe your project"
        helperText="Provide a brief overview of your project goals"
        rows={4}
      />
      <Textarea
        label="Additional Notes"
        placeholder="Any additional information"
        rows={6}
      />
    </div>
  ),
};

// Contact form example
export const ContactForm: Story = {
  render: () => (
    <div style={{ width: '500px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Subject
        </label>
        <input
          type="text"
          placeholder="Enter subject"
          className="input"
          style={{ width: '100%' }}
        />
      </div>
      <Textarea
        label="Message"
        placeholder="Type your message here..."
        helperText="We'll respond within 24 hours"
        rows={8}
      />
    </div>
  ),
};

// With max length
export const WithMaxLength: Story = {
  render: () => {
    const [text, setText] = React.useState('');
    const maxLength = 150;
    const remaining = maxLength - text.length;
    const isNearLimit = remaining <= 20;

    return (
      <div style={{ width: '400px' }}>
        <Textarea
          label="Short Description"
          placeholder="Brief description"
          value={text}
          onChange={(e) => {
            if (e.target.value.length <= maxLength) {
              setText(e.target.value);
            }
          }}
          rows={4}
          helperText={`${remaining} characters remaining`}
          variant={isNearLimit && remaining > 0 ? 'default' : remaining === 0 ? 'error' : 'default'}
        />
      </div>
    );
  },
};
