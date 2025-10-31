import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PasswordStrength } from './PasswordStrength';
import { PasswordInput } from './PasswordInput';

const meta = {
  title: 'Components/PasswordStrength',
  component: PasswordStrength,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof PasswordStrength>;

export default meta;
type Story = StoryObj<typeof meta>;

// Weak Password
export const Weak: Story = {
  args: {
    password: 'pass',
    showLabel: true,
  },
};

// Fair Password
export const Fair: Story = {
  args: {
    password: 'password123',
    showLabel: true,
  },
};

// Good Password
export const Good: Story = {
  args: {
    password: 'Password123',
    showLabel: true,
  },
};

// Strong Password
export const Strong: Story = {
  args: {
    password: 'P@ssw0rd!123',
    showLabel: true,
  },
};

// Without Label
export const WithoutLabel: Story = {
  args: {
    password: 'P@ssw0rd!123',
    showLabel: false,
  },
};

// Empty Password
export const Empty: Story = {
  args: {
    password: '',
    showLabel: true,
  },
};

// Interactive Example
export const Interactive: Story = {
  render: () => {
    const [password, setPassword] = React.useState('');

    return (
      <div style={{ width: '300px' }}>
        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div style={{ marginTop: '8px' }}>
          <PasswordStrength password={password} />
        </div>
      </div>
    );
  },
};

// Registration Form with Strength Indicator
export const RegistrationFormExample: Story = {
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
              label="Create Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              helperText="Must be at least 8 characters"
            />
            <div style={{ marginTop: '8px' }}>
              <PasswordStrength password={password} />
            </div>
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
            Create Account
          </button>
        </form>
      </div>
    );
  },
};

// All Strength Levels
export const AllStrengthLevels: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '300px' }}>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Weak</p>
        <PasswordStrength password="pass" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Fair</p>
        <PasswordStrength password="password123" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Good</p>
        <PasswordStrength password="Password123" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Strong</p>
        <PasswordStrength password="P@ssw0rd!123" />
      </div>
    </div>
  ),
};

// Tips for Strong Password
export const WithPasswordTips: Story = {
  render: () => {
    const [password, setPassword] = React.useState('');

    const tips = [
      'At least 8 characters long',
      'Contains uppercase letters',
      'Contains lowercase letters',
      'Contains numbers',
      'Contains special characters',
    ];

    return (
      <div style={{ width: '350px' }}>
        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div style={{ marginTop: '8px' }}>
          <PasswordStrength password={password} />
        </div>
        <div style={{ marginTop: '16px', padding: '12px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: '500' }}>
            Password requirements:
          </p>
          <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px' }}>
            {tips.map((tip, idx) => (
              <li key={idx} style={{ marginBottom: '4px' }}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  },
};
