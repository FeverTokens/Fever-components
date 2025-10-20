# File Upload

## Overview
Professional drag-and-drop file upload component with comprehensive validation, progress tracking, and multiple visual variants. Designed for modern web applications requiring robust file handling with excellent user experience.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `multiple` | `boolean` | `false` | Allow multiple file selection |
| `accept` | `string[]` | `[]` | Accepted file types (MIME types or extensions) |
| `maxSize` | `number` | `10MB` | Maximum file size in bytes |
| `maxFiles` | `number` | `multiple ? 10 : 1` | Maximum number of files allowed |
| `disabled` | `boolean` | `false` | Disable file upload functionality |
| `showProgress` | `boolean` | `true` | Show upload progress indicators |
| `showFileList` | `boolean` | `true` | Display selected files list |
| `variant` | `"default" \| "compact" \| "minimal"` | `"default"` | Visual style variant |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Component size |
| `title` | `string` | `"Upload files"` | Main title text |
| `description` | `string` | `"Drag and drop files here..."` | Description text |
| `browseText` | `string` | `"Browse files"` | Browse button text |
| `onFileSelect` | `(files: File[]) => void` | - | Called when files are selected |
| `onFileRemove` | `(fileId: string) => void` | - | Called when a file is removed |
| `onUploadComplete` | `(fileId: string, result: any) => void` | - | Called when upload completes |
| `onUploadError` | `(fileId: string, error: Error) => void` | - | Called when upload fails |
| `onUploadProgress` | `(fileId: string, progress: number) => void` | - | Called during upload progress |
| `className` | `string` | - | Additional CSS classes |

## FileItem Interface

```typescript
export interface FileItem {
  id: string;
  file: File;
  status: 'pending' | 'uploading' | 'completed' | 'failed';
  progress?: number;
  error?: string;
  url?: string;
}
```

## Basic Usage

### Simple File Upload
```tsx
<FileUpload
  title="Upload Documents"
  description="Drag and drop your documents here"
  accept={['.pdf', '.doc', '.docx']}
  maxSize={10 * 1024 * 1024} // 10MB
  onFileSelect={(files) => handleFileUpload(files)}
  onFileRemove={(fileId) => handleFileRemove(fileId)}
/>
```

### Multiple File Upload
```tsx
<FileUpload
  multiple
  title="Upload Images"
  description="Select multiple images at once"
  accept={['image/*']}
  maxFiles={5}
  maxSize={5 * 1024 * 1024} // 5MB
  onFileSelect={(files) => handleImageUpload(files)}
/>
```

## Advanced Usage

### Size Variants
```tsx
{/* Compact for tight spaces */}
<FileUpload
  size="sm"
  variant="compact"
  title="Quick Upload"
  description="Drag files here"
/>

{/* Large for featured upload areas */}
<FileUpload
  size="lg"
  title="Upload Large Files"
  description="For presentations, videos, and archives"
  maxSize={100 * 1024 * 1024} // 100MB
/>
```

### Visual Variants
```tsx
{/* Default elevated style */}
<FileUpload variant="default" title="Standard Upload" />

{/* Compact for dense layouts */}
<FileUpload variant="compact" title="Compact Upload" />

{/* Minimal for simple interfaces */}
<FileUpload
  variant="minimal"
  title="Simple Upload"
  showFileList={false}
/>
```

### File Type Restrictions
```tsx
{/* Images only */}
<FileUpload
  accept={['image/*']}
  title="Upload Images"
  description="JPG, PNG, GIF supported"
/>

{/* Documents */}
<FileUpload
  accept={['.pdf', '.doc', '.docx', '.txt']}
  title="Upload Documents"
/>

{/* Specific MIME types */}
<FileUpload
  accept={['application/pdf', 'text/plain']}
  title="PDF and Text Files"
/>

{/* Mixed extensions and MIME types */}
<FileUpload
  accept={['.zip', '.rar', 'video/*', 'audio/*']}
  title="Media and Archives"
/>
```

### Progress Tracking
```tsx
const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});

<FileUpload
  title="Upload with Progress"
  showProgress={true}
  onFileSelect={(files) => {
    files.forEach(file => startUpload(file));
  }}
  onUploadProgress={(fileId, progress) => {
    setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
  }}
  onUploadComplete={(fileId, result) => {
    console.log('Upload completed:', fileId, result);
  }}
  onUploadError={(fileId, error) => {
    console.error('Upload failed:', fileId, error);
  }}
/>
```

