import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';
import { Home, Settings, Users, FileText } from './Icons';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Tabs
export const Default: Story = {
  render: () => (
    <Tabs defaultValue="tab1" style={{ width: '500px' }}>
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Tab 1 Content</h3>
          <p>This is the content for tab 1.</p>
        </div>
      </TabsContent>
      <TabsContent value="tab2">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Tab 2 Content</h3>
          <p>This is the content for tab 2.</p>
        </div>
      </TabsContent>
      <TabsContent value="tab3">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Tab 3 Content</h3>
          <p>This is the content for tab 3.</p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Pills Variant
export const Pills: Story = {
  render: () => (
    <Tabs defaultValue="home" variant="pills" style={{ width: '500px' }}>
      <TabsList>
        <TabsTrigger value="home">Home</TabsTrigger>
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="home">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Home</h3>
          <p>Welcome to the home section.</p>
        </div>
      </TabsContent>
      <TabsContent value="profile">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Profile</h3>
          <p>View and edit your profile here.</p>
        </div>
      </TabsContent>
      <TabsContent value="settings">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Settings</h3>
          <p>Manage your preferences.</p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Underline Variant
export const Underline: Story = {
  render: () => (
    <Tabs defaultValue="overview" variant="underline" style={{ width: '500px' }}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Overview</h3>
          <p>View your dashboard overview.</p>
        </div>
      </TabsContent>
      <TabsContent value="analytics">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Analytics</h3>
          <p>View detailed analytics.</p>
        </div>
      </TabsContent>
      <TabsContent value="reports">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Reports</h3>
          <p>Generate and view reports.</p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// With Icons
export const WithIcons: Story = {
  render: () => (
    <Tabs defaultValue="home" variant="pills" style={{ width: '500px' }}>
      <TabsList>
        <TabsTrigger value="home" icon={Home}>Home</TabsTrigger>
        <TabsTrigger value="users" icon={Users}>Users</TabsTrigger>
        <TabsTrigger value="documents" icon={FileText}>Documents</TabsTrigger>
        <TabsTrigger value="settings" icon={Settings}>Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="home">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Home</h3>
          <p>Welcome to the home section.</p>
        </div>
      </TabsContent>
      <TabsContent value="users">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Users</h3>
          <p>Manage your users here.</p>
        </div>
      </TabsContent>
      <TabsContent value="documents">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Documents</h3>
          <p>View and manage documents.</p>
        </div>
      </TabsContent>
      <TabsContent value="settings">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Settings</h3>
          <p>Configure your preferences.</p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Small Size
export const Small: Story = {
  render: () => (
    <Tabs defaultValue="tab1" size="sm" style={{ width: '500px' }}>
      <TabsList>
        <TabsTrigger value="tab1">Small Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Small Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Small Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>Small tab content 1</p>
        </div>
      </TabsContent>
      <TabsContent value="tab2">
        <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>Small tab content 2</p>
        </div>
      </TabsContent>
      <TabsContent value="tab3">
        <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>Small tab content 3</p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Large Size
export const Large: Story = {
  render: () => (
    <Tabs defaultValue="tab1" size="lg" style={{ width: '600px' }}>
      <TabsList>
        <TabsTrigger value="tab1">Large Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Large Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Large Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <div style={{ padding: '24px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '16px' }}>Large tab content 1</p>
        </div>
      </TabsContent>
      <TabsContent value="tab2">
        <div style={{ padding: '24px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '16px' }}>Large tab content 2</p>
        </div>
      </TabsContent>
      <TabsContent value="tab3">
        <div style={{ padding: '24px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '16px' }}>Large tab content 3</p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// With Disabled Tab
export const WithDisabledTab: Story = {
  render: () => (
    <Tabs defaultValue="tab1" style={{ width: '500px' }}>
      <TabsList>
        <TabsTrigger value="tab1">Active Tab</TabsTrigger>
        <TabsTrigger value="tab2" disabled>Disabled Tab</TabsTrigger>
        <TabsTrigger value="tab3">Another Tab</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0 }}>You can access this tab.</p>
        </div>
      </TabsContent>
      <TabsContent value="tab2">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0 }}>This tab is disabled.</p>
        </div>
      </TabsContent>
      <TabsContent value="tab3">
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ margin: 0 }}>Another accessible tab.</p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Vertical Orientation
export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="account" orientation="vertical" style={{ display: 'flex', gap: '20px' }}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <div style={{ flex: 1 }}>
        <TabsContent value="account">
          <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0 }}>Account Settings</h3>
            <p>Manage your account settings and preferences.</p>
          </div>
        </TabsContent>
        <TabsContent value="password">
          <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0 }}>Password</h3>
            <p>Change your password and security settings.</p>
          </div>
        </TabsContent>
        <TabsContent value="notifications">
          <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0 }}>Notifications</h3>
            <p>Configure your notification preferences.</p>
          </div>
        </TabsContent>
        <TabsContent value="billing">
          <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0 }}>Billing</h3>
            <p>Manage billing and subscription.</p>
          </div>
        </TabsContent>
      </div>
    </Tabs>
  ),
};

// Controlled Tabs
export const Controlled: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState('tab1');

    return (
      <div style={{ width: '500px' }}>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Tab 1</h3>
              <p>Content for tab 1</p>
            </div>
          </TabsContent>
          <TabsContent value="tab2">
            <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Tab 2</h3>
              <p>Content for tab 2</p>
            </div>
          </TabsContent>
          <TabsContent value="tab3">
            <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
              <h3 style={{ marginTop: 0 }}>Tab 3</h3>
              <p>Content for tab 3</p>
            </div>
          </TabsContent>
        </Tabs>
        <div style={{ marginTop: '20px', padding: '12px', background: '#e3f2fd', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            Active Tab: <strong>{activeTab}</strong>
          </p>
          <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setActiveTab('tab1')}
              style={{ padding: '4px 12px', fontSize: '12px', borderRadius: '4px', border: 'none', background: '#1976d2', color: 'white', cursor: 'pointer' }}
            >
              Go to Tab 1
            </button>
            <button
              onClick={() => setActiveTab('tab2')}
              style={{ padding: '4px 12px', fontSize: '12px', borderRadius: '4px', border: 'none', background: '#1976d2', color: 'white', cursor: 'pointer' }}
            >
              Go to Tab 2
            </button>
            <button
              onClick={() => setActiveTab('tab3')}
              style={{ padding: '4px 12px', fontSize: '12px', borderRadius: '4px', border: 'none', background: '#1976d2', color: 'white', cursor: 'pointer' }}
            >
              Go to Tab 3
            </button>
          </div>
        </div>
      </div>
    );
  },
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <div>
        <h3>Default Variant</h3>
        <Tabs defaultValue="tab1" variant="default">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 1
            </div>
          </TabsContent>
          <TabsContent value="tab2">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 2
            </div>
          </TabsContent>
          <TabsContent value="tab3">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 3
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <h3>Pills Variant</h3>
        <Tabs defaultValue="tab1" variant="pills">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 1
            </div>
          </TabsContent>
          <TabsContent value="tab2">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 2
            </div>
          </TabsContent>
          <TabsContent value="tab3">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 3
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <h3>Underline Variant</h3>
        <Tabs defaultValue="tab1" variant="underline">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 1
            </div>
          </TabsContent>
          <TabsContent value="tab2">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 2
            </div>
          </TabsContent>
          <TabsContent value="tab3">
            <div style={{ padding: '16px', background: '#f5f5f5', borderRadius: '8px', marginTop: '10px' }}>
              Content 3
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  ),
};
