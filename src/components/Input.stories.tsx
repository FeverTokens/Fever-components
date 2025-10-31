import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';
import { Search, Mail, Lock, User } from './Icons';

const meta = {
  title: 'Components/Input',
  component: Input,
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
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    placeholder: 'Choose a username',
    helperText: 'Must be at least 3 characters long',
  },
};

export const Error: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    errorText: 'This email is already taken',
    variant: 'error',
  },
};

export const Success: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    successText: 'Username is available!',
    variant: 'success',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'Cannot edit',
    disabled: true,
  },
};

// With icons
export const WithSearchIcon: Story = {
  args: {
    placeholder: 'Search...',
    icon: <Search className="w-4 h-4" />,
  },
};

export const WithEmailIcon: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    icon: <Mail className="w-4 h-4" />,
  },
};

export const WithPasswordIcon: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    icon: <Lock className="w-4 h-4" />,
  },
};

export const WithUserIcon: Story = {
  args: {
    label: 'Full Name',
    placeholder: 'Enter your name',
    icon: <User className="w-4 h-4" />,
    helperText: 'First and last name',
  },
};

// Different input types
export const Email: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'name@example.com',
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
  },
};

export const Number: Story = {
  args: {
    label: 'Age',
    type: 'number',
    placeholder: '25',
  },
};

export const Date: Story = {
  args: {
    label: 'Birth Date',
    type: 'date',
  },
};

// All states showcase
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <Input placeholder="Default state" />
      <Input placeholder="With helper text" helperText="Helper text goes here" />
      <Input placeholder="Error state" errorText="This field is required" variant="error" />
      <Input placeholder="Success state" successText="Looks good!" variant="success" />
      <Input placeholder="Disabled state" disabled />
    </div>
  ),
};

// Form example
export const LoginForm: Story = {
  render: () => (
    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Email"
        type="email"
        placeholder="name@example.com"
        icon={<Mail className="w-4 h-4" />}
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        icon={<Lock className="w-4 h-4" />}
        helperText="At least 8 characters"
      />
    </div>
  ),
};

// Search bar example
export const SearchBar: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <Input
        placeholder="Search for projects, users, or tags..."
        icon={<Search className="w-4 h-4" />}
      />
    </div>
  ),
};