### Custom Validation
```tsx
const handleFileSelect = (files: File[]) => {
  files.forEach(file => {
    // Custom validation logic
    if (file.name.includes('temp')) {
      console.warn('Temporary files not allowed');
      return;
    }

    // Process valid files
    processFile(file);
  });
};

<FileUpload
  title="Validated Upload"
  onFileSelect={handleFileSelect}
/>
```

## Design System Integration

### Color System
- **Drop Zone**: Uses fever background and border tokens
- **Active State**: Fever accent color for hover and drag states
- **Success**: Professional green for completed uploads
- **Error**: Fever red for failed uploads
- **Icons**: Contextual file type icons with proper contrast

### Typography
- **Title**: `.fever-text-base` (16px) - Primary color for main labels
- **Description**: `.fever-text-sm` (14px) - Secondary color for descriptions
- **File Names**: `.fever-text-sm` (14px) - Primary color for file information
- **File Sizes**: `.fever-text-xs` (12px) - Secondary color for metadata

### Spacing & Layout
- **Small**: `padding: 0.75rem` - Compact spaces and dense forms
- **Default**: `padding: 1rem` - Standard upload areas
- **Large**: `padding: 1.5rem` - Featured upload sections
- **Border Radius**: `--fever-radius-lg` for consistent rounding

## Accessibility

- [x] **Semantic HTML**: Proper input element with accessible labels
- [x] **Keyboard Navigation**: Full keyboard support for file selection
- [x] **Screen Readers**: Clear labeling and state announcements
- [x] **Color Contrast**: All text meets WCAG AA standards
- [x] **Focus Management**: Visible focus indicators on interactive elements
- [x] **Error Handling**: Clear error messages and validation feedback

### Screen Reader Support
- File upload area properly labeled with title and description
- File list items announced with status and metadata
- Progress updates announced during uploads
- Error states clearly communicated

## Real-World Examples

### Document Management System
```tsx
const DocumentUpload = () => {
  const [documents, setDocuments] = useState<FileItem[]>([]);

  const handleUpload = async (files: File[]) => {
    for (const file of files) {
      const formData = new FormData();
      formData.append('document', file);

      try {
        const response = await fetch('/api/documents', {
          method: 'POST',
          body: formData,
        });

        if (response.ok) {
          console.log('Document uploaded successfully');
        }
      } catch (error) {
        console.error('Upload failed:', error);
      }
    }
  };

  return (
    <FileUpload
      title="Upload Documents"
      description="PDF, Word, and text files supported"
      accept={['.pdf', '.doc', '.docx', '.txt']}
      maxSize={50 * 1024 * 1024} // 50MB
      multiple
      maxFiles={10}
      onFileSelect={handleUpload}
      onFileRemove={(fileId) => {
        setDocuments(prev => prev.filter(doc => doc.id !== fileId));
      }}
    />
  );
};
```

