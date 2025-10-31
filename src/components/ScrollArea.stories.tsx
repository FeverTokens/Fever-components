import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollArea } from './ScrollArea';

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['vertical', 'horizontal', 'both'],
    },
    scrollbarVisibility: {
      control: 'select',
      options: ['always', 'hover'],
    },
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const longText = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.
Eos qui ratione voluptatem sequi nesciunt neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.

At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti.
Quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.
Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
`.trim();

const codeExample = `function ExampleComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]);

  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`;

// Default Vertical Scroll
export const Default: Story = {
  args: {
    maxHeight: '200px',
    children: <div style={{ padding: '16px' }}>{longText}</div>,
  },
};

// Horizontal Scroll
export const Horizontal: Story = {
  args: {
    direction: 'horizontal',
    maxHeight: '200px',
    children: (
      <div style={{ padding: '16px', width: '1000px' }}>
        <p>This content is wider than the container and will scroll horizontally.</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              style={{
                minWidth: '100px',
                height: '80px',
                background: '#f5f5f5',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Item {i + 1}
            </div>
          ))}
        </div>
      </div>
    ),
  },
};

// Both Directions
export const BothDirections: Story = {
  args: {
    direction: 'both',
    maxHeight: '200px',
    children: (
      <div style={{ padding: '16px', width: '800px' }}>
        <p>This content scrolls both vertically and horizontally.</p>
        <div>{longText}</div>
      </div>
    ),
  },
};

// Always Show Scrollbar
export const AlwaysShowScrollbar: Story = {
  args: {
    maxHeight: '200px',
    scrollbarVisibility: 'always',
    children: <div style={{ padding: '16px' }}>{longText}</div>,
  },
};

// Show on Hover
export const ShowOnHover: Story = {
  args: {
    maxHeight: '200px',
    scrollbarVisibility: 'hover',
    children: <div style={{ padding: '16px' }}>{longText}</div>,
  },
};

// Code Block Example
export const CodeBlock: Story = {
  args: {
    maxHeight: '300px',
    children: (
      <pre style={{
        padding: '16px',
        background: '#1e1e1e',
        color: '#d4d4d4',
        borderRadius: '8px',
        margin: 0,
        fontSize: '14px',
        lineHeight: '1.5',
      }}>
        {codeExample}
      </pre>
    ),
  },
};

// JSON Viewer Example
export const JSONViewer: Story = {
  args: {
    maxHeight: '300px',
    children: (
      <pre style={{
        padding: '16px',
        background: '#f5f5f5',
        borderRadius: '8px',
        margin: 0,
        fontSize: '13px',
        lineHeight: '1.4',
      }}>
        {JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          age: 30,
          address: {
            street: '123 Main St',
            city: 'New York',
            state: 'NY',
            zip: '10001',
          },
          hobbies: ['reading', 'coding', 'gaming'],
          isActive: true,
        }, null, 2)}
      </pre>
    ),
  },
};

// List Example
export const ListExample: Story = {
  args: {
    maxHeight: '300px',
    children: (
      <div style={{ padding: '16px' }}>
        <h3 style={{ marginTop: 0 }}>Items List</h3>
        <ul style={{ paddingLeft: '20px' }}>
          {Array.from({ length: 50 }).map((_, i) => (
            <li key={i} style={{ marginBottom: '8px' }}>
              List item {i + 1}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
};

// Table Example
export const TableExample: Story = {
  args: {
    maxHeight: '300px',
    children: (
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f5f5f5', position: 'sticky', top: 0 }}>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Name</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Email</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 30 }).map((_, i) => (
            <tr key={i}>
              <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>User {i + 1}</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>user{i + 1}@example.com</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                <span style={{
                  padding: '4px 8px',
                  borderRadius: '4px',
                  background: i % 3 === 0 ? '#d4edda' : i % 3 === 1 ? '#fff3cd' : '#f8d7da',
                  color: i % 3 === 0 ? '#155724' : i % 3 === 1 ? '#856404' : '#721c24',
                  fontSize: '12px',
                }}>
                  {i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Inactive'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
};

// Chat Messages Example
export const ChatMessagesExample: Story = {
  args: {
    maxHeight: '400px',
    children: (
      <div style={{ padding: '16px' }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            style={{
              marginBottom: '12px',
              padding: '12px',
              background: i % 2 === 0 ? '#f5f5f5' : '#e3f2fd',
              borderRadius: '8px',
              maxWidth: '80%',
              marginLeft: i % 2 === 0 ? 0 : 'auto',
            }}
          >
            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
              {i % 2 === 0 ? 'Alice' : 'Bob'}
            </div>
            <div style={{ fontSize: '14px' }}>
              Message content {i + 1}. This is a sample message in the chat.
            </div>
          </div>
        ))}
      </div>
    ),
  },
};

// Different Heights
export const DifferentHeights: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '20px' }}>
      <ScrollArea maxHeight="150px">
        <div style={{ padding: '16px' }}>
          <h4 style={{ marginTop: 0 }}>Small (150px)</h4>
          {longText}
        </div>
      </ScrollArea>
      <ScrollArea maxHeight="300px">
        <div style={{ padding: '16px' }}>
          <h4 style={{ marginTop: 0 }}>Medium (300px)</h4>
          {longText}
        </div>
      </ScrollArea>
      <ScrollArea maxHeight="450px">
        <div style={{ padding: '16px' }}>
          <h4 style={{ marginTop: 0 }}>Large (450px)</h4>
          {longText}
        </div>
      </ScrollArea>
    </div>
  ),
};
