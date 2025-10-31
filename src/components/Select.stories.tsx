import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from './Select';

const meta = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic select
export const Default: Story = {
  render: () => (
    <div style={{ width: '250px' }}>
      <Select defaultValue="apple">
        <SelectTrigger>
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
          <SelectItem value="grape">Grape</SelectItem>
          <SelectItem value="mango">Mango</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

// With placeholder
export const WithPlaceholder: Story = {
  render: () => (
    <div style={{ width: '250px' }}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Choose an option" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Option 1</SelectItem>
          <SelectItem value="option2">Option 2</SelectItem>
          <SelectItem value="option3">Option 3</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

// Different sizes
export const SmallSize: Story = {
  render: () => (
    <div style={{ width: '200px' }}>
      <Select defaultValue="small">
        <SelectTrigger size="sm">
          <SelectValue placeholder="Small select" />
        </SelectTrigger>
        <SelectContent size="sm">
          <SelectItem value="small">Small option</SelectItem>
          <SelectItem value="tiny">Tiny option</SelectItem>
          <SelectItem value="mini">Mini option</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const LargeSize: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <Select defaultValue="large">
        <SelectTrigger size="lg">
          <SelectValue placeholder="Large select" />
        </SelectTrigger>
        <SelectContent size="lg">
          <SelectItem value="large">Large option</SelectItem>
          <SelectItem value="big">Big option</SelectItem>
          <SelectItem value="huge">Huge option</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

// With disabled items
export const WithDisabledItems: Story = {
  render: () => (
    <div style={{ width: '250px' }}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select a color" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="red">Red</SelectItem>
          <SelectItem value="blue" disabled>Blue (Disabled)</SelectItem>
          <SelectItem value="green">Green</SelectItem>
          <SelectItem value="yellow" disabled>Yellow (Disabled)</SelectItem>
          <SelectItem value="purple">Purple</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

// Long list
export const LongList: Story = {
  render: () => (
    <div style={{ width: '250px' }}>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select a country" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="us">United States</SelectItem>
          <SelectItem value="uk">United Kingdom</SelectItem>
          <SelectItem value="ca">Canada</SelectItem>
          <SelectItem value="au">Australia</SelectItem>
          <SelectItem value="de">Germany</SelectItem>
          <SelectItem value="fr">France</SelectItem>
          <SelectItem value="es">Spain</SelectItem>
          <SelectItem value="it">Italy</SelectItem>
          <SelectItem value="jp">Japan</SelectItem>
          <SelectItem value="cn">China</SelectItem>
          <SelectItem value="in">India</SelectItem>
          <SelectItem value="br">Brazil</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

// Controlled select
export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState('react');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '250px' }}>
        <Select value={value} onValueChange={setValue}>
          <SelectTrigger>
            <SelectValue placeholder="Select a framework" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="react">React</SelectItem>
            <SelectItem value="vue">Vue</SelectItem>
            <SelectItem value="angular">Angular</SelectItem>
            <SelectItem value="svelte">Svelte</SelectItem>
          </SelectContent>
        </Select>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>
          Selected: <strong>{value}</strong>
        </p>
      </div>
    );
  },
};

// Form example
export const FormExample: Story = {
  render: () => (
    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Category
        </label>
        <Select defaultValue="electronics">
          <SelectTrigger>
            <SelectValue placeholder="Choose category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="electronics">Electronics</SelectItem>
            <SelectItem value="clothing">Clothing</SelectItem>
            <SelectItem value="books">Books</SelectItem>
            <SelectItem value="food">Food & Beverages</SelectItem>
            <SelectItem value="toys">Toys & Games</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Priority
        </label>
        <Select defaultValue="medium">
          <SelectTrigger>
            <SelectValue placeholder="Select priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="urgent">Urgent</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  ),
};

// Multiple selects side by side
export const MultipleSideBySide: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px' }}>
      <div style={{ width: '180px' }}>
        <Select defaultValue="day">
          <SelectTrigger>
            <SelectValue placeholder="Day" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Day</SelectItem>
            <SelectItem value="week">Week</SelectItem>
            <SelectItem value="month">Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div style={{ width: '180px' }}>
        <Select defaultValue="asc">
          <SelectTrigger>
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="asc">Ascending</SelectItem>
            <SelectItem value="desc">Descending</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  ),
};
