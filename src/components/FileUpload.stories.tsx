import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from './FileUpload';

const meta = {
  title: 'Components/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'compact', 'minimal'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
    multiple: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default File Upload
export const Default: Story = {
  args: {
    title: 'Upload files',
    description: 'Drag and drop files here, or click to browse',
    multiple: false,
  },
};

// Multiple Files
export const Multiple: Story = {
  args: {
    title: 'Upload multiple files',
    description: 'Drag and drop files here, or click to browse',
    multiple: true,
    maxFiles: 5,
  },
};

// With File Type Restrictions
export const WithFileTypeRestrictions: Story = {
  args: {
    title: 'Upload images',
    description: 'Drag and drop images here, or click to browse',
    accept: ['image/*'],
    multiple: true,
  },
};

// PDF Only
export const PDFOnly: Story = {
  args: {
    title: 'Upload PDF documents',
    description: 'Drag and drop PDF files here, or click to browse',
    accept: ['.pdf', 'application/pdf'],
    multiple: false,
  },
};

// With Size Limit
export const WithSizeLimit: Story = {
  args: {
    title: 'Upload files',
    description: 'Drag and drop files here, or click to browse',
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: true,
  },
};

// Compact Variant
export const Compact: Story = {
  args: {
    variant: 'compact',
    title: 'Upload files',
    description: 'Drop files or click to browse',
    multiple: true,
  },
};

// Minimal Variant
export const Minimal: Story = {
  args: {
    variant: 'minimal',
    title: 'Upload',
    description: 'Click to browse',
    multiple: false,
  },
};

// Small Size
export const Small: Story = {
  args: {
    size: 'sm',
    title: 'Upload files',
    description: 'Drop files or click',
    multiple: false,
  },
};

// Large Size
export const Large: Story = {
  args: {
    size: 'lg',
    title: 'Upload files',
    description: 'Drag and drop files here, or click to browse',
    multiple: true,
  },
};

// Disabled State
export const Disabled: Story = {
  args: {
    title: 'Upload disabled',
    description: 'Upload is currently unavailable',
    disabled: true,
  },
};

// Without File List
export const WithoutFileList: Story = {
  args: {
    title: 'Upload files',
    description: 'Drag and drop files here, or click to browse',
    multiple: true,
    showFileList: false,
  },
};

// Without Progress
export const WithoutProgress: Story = {
  args: {
    title: 'Upload files',
    description: 'Drag and drop files here, or click to browse',
    multiple: true,
    showProgress: false,
  },
};

// Interactive Example
export const Interactive: Story = {
  render: () => {
    const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);

    return (
      <div>
        <FileUpload
          title="Upload your files"
          description="Drag and drop files here, or click to browse"
          multiple={true}
          maxFiles={5}
          accept={['image/*', '.pdf', '.doc', '.docx']}
          maxSize={10 * 1024 * 1024} // 10MB
          onFileSelect={(files) => {
            console.log('Files selected:', files);
            setSelectedFiles(files);
          }}
          onFileRemove={(fileId) => {
            console.log('File removed:', fileId);
          }}
        />
        {selectedFiles.length > 0 && (
          <div style={{ marginTop: '20px', padding: '10px', background: '#f5f5f5', borderRadius: '8px' }}>
            <p style={{ margin: 0, fontSize: '14px', fontWeight: 'bold' }}>
              Selected files: {selectedFiles.length}
            </p>
          </div>
        )}
      </div>
    );
  },
};