### Image Gallery Upload
```tsx
const ImageUpload = () => {
  const [images, setImages] = useState<string[]>([]);

  const processImages = (files: File[]) => {
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setImages(prev => [...prev, e.target?.result as string]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  return (
    <div className="space-y-4">
      <FileUpload
        size="lg"
        multiple
        title="Upload Images"
        description="Drag and drop images or click to browse"
        accept={['image/*']}
        maxFiles={20}
        maxSize={10 * 1024 * 1024} // 10MB per image
        onFileSelect={processImages}
      />

      {/* Image preview grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Upload ${index + 1}`}
            className="w-full h-32 object-cover rounded-lg"
          />
        ))}
      </div>
    </div>
  );
};
```

### Form Integration
```tsx
const ProfileForm = () => {
  const [profileImage, setProfileImage] = useState<File | null>(null);

  return (
    <form className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">
          Profile Picture
        </label>
        <FileUpload
          variant="compact"
          size="sm"
          title="Upload Photo"
          description="JPG or PNG, max 2MB"
          accept={['image/jpeg', 'image/png']}
          maxSize={2 * 1024 * 1024}
          showFileList={false}
          onFileSelect={(files) => setProfileImage(files[0])}
        />
      </div>

      {/* Rest of form fields */}
      <button type="submit" className="btn btn-primary">
        Save Profile
      </button>
    </form>
  );
};
```

## File Validation

### Built-in Validation
- **File Size**: Automatic validation against `maxSize` prop
- **File Type**: MIME type and extension validation via `accept` prop
- **File Count**: Maximum files validation via `maxFiles` prop
- **Error Reporting**: Clear error messages for validation failures

### Custom Validation Examples
```tsx
const validateFile = (file: File): string | null => {
  // Custom filename validation
  if (file.name.length > 100) {
    return 'Filename too long (max 100 characters)';
  }

  // Virus scanning placeholder
  if (file.name.toLowerCase().includes('virus')) {
    return 'File appears to be malicious';
  }

  // Business logic validation
  if (file.type === 'application/pdf' && file.size > 50 * 1024 * 1024) {
    return 'PDF files cannot exceed 50MB';
  }

  return null; // File is valid
};
```

## Related Components

- **[Progress]** - For detailed upload progress visualization
- **[Badge]** - For file type and status indicators
- **[Alert]** - For upload error and success notifications
- **[Button]** - For browse and action buttons
- **[Card]** - For grouping upload areas and file lists

## Implementation Notes

### Source
Built following modern file upload patterns with comprehensive drag-and-drop support, inspired by industry-leading file management interfaces.

### Key Features
- **Native Drag & Drop**: Full HTML5 drag and drop API integration
- **File Validation**: Size, type, and count validation with clear error messages
- **Progress Tracking**: Real-time upload progress with visual indicators
- **Status Management**: Pending, uploading, completed, and failed states
- **Type Icons**: Automatic file type icon detection and display
- **Self-Sufficient**: Uses only fever design tokens and CSS variables

### Technical Considerations
- Uses React hooks (useState, useCallback, useRef) for optimal performance
- File validation runs client-side before upload attempts
- Drag state management prevents unwanted browser navigation
- Unique file IDs generated for proper tracking and removal
- Progress callbacks support real upload progress integration
- **Defensive CSS**: All styles use fever CSS variables for consistency

### Performance Notes
- Efficient file reading with FileReader API when needed
- Minimal re-renders through careful state management
- Icon rendering uses emoji for zero bundle impact
- Memory-efficient file handling for large uploads
- Automatic cleanup of file references on component unmount

## Design Tokens Used

```css
/* Layout & Structure */
--fever-radius-lg: 0.5rem;
--fever-spacing-2: 0.5rem;
--fever-spacing-3: 0.75rem;
--fever-spacing-4: 1rem;
--fever-spacing-6: 1.5rem;
--fever-spacing-8: 2rem;

/* Colors */
--fever-background: #ffffff;
--fever-background-subtle: #f8fafc;
--fever-border: #e2e8f0;
--fever-border-dashed: #cbd5e1;

/* Text Colors */
--fever-text-primary: #0f172a;
--fever-text-secondary: #64748b;
--fever-text-tertiary: #94a3b8;
--fever-success-text: #166534;
--fever-error-text: #ef4444;

/* Interactive States */
--fever-accent-default: #ef4444;
--fever-accent-hover: #dc2626;
--fever-background-hover: #f1f5f9;

/* Typography */
--fever-text-xs: 0.75rem;
--fever-text-sm: 0.875rem;
--fever-text-base: 1rem;

/* Shadows */
--fever-shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--fever-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
```

## Testing Checklist

- [x] Component renders correctly
- [x] All variants work as expected (default, compact, minimal)
- [x] All sizes work as expected (sm, default, lg)
- [x] Drag and drop functionality works properly
- [x] File validation works (size, type, count)
- [x] Progress tracking displays correctly
- [x] File removal functionality works
- [x] Props are properly typed with TypeScript
- [x] Accessibility requirements met (keyboard navigation, screen readers)
- [x] Error handling works correctly
- [x] Design tokens properly applied (fever CSS variables)
- [x] File type icons display correctly
- [x] Browse button functionality works
- [x] Multiple file selection works when enabled
- [x] File list displays with proper information
- [x] Hover and focus states work correctly
- [x] Component integrates properly with forms
- [x] Callback functions fire at appropriate times
- [x] Memory cleanup occurs on unmount

---

**Created:** January 15, 2025
**Last Updated:** January 15, 2025
**Source:** Advanced Elements Section - File Upload & Management
**Status:** ✅ Complete