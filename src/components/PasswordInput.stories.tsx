import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PasswordInput } from './PasswordInput';

const meta = {
  title: 'Components/PasswordInput',
  component: PasswordInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'error', 'success'],
    },
  },
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Password Input
export const Default: Story = {
  args: {
    placeholder: 'Enter your password',
  },
};

// With Label
export const WithLabel: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
  },
};

// With Helper Text
export const WithHelperText: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    helperText: 'Password must be at least 8 characters',
  },
};

// Error State
export const ErrorState: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    errorText: 'Password is required',
  },
};

// Success State
export const SuccessState: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    successText: 'Password is strong',
  },
};

// Disabled State
export const Disabled: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    disabled: true,
  },
};

// Without Toggle
export const WithoutToggle: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    showToggle: false,
  },
};

// Required Field
export const Required: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    required: true,
    helperText: 'This field is required',
  },
};

// Login Form Example
export const LoginForm: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <form>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="input"
            style={{ width: '100%' }}
          />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <PasswordInput
            label="Password"
            placeholder="Enter your password"
          />
        </div>
        <button
          type="submit"
          className="button"
          style={{
            width: '100%',
            padding: '10px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          Sign In
        </button>
      </form>
    </div>
  ),
};

// Registration Form Example
export const RegistrationForm: Story = {
  render: () => {
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setConfirmPassword(value);
      if (password && value && password !== value) {
        setError('Passwords do not match');
      } else {
        setError('');
      }
    };

    return (
      <div style={{ width: '300px' }}>
        <form>
          <div style={{ marginBottom: '16px' }}>
            <PasswordInput
              label="Password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              helperText="Must be at least 8 characters"
            />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <PasswordInput
              label="Confirm Password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              errorText={error}
            />
          </div>
        </form>
      </div>
    );
  },
};

// All States Showcase
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '300px' }}>
      <PasswordInput
        label="Default"
        placeholder="Enter password"
      />
      <PasswordInput
        label="With Helper"
        placeholder="Enter password"
        helperText="At least 8 characters"
      />
      <PasswordInput
        label="Error State"
        placeholder="Enter password"
        errorText="Password is too weak"
      />
      <PasswordInput
        label="Success State"
        placeholder="Enter password"
        successText="Password is strong"
      />
      <PasswordInput
        label="Disabled"
        placeholder="Enter password"
        disabled
      />
    </div>
  ),
};
