import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeToggle } from './ThemeToggle';
import { ThemeProvider } from './ThemeProvider';

const meta = {
  title: 'Components/ThemeToggle',
  component: ThemeToggle,
  decorators: [
    (Story) => (
      <ThemeProvider defaultTheme="light">
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ["fever-sky", "fever-glow", "fever-slide", "fever-pulse", "fever-minimal"],
      description: 'The visual style variant of the theme toggle',
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'The size of the theme toggle',
    },
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

// Fever Branded Variants
export const FeverGlow: Story = {
  args: {
    variant: 'fever-glow',
  },
  parameters: {
    docs: {
      description: {
        story: 'Fever-branded toggle with glowing red accent and pulsing animation in dark mode. Features the signature Fever red color (#ef4444).',
      },
    },
  },
};

export const FeverSlide: Story = {
  args: {
    variant: 'fever-slide',
  },
  parameters: {
    docs: {
      description: {
        story: 'Sliding toggle with Fever red gradient indicator. Clean and professional with smooth transitions.',
      },
    },
  },
};

export const FeverPulse: Story = {
  args: {
    variant: 'fever-pulse',
  },
  parameters: {
    docs: {
      description: {
        story: 'Pulsing circular button with Fever red gradient. Features animated pulse rings in dark mode for maximum impact.',
      },
    },
  },
};

export const FeverMinimal: Story = {
  args: {
    variant: 'fever-minimal',
  },
  parameters: {
    docs: {
      description: {
        story: 'Ultra-minimal icon toggle with subtle Fever red branding. Perfect for clean, professional interfaces.',
      },
    },
  },
};

export const FeverSky: Story = {
  args: {
    variant: 'fever-sky',
  },
  parameters: {
    docs: {
      description: {
        story: 'Sky morphing animation with Fever red sunset colors transforming to red-tinted starry night. Features floating clouds, twinkling red stars, and smooth transitions. Click to toggle between themes!',
      },
    },
  },
};

// Size Variants
export const SmallSize: Story = {
  args: {
    variant: 'fever-sky',
    size: 'sm',
  },
};

export const DefaultSize: Story = {
  args: {
    variant: 'fever-sky',
    size: 'default',
  },
};

export const LargeSize: Story = {
  args: {
    variant: 'fever-sky',
    size: 'lg',
  },
};

