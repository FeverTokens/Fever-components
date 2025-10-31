import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from './Dropdown';
import { Button } from './Button';
import { ChevronDown } from './Icons';

const meta = {
  title: 'Components/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Dropdown
export const Default: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">
          Open Menu
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Settings</DropdownItem>
        <DropdownSeparator />
        <DropdownItem>Logout</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// With Labels
export const WithLabels: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">
          Options
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>Account</DropdownLabel>
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Settings</DropdownItem>
        <DropdownSeparator />
        <DropdownLabel>Actions</DropdownLabel>
        <DropdownItem>Share</DropdownItem>
        <DropdownItem>Export</DropdownItem>
        <DropdownSeparator />
        <DropdownItem variant="destructive">Delete</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Destructive Items
export const WithDestructiveAction: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">
          Actions
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Edit</DropdownItem>
        <DropdownItem>Duplicate</DropdownItem>
        <DropdownItem>Archive</DropdownItem>
        <DropdownSeparator />
        <DropdownItem variant="destructive">Delete</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Disabled Items
export const WithDisabledItems: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">
          Menu
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Available Action</DropdownItem>
        <DropdownItem disabled>Disabled Action</DropdownItem>
        <DropdownItem>Another Action</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Align Start
export const AlignStart: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">Align Start</Button>
      </DropdownTrigger>
      <DropdownContent align="start">
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
        <DropdownItem>Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Align Center
export const AlignCenter: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">Align Center</Button>
      </DropdownTrigger>
      <DropdownContent align="center">
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
        <DropdownItem>Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Align End
export const AlignEnd: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">Align End</Button>
      </DropdownTrigger>
      <DropdownContent align="end">
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
        <DropdownItem>Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Small Size
export const Small: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline" size="sm">Small Menu</Button>
      </DropdownTrigger>
      <DropdownContent size="sm">
        <DropdownItem>Small Item 1</DropdownItem>
        <DropdownItem>Small Item 2</DropdownItem>
        <DropdownItem>Small Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Large Size
export const Large: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline" size="lg">Large Menu</Button>
      </DropdownTrigger>
      <DropdownContent size="lg">
        <DropdownItem>Large Item 1</DropdownItem>
        <DropdownItem>Large Item 2</DropdownItem>
        <DropdownItem>Large Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};

// Complex Menu
export const ComplexMenu: Story = {
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="primary">
          User Menu
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>My Account</DropdownLabel>
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Billing</DropdownItem>
        <DropdownItem>Team</DropdownItem>
        <DropdownSeparator />
        <DropdownLabel>Settings</DropdownLabel>
        <DropdownItem>Preferences</DropdownItem>
        <DropdownItem>Notifications</DropdownItem>
        <DropdownItem disabled>API Keys (Coming Soon)</DropdownItem>
        <DropdownSeparator />
        <DropdownItem>Help & Support</DropdownItem>
        <DropdownItem variant="destructive">Logout</DropdownItem>
      </DropdownContent>
    </Dropdown>
  ),
};
