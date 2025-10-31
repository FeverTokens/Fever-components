import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './Collapsible';
import { ChevronDown } from 'lucide-react';

const ChevronDownIcon = ChevronDown;

const meta: Meta<typeof Collapsible> = {
  title: 'Components/Collapsible',
  component: Collapsible,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Collapsible>;

// Basic Example
export const Default: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <Collapsible>
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: '#f3f4f6',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Click to expand
        </CollapsibleTrigger>
        <CollapsibleContent style={{ padding: '12px', marginTop: '8px' }}>
          <p>This content is collapsible. Click the trigger above to toggle visibility.</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
};

// With Icon
export const WithIcon: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <div style={{ width: '400px' }}>
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger style={{
            padding: '12px',
            width: '100%',
            textAlign: 'left',
            background: '#f3f4f6',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span>Expand for more information</span>
            <ChevronDownIcon
              style={{
                width: '20px',
                height: '20px',
                transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s'
              }}
            />
          </CollapsibleTrigger>
          <CollapsibleContent style={{ padding: '12px', marginTop: '8px' }}>
            <p>Here's some additional information that was hidden before.</p>
            <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
              <li>Feature 1</li>
              <li>Feature 2</li>
              <li>Feature 3</li>
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </div>
    );
  },
};

// Variants
export const Bordered: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <Collapsible variant="bordered">
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Bordered Collapsible
        </CollapsibleTrigger>
        <CollapsibleContent style={{ paddingTop: '12px' }}>
          <p>This collapsible has a bordered container variant.</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
};

export const Filled: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <Collapsible variant="filled">
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Filled Collapsible
        </CollapsibleTrigger>
        <CollapsibleContent style={{ paddingTop: '12px' }}>
          <p>This collapsible has a filled background variant.</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
};

// Default Open
export const DefaultOpen: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <Collapsible defaultOpen>
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: '#f3f4f6',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Already Expanded
        </CollapsibleTrigger>
        <CollapsibleContent style={{ padding: '12px', marginTop: '8px' }}>
          <p>This collapsible starts in the open state by default.</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
};

// Disabled
export const Disabled: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <Collapsible disabled>
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: '#f3f4f6',
          border: 'none',
          borderRadius: '8px',
          cursor: 'not-allowed',
          fontWeight: '600',
          opacity: 0.5
        }}>
          Disabled Collapsible
        </CollapsibleTrigger>
        <CollapsibleContent style={{ padding: '12px', marginTop: '8px' }}>
          <p>This content cannot be toggled.</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
};

// Animation Speeds
export const AnimationSpeeds: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <Collapsible variant="bordered">
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Default Speed
        </CollapsibleTrigger>
        <CollapsibleContent animation="default" style={{ paddingTop: '12px' }}>
          <p>Default animation speed (200ms).</p>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible variant="bordered">
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Smooth Animation
        </CollapsibleTrigger>
        <CollapsibleContent animation="smooth" style={{ paddingTop: '12px' }}>
          <p>Smooth animation speed (300ms with easing).</p>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible variant="bordered">
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Fast Animation
        </CollapsibleTrigger>
        <CollapsibleContent animation="fast" style={{ paddingTop: '12px' }}>
          <p>Fast animation speed (150ms).</p>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible variant="bordered">
        <CollapsibleTrigger style={{
          padding: '12px',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Instant (No Animation)
        </CollapsibleTrigger>
        <CollapsibleContent animation="instant" style={{ paddingTop: '12px' }}>
          <p>No animation.</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
};

// Real-World Example: FAQ
export const FAQ: Story = {
  render: () => (
    <div style={{ width: '600px', padding: '24px', background: '#fafafa', borderRadius: '12px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}>Frequently Asked Questions</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[
          {
            question: 'What is Fever Components?',
            answer: 'Fever Components is a modern React component library built with TypeScript and Tailwind CSS.'
          },
          {
            question: 'How do I install it?',
            answer: 'You can install Fever Components using npm: npm install fever-components'
          },
          {
            question: 'Is it free to use?',
            answer: 'Yes, Fever Components is open source and free to use in your projects.'
          },
          {
            question: 'Does it support TypeScript?',
            answer: 'Yes, all components are written in TypeScript and include full type definitions.'
          }
        ].map((item, index) => {
          const [open, setOpen] = React.useState(false);

          return (
            <Collapsible key={index} variant="bordered" open={open} onOpenChange={setOpen}>
              <CollapsibleTrigger style={{
                padding: '16px',
                width: '100%',
                textAlign: 'left',
                background: 'white',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span>{item.question}</span>
                <ChevronDownIcon
                  style={{
                    width: '20px',
                    height: '20px',
                    transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s',
                    flexShrink: 0
                  }}
                />
              </CollapsibleTrigger>
              <CollapsibleContent style={{
                paddingTop: '12px',
                paddingBottom: '4px',
                color: '#666'
              }}>
                {item.answer}
              </CollapsibleContent>
            </Collapsible>
          );
        })}
      </div>
    </div>
  ),
};

// Real-World Example: Settings Panel
export const SettingsPanel: Story = {
  render: () => (
    <div style={{ width: '500px', padding: '24px', background: '#fafafa', borderRadius: '12px' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}>Settings</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Collapsible variant="filled">
          <CollapsibleTrigger style={{
            padding: '12px',
            width: '100%',
            textAlign: 'left',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600'
          }}>
            Account Settings
          </CollapsibleTrigger>
          <CollapsibleContent style={{ paddingTop: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px' }}>
                <input type="checkbox" style={{ marginRight: '8px' }} />
                Email notifications
              </label>
              <label style={{ fontSize: '14px' }}>
                <input type="checkbox" style={{ marginRight: '8px' }} />
                SMS notifications
              </label>
              <label style={{ fontSize: '14px' }}>
                <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
                Push notifications
              </label>
            </div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible variant="filled">
          <CollapsibleTrigger style={{
            padding: '12px',
            width: '100%',
            textAlign: 'left',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600'
          }}>
            Privacy Settings
          </CollapsibleTrigger>
          <CollapsibleContent style={{ paddingTop: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px' }}>
                <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
                Public profile
              </label>
              <label style={{ fontSize: '14px' }}>
                <input type="checkbox" style={{ marginRight: '8px' }} />
                Show email
              </label>
              <label style={{ fontSize: '14px' }}>
                <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
                Allow search engines
              </label>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  ),
};
