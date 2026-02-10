"use client";

import React, { useRef, useState, useCallback } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import '../styles/base.css';

const fileUploadVariants = cva(
  'fever-component fever-file-upload',
  {
    variants: {
      variant: {
        default: 'fever-file-upload-default',
        compact: 'fever-file-upload-compact',
        minimal: 'fever-file-upload-minimal',
      },
      size: {
        sm: 'fever-file-upload-sm',
        default: 'fever-file-upload-default-size',
        lg: 'fever-file-upload-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface FileItem {
  id: string;
  file: File;
  status: 'pending' | 'uploading' | 'completed' | 'failed';
  progress?: number;
  error?: string;
  url?: string;
}

export interface FileUploadProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof fileUploadVariants> {
  // Core functionality
  multiple?: boolean;
  accept?: string[];
  maxSize?: number; // in bytes
  maxFiles?: number;

  // Behavior
  disabled?: boolean;
  showProgress?: boolean;
  showFileList?: boolean;

  // Callbacks
  onFileSelect?: (files: File[]) => void;
  onFileRemove?: (fileId: string) => void;
  onUploadComplete?: (fileId: string, result: any) => void;
  onUploadError?: (fileId: string, error: Error) => void;
  onUploadProgress?: (fileId: string, progress: number) => void;

  // Content customization
  title?: string;
  description?: string;
  browseText?: string;
}

// Helper function to format file size
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Helper function to generate unique ID
let fileIdCounter = 0;
const generateId = (): string => `file-${++fileIdCounter}`;

// Helper function to get file type icon
const getFileIcon = (file: File): string => {
  const type = file.type.toLowerCase();
  if (type.includes('image/')) return '🖼️';
  if (type.includes('pdf')) return '📄';
  if (type.includes('document') || type.includes('word')) return '📝';
  if (type.includes('spreadsheet') || type.includes('excel')) return '📊';
  if (type.includes('video/')) return '🎥';
  if (type.includes('audio/')) return '🎵';
  if (type.includes('zip') || type.includes('compressed')) return '📦';
  return '📎';
};

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    multiple = false,
    accept = [],
    maxSize = 10 * 1024 * 1024, // 10MB default
    maxFiles = multiple ? 10 : 1,
    disabled = false,
    showProgress = true,
    showFileList = true,
    onFileSelect,
    onFileRemove,
    onUploadComplete,
    onUploadError,
    onUploadProgress,
    title = 'Upload files',
    description = 'Drag and drop files here, or click to browse',
    browseText = 'Browse files',
    ...props
  }, ref) => {
    const [files, setFiles] = useState<FileItem[]>([]);
    const [isDragActive, setIsDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Validate file
    const validateFile = useCallback((file: File): string | null => {
      if (maxSize && file.size > maxSize) {
        return `File size exceeds ${formatFileSize(maxSize)}`;
      }

      if (accept.length > 0) {
        const fileType = file.type.toLowerCase();
        const fileName = file.name.toLowerCase();
        const isValidType = accept.some(acceptType => {
          if (acceptType.startsWith('.')) {
            return fileName.endsWith(acceptType.toLowerCase());
          }
          return fileType.includes(acceptType.toLowerCase().replace('*', ''));
        });

        if (!isValidType) {
          return `File type not supported. Accepted: ${accept.join(', ')}`;
        }
      }

      return null;
    }, [maxSize, accept]);

    // Process files
    const processFiles = useCallback((fileList: FileList | File[]) => {
      const filesArray = Array.from(fileList);
      const validFiles: File[] = [];
      const errors: string[] = [];

      filesArray.forEach(file => {
        const error = validateFile(file);
        if (error) {
          errors.push(`${file.name}: ${error}`);
        } else {
          validFiles.push(file);
        }
      });

      if (maxFiles && files.length + validFiles.length > maxFiles) {
        errors.push(`Maximum ${maxFiles} files allowed`);
        return;
      }

      if (validFiles.length > 0) {
        const newFileItems: FileItem[] = validFiles.map(file => ({
          id: generateId(),
          file,
          status: 'pending',
        }));

        setFiles(prev => [...prev, ...newFileItems]);
        onFileSelect?.(validFiles);
      }

      if (errors.length > 0) {
        console.warn('File upload errors:', errors);
      }
    }, [files.length, maxFiles, validateFile, onFileSelect]);

    // Drag handlers
    const handleDragEnter = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) {
        setIsDragActive(true);
      }
    }, [disabled]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) {
        setIsDragActive(false);
      }
    }, [disabled]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);

      if (disabled) return;

      const droppedFiles = e.dataTransfer.files;
      if (droppedFiles.length > 0) {
        processFiles(droppedFiles);
      }
    }, [disabled, processFiles]);

    // File input handler
    const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = e.target.files;
      if (selectedFiles && selectedFiles.length > 0) {
        processFiles(selectedFiles);
      }
      // Reset input value to allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, [processFiles]);

    // Browse files handler
    const handleBrowseClick = useCallback(() => {
      if (!disabled && fileInputRef.current) {
        fileInputRef.current.click();
      }
    }, [disabled]);

    // Remove file handler
    const handleRemoveFile = useCallback((fileId: string) => {
      setFiles(prev => prev.filter(f => f.id !== fileId));
      onFileRemove?.(fileId);
    }, [onFileRemove]);

    // Get accepted file types for input
    const acceptString = accept.length > 0 ? accept.join(',') : undefined;

    return (
      <div
        ref={ref}
        className={cn(fileUploadVariants({ variant, size }), className)}
        {...props}
      >
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={acceptString}
          onChange={handleFileInputChange}
          className="fever-file-upload-input"
          disabled={disabled}
        />

        {/* Drop zone */}
        <div
          className={cn(
            'fever-file-upload-dropzone',
            isDragActive && 'fever-file-upload-dropzone-active',
            disabled && 'fever-file-upload-dropzone-disabled'
          )}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={handleBrowseClick}
        >
          <div className="fever-file-upload-icon">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7 10L12 15L17 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 15V3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="fever-file-upload-content">
            <h3 className="fever-file-upload-title">{title}</h3>
            <p className="fever-file-upload-description">{description}</p>

            {accept.length > 0 && (
              <p className="fever-file-upload-types">
                Supported: {accept.join(', ')}
              </p>
            )}

            {maxSize && (
              <p className="fever-file-upload-size">
                Max size: {formatFileSize(maxSize)}
              </p>
            )}
          </div>

          <button
            type="button"
            className="fever-file-upload-browse-button"
            onClick={handleBrowseClick}
            disabled={disabled}
          >
            {browseText}
          </button>
        </div>

        {/* File list */}
        {showFileList && files.length > 0 && (
          <div className="fever-file-upload-file-list">
            {files.map((fileItem) => (
              <div key={fileItem.id} className="fever-file-upload-file-item">
                <div className="fever-file-upload-file-info">
                  <span className="fever-file-upload-file-icon">
                    {getFileIcon(fileItem.file)}
                  </span>
                  <div className="fever-file-upload-file-details">
                    <div className="fever-file-upload-file-name">
                      {fileItem.file.name}
                    </div>
                    <div className="fever-file-upload-file-size">
                      {formatFileSize(fileItem.file.size)}
                    </div>
                  </div>
                </div>

                <div className="fever-file-upload-file-actions">
                  {fileItem.status === 'uploading' && showProgress && (
                    <div className="fever-file-upload-progress">
                      <div className="fever-file-upload-progress-bar">
                        <div
                          className="fever-file-upload-progress-fill"
                          style={{ width: `${fileItem.progress || 0}%` }}
                        />
                      </div>
                      <span className="fever-file-upload-progress-text">
                        {fileItem.progress || 0}%
                      </span>
                    </div>
                  )}

                  {fileItem.status === 'completed' && (
                    <span className="fever-file-upload-status fever-color-success">
                      ✓
                    </span>
                  )}

                  {fileItem.status === 'failed' && (
                    <span className="fever-file-upload-status fever-color-error">
                      ✗
                    </span>
                  )}

                  <button
                    type="button"
                    className="fever-file-upload-remove-button"
                    onClick={() => handleRemoveFile(fileItem.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);

FileUpload.displayName = 'FileUpload';

export { FileUpload, fileUploadVariants };