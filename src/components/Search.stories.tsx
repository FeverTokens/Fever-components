import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Search } from './Search';
import { Filter } from './Icons';

const meta = {
  title: 'Components/Search',
  component: Search,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'filled', 'outlined'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
    state: {
      control: 'select',
      options: ['default', 'error', 'success'],
    },
    iconPosition: {
      control: 'select',
      options: ['left', 'right'],
    },
  },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default Search
export const Default: Story = {
  args: {
    placeholder: 'Search...',
  },
};

// Filled Variant
export const Filled: Story = {
  args: {
    placeholder: 'Search...',
    variant: 'filled',
  },
};

// Outlined Variant
export const Outlined: Story = {
  args: {
    placeholder: 'Search...',
    variant: 'outlined',
  },
};

// Small Size
export const Small: Story = {
  args: {
    placeholder: 'Search...',
    size: 'sm',
  },
};

// Large Size
export const Large: Story = {
  args: {
    placeholder: 'Search...',
    size: 'lg',
  },
};

// Icon on Right
export const IconOnRight: Story = {
  args: {
    placeholder: 'Search...',
    iconPosition: 'right',
  },
};

// Loading State
export const Loading: Story = {
  args: {
    placeholder: 'Searching...',
    loading: true,
  },
};

// Error State
export const ErrorState: Story = {
  args: {
    placeholder: 'Search...',
    state: 'error',
  },
};

// Success State
export const SuccessState: Story = {
  args: {
    placeholder: 'Search...',
    state: 'success',
  },
};

// With Custom Icon
export const WithCustomIcon: Story = {
  args: {
    placeholder: 'Filter results...',
    icon: <Filter className="w-5 h-5" />,
  },
};

// Without Clear Button
export const WithoutClearButton: Story = {
  args: {
    placeholder: 'Search...',
    showClearButton: false,
  },
};

// Interactive Example
export const Interactive: Story = {
  render: () => {
    const [searchValue, setSearchValue] = React.useState('');
    const [results, setResults] = React.useState<string[]>([]);
    const [loading, setLoading] = React.useState(false);

    const items = [
      'Apple', 'Banana', 'Cherry', 'Date', 'Elderberry',
      'Fig', 'Grape', 'Honeydew', 'Kiwi', 'Lemon',
    ];

    const handleSearch = (value: string) => {
      setLoading(true);
      setTimeout(() => {
        const filtered = items.filter(item =>
          item.toLowerCase().includes(value.toLowerCase())
        );
        setResults(filtered);
        setLoading(false);
      }, 500);
    };

    return (
      <div style={{ width: '400px' }}>
        <Search
          placeholder="Search fruits..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onSearch={handleSearch}
          loading={loading}
        />
        {searchValue && (
          <div style={{
            marginTop: '10px',
            padding: '12px',
            background: '#f5f5f5',
            borderRadius: '8px',
            maxHeight: '200px',
            overflowY: 'auto',
          }}>
            {loading ? (
              <p style={{ margin: 0 }}>Searching...</p>
            ) : results.length > 0 ? (
              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                {results.map((result, idx) => (
                  <li key={idx}>{result}</li>
                ))}
              </ul>
            ) : (
              <p style={{ margin: 0 }}>No results found</p>
            )}
          </div>
        )}
      </div>
    );
  },
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '400px' }}>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Default</p>
        <Search placeholder="Search..." variant="default" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Filled</p>
        <Search placeholder="Search..." variant="filled" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Outlined</p>
        <Search placeholder="Search..." variant="outlined" />
      </div>
    </div>
  ),
};

// All Sizes Showcase
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '400px' }}>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Small</p>
        <Search placeholder="Search..." size="sm" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Default</p>
        <Search placeholder="Search..." size="default" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Large</p>
        <Search placeholder="Search..." size="lg" />
      </div>
    </div>
  ),
};

// All States Showcase
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '400px' }}>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Default</p>
        <Search placeholder="Search..." state="default" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Loading</p>
        <Search placeholder="Searching..." loading />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Error</p>
        <Search placeholder="Search..." state="error" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Success</p>
        <Search placeholder="Search..." state="success" />
      </div>
    </div>
  ),
};

// Search Bar with Filters
export const WithFilters: Story = {
  render: () => {
    const [searchValue, setSearchValue] = React.useState('');
    const [showFilters, setShowFilters] = React.useState(false);

    return (
      <div style={{ width: '500px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Search
            placeholder="Search products..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            containerClassName="flex-1"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              padding: '0 16px',
              background: showFilters ? '#ef4444' : '#f5f5f5',
              color: showFilters ? 'white' : '#666',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
        {showFilters && (
          <div style={{
            marginTop: '10px',
            padding: '16px',
            background: '#f5f5f5',
            borderRadius: '8px',
          }}>
            <p style={{ margin: '0 0 10px 0', fontWeight: '500' }}>Filters</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <input type="checkbox" /> Category A
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <input type="checkbox" /> Category B
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <input type="checkbox" /> Category C
              </label>
            </div>
          </div>
        )}
      </div>
    );
  },
};
