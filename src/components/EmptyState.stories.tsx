import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import { Button } from './Button';
import { Inbox, Search, Package, AlertCircle, FolderOpen, UserPlus, FileX, ShoppingCart } from 'lucide-react';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'bordered', 'card', 'subtle'],
      description: 'Visual variant of the empty state',
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'Size variant',
    },
    iconColor: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'error', 'neutral'],
      description: 'Color of the icon background',
    },
    title: {
      control: 'text',
      description: 'Main heading text',
    },
    description: {
      control: 'text',
      description: 'Supporting description text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: <Inbox />,
    title: 'No messages yet',
    description: 'When you receive messages, they will appear here.',
    variant: 'default',
    size: 'default',
    iconColor: 'neutral',
  },
};

export const WithAction: Story = {
  args: {
    icon: <Package />,
    title: 'No products found',
    description: 'Start by adding your first product to the inventory.',
    action: <Button variant="primary">Add Product</Button>,
    variant: 'default',
    size: 'default',
    iconColor: 'primary',
  },
};

export const WithMultipleActions: Story = {
  args: {
    icon: <UserPlus />,
    title: 'No team members',
    description: 'Invite team members to collaborate on this project.',
    action: <Button variant="primary">Invite Members</Button>,
    secondaryAction: <Button variant="outline">Import from CSV</Button>,
    variant: 'default',
    size: 'default',
    iconColor: 'primary',
  },
};

export const Bordered: Story = {
  args: {
    icon: <Search />,
    title: 'No results found',
    description: 'Try adjusting your search or filter to find what you\'re looking for.',
    action: <Button variant="secondary">Clear Filters</Button>,
    variant: 'bordered',
    size: 'default',
    iconColor: 'neutral',
  },
};

export const Card: Story = {
  args: {
    icon: <FolderOpen />,
    title: 'This folder is empty',
    description: 'Upload files or create subfolders to organize your content.',
    action: <Button variant="primary">Upload Files</Button>,
    variant: 'card',
    size: 'default',
    iconColor: 'primary',
  },
};

export const Subtle: Story = {
  args: {
    icon: <Inbox />,
    title: 'All caught up!',
    description: 'You don\'t have any notifications at the moment.',
    variant: 'subtle',
    size: 'default',
    iconColor: 'success',
  },
};

export const SmallSize: Story = {
  args: {
    icon: <FileX />,
    title: 'No files',
    description: 'Upload your first file to get started.',
    action: <Button variant="primary" size="sm">Upload</Button>,
    variant: 'default',
    size: 'sm',
    iconColor: 'neutral',
  },
};

export const LargeSize: Story = {
  args: {
    icon: <ShoppingCart />,
    title: 'Your cart is empty',
    description: 'Looks like you haven\'t added anything to your cart yet. Start shopping to fill it up!',
    action: <Button variant="primary" size="lg">Start Shopping</Button>,
    variant: 'default',
    size: 'lg',
    iconColor: 'primary',
  },
};

export const ErrorState: Story = {
  args: {
    icon: <AlertCircle />,
    title: 'Something went wrong',
    description: 'We couldn\'t load your data. Please try again or contact support if the problem persists.',
    action: <Button variant="primary">Retry</Button>,
    secondaryAction: <Button variant="outline">Contact Support</Button>,
    variant: 'bordered',
    size: 'default',
    iconColor: 'error',
  },
};

export const SuccessState: Story = {
  args: {
    icon: <Package />,
    title: 'Order completed',
    description: 'Your order has been successfully placed and is being processed.',
    action: <Button variant="primary">Track Order</Button>,
    variant: 'subtle',
    size: 'default',
    iconColor: 'success',
  },
};

export const WarningState: Story = {
  args: {
    icon: <AlertCircle />,
    title: 'Subscription expiring soon',
    description: 'Your subscription will expire in 3 days. Renew now to continue enjoying premium features.',
    action: <Button variant="primary">Renew Now</Button>,
    secondaryAction: <Button variant="ghost">Remind Me Later</Button>,
    variant: 'card',
    size: 'default',
    iconColor: 'warning',
  },
};

export const WithCustomIllustration: Story = {
  args: {
    illustration: (
      <svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="100" cy="100" r="80" fill="#FEE2E2" />
        <circle cx="100" cy="100" r="60" fill="#EF4444" />
        <path
          d="M100 70V100L120 120"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'No tasks scheduled',
    description: 'Create your first task to start managing your time effectively.',
    action: <Button variant="primary">Create Task</Button>,
    variant: 'default',
    size: 'default',
  },
};

export const MinimalNoDescription: Story = {
  args: {
    icon: <Inbox />,
    title: 'No items',
    variant: 'default',
    size: 'default',
    iconColor: 'neutral',
  },
};

export const InboxExample: Story = {
  args: {
    icon: <Inbox />,
    title: 'Inbox Zero!',
    description: 'Congratulations! You\'ve read all your messages.',
    variant: 'subtle',
    size: 'default',
    iconColor: 'success',
  },
};

export const SearchExample: Story = {
  args: {
    icon: <Search />,
    title: 'No search results',
    description: 'We couldn\'t find anything matching your search. Try different keywords or check your spelling.',
    action: <Button variant="secondary">Clear Search</Button>,
    variant: 'bordered',
    size: 'default',
    iconColor: 'neutral',
  },
};
