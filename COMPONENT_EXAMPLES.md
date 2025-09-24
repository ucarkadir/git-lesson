# React Component Examples

Comprehensive examples for all React components with TypeScript support.

## Button Component

### Basic Usage

```tsx
import React from 'react';
import { Button } from './src/components/Button';

function BasicExample() {
  return (
    <div className="space-x-2">
      <Button onClick={() => console.log('clicked')}>
        Basic Button
      </Button>
    </div>
  );
}
```

### All Variants

```tsx
import React from 'react';
import { Button } from './src/components/Button';

function VariantExamples() {
  return (
    <div className="space-x-2">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  );
}
```

### All Sizes

```tsx
import React from 'react';
import { Button } from './src/components/Button';

function SizeExamples() {
  return (
    <div className="space-x-2">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  );
}
```

### With Icons

```tsx
import React from 'react';
import { Button } from './src/components/Button';

// Example icons (you would import from your icon library)
const SaveIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

const DeleteIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

function IconExamples() {
  return (
    <div className="space-x-2">
      <Button leftIcon={<SaveIcon />}>
        Save Changes
      </Button>
      
      <Button 
        variant="danger" 
        rightIcon={<DeleteIcon />}
      >
        Delete Item
      </Button>
    </div>
  );
}
```

### Loading States

```tsx
import React, { useState } from 'react';
import { Button } from './src/components/Button';

function LoadingExample() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    console.log('Form submitted!');
  };

  return (
    <Button 
      variant="primary" 
      loading={isLoading}
      onClick={handleSubmit}
    >
      {isLoading ? 'Saving...' : 'Save Changes'}
    </Button>
  );
}
```

### Disabled States

```tsx
import React from 'react';
import { Button } from './src/components/Button';

function DisabledExample() {
  return (
    <div className="space-x-2">
      <Button disabled>
        Disabled Button
      </Button>
      
      <Button variant="danger" disabled>
        Disabled Danger
      </Button>
    </div>
  );
}
```

### Full Width Buttons

```tsx
import React from 'react';
import { Button } from './src/components/Button';

function FullWidthExample() {
  return (
    <div className="space-y-2">
      <Button fullWidth>
        Full Width Button
      </Button>
      
      <Button variant="secondary" fullWidth>
        Another Full Width
      </Button>
    </div>
  );
}
```

### Form Integration

```tsx
import React, { useState } from 'react';
import { Button } from './src/components/Button';

function FormExample() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form submitted:', formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full px-3 py-2 border rounded-md"
          rows={4}
          required
        />
      </div>
      
      <div className="flex space-x-2">
        <Button 
          type="submit" 
          variant="primary"
          loading={isSubmitting}
        >
          Submit
        </Button>
        
        <Button 
          type="button" 
          variant="secondary"
          onClick={() => setFormData({name: '', email: '', message: ''})}
        >
          Reset
        </Button>
      </div>
    </form>
  );
}
```

## Modal Component

### Basic Modal

```tsx
import React, { useState } from 'react';
import { Modal } from './src/components/Modal';

function BasicModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button 
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Open Modal
      </button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
      >
        <p>This is a basic modal with no title.</p>
      </Modal>
    </div>
  );
}
```

### Modal with Title

```tsx
import React, { useState } from 'react';
import { Modal } from './src/components/Modal';

function TitledModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button 
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Open Titled Modal
      </button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Confirm Action"
      >
        <p>Are you sure you want to proceed with this action?</p>
      </Modal>
    </div>
  );
}
```

### Different Sizes

```tsx
import React, { useState } from 'react';
import { Modal, Button } from './src/components/Modal';
import { Button } from './src/components/Button';

function SizeExamples() {
  const [openModal, setOpenModal] = useState<string | null>(null);

  return (
    <div className="space-x-2">
      <Button onClick={() => setOpenModal('small')}>
        Small Modal
      </Button>
      
      <Button onClick={() => setOpenModal('medium')}>
        Medium Modal
      </Button>
      
      <Button onClick={() => setOpenModal('large')}>
        Large Modal
      </Button>
      
      <Button onClick={() => setOpenModal('full')}>
        Full Screen Modal
      </Button>
      
      <Modal 
        isOpen={openModal === 'small'} 
        onClose={() => setOpenModal(null)}
        title="Small Modal"
        size="small"
      >
        <p>This is a small modal.</p>
      </Modal>
      
      <Modal 
        isOpen={openModal === 'medium'} 
        onClose={() => setOpenModal(null)}
        title="Medium Modal"
        size="medium"
      >
        <p>This is a medium modal with more content.</p>
        <p>It can contain multiple paragraphs and other elements.</p>
      </Modal>
      
      <Modal 
        isOpen={openModal === 'large'} 
        onClose={() => setOpenModal(null)}
        title="Large Modal"
        size="large"
      >
        <div className="space-y-4">
          <p>This is a large modal with plenty of space.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-100 rounded">
              <h3 className="font-semibold">Section 1</h3>
              <p>Content for section 1</p>
            </div>
            <div className="p-4 bg-gray-100 rounded">
              <h3 className="font-semibold">Section 2</h3>
              <p>Content for section 2</p>
            </div>
          </div>
        </div>
      </Modal>
      
      <Modal 
        isOpen={openModal === 'full'} 
        onClose={() => setOpenModal(null)}
        title="Full Screen Modal"
        size="full"
      >
        <div className="h-full flex flex-col">
          <div className="flex-1 p-4">
            <h2 className="text-xl font-bold mb-4">Full Screen Content</h2>
            <p>This modal takes up the full screen.</p>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {Array.from({length: 6}, (_, i) => (
                <div key={i} className="p-4 bg-gray-100 rounded">
                  <h3 className="font-semibold">Card {i + 1}</h3>
                  <p>Content for card {i + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
```

### Modal with Footer

```tsx
import React, { useState } from 'react';
import { Modal } from './src/components/Modal';
import { Button } from './src/components/Button';

function ModalWithFooterExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSaving(false);
    setIsOpen(false);
    console.log('Data saved!');
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Open Modal with Footer
      </Button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Save Changes"
        footer={
          <div className="flex justify-end space-x-2">
            <Button 
              variant="secondary" 
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="primary" 
              loading={isSaving}
              onClick={handleSave}
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        }
      >
        <p>Are you sure you want to save these changes?</p>
        <p className="text-sm text-gray-600 mt-2">
          This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
```

### Form Modal

```tsx
import React, { useState } from 'react';
import { Modal } from './src/components/Modal';
import { Button } from './src/components/Button';

function FormModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('User created:', formData);
      setIsOpen(false);
      setFormData({name: '', email: '', role: 'user'});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Create User
      </Button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Create New User"
        size="medium"
        footer={
          <div className="flex justify-end space-x-2">
            <Button 
              variant="secondary" 
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              form="user-form"
              variant="primary"
              loading={isSubmitting}
            >
              Create User
            </Button>
          </div>
        }
      >
        <form id="user-form" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-3 py-2 border rounded-md"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border rounded-md"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="moderator">Moderator</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
```

### Scrollable Modal

```tsx
import React, { useState } from 'react';
import { Modal } from './src/components/Modal';
import { Button } from './src/components/Button';

function ScrollableModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Open Scrollable Modal
      </Button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Long Content Modal"
        size="medium"
        scrollable={true}
      >
        <div className="space-y-4">
          {Array.from({length: 20}, (_, i) => (
            <div key={i} className="p-4 bg-gray-100 rounded">
              <h3 className="font-semibold">Section {i + 1}</h3>
              <p>
                This is content for section {i + 1}. The modal is scrollable 
                so you can see all the content even when it exceeds the viewport height.
              </p>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
```

### Custom Styled Modal

```tsx
import React, { useState } from 'react';
import { Modal } from './src/components/Modal';
import { Button } from './src/components/Button';

function CustomStyledModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Open Custom Styled Modal
      </Button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Custom Styled Modal"
        className="border-4 border-blue-500"
        overlayClassName="bg-blue-900 bg-opacity-50"
        contentClassName="bg-gradient-to-br from-blue-50 to-indigo-100"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Success!
          </h3>
          <p className="text-gray-600">
            Your action has been completed successfully.
          </p>
        </div>
      </Modal>
    </div>
  );
}
```

## TypeScript Integration

### Type Definitions

```tsx
import React from 'react';
import { Button, ButtonProps } from './src/components/Button';
import { Modal, ModalProps } from './src/components/Modal';

// Custom button with specific props
interface CustomButtonProps extends Omit<ButtonProps, 'variant'> {
  variant: 'primary' | 'secondary'; // Restrict to specific variants
}

const CustomButton: React.FC<CustomButtonProps> = (props) => {
  return <Button {...props} />;
};

// Custom modal with required title
interface CustomModalProps extends Omit<ModalProps, 'title'> {
  title: string; // Make title required
}

const CustomModal: React.FC<CustomModalProps> = (props) => {
  return <Modal {...props} />;
};

// Usage with type safety
function TypeSafeExample() {
  return (
    <div>
      <CustomButton variant="primary">
        Type Safe Button
      </CustomButton>
      
      <CustomModal 
        isOpen={true} 
        onClose={() => {}}
        title="Required Title"
      >
        Content
      </CustomModal>
    </div>
  );
}
```

### Higher-Order Components

```tsx
import React, { useState } from 'react';
import { Modal } from './src/components/Modal';
import { Button } from './src/components/Button';

// HOC for modals with loading state
function withLoading<T extends object>(
  Component: React.ComponentType<T>
) {
  return function WithLoadingComponent(props: T & { loading?: boolean }) {
    const { loading, ...rest } = props;
    
    return (
      <Component 
        {...rest as T}
        footer={
          loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            props.footer
          )
        }
      />
    );
  };
}

const LoadingModal = withLoading(Modal);

function HOCExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setIsOpen(false);
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Open Loading Modal
      </Button>
      
      <LoadingModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Processing"
        loading={loading}
        footer={
          <Button onClick={handleAction}>
            Process
          </Button>
        }
      >
        <p>This modal shows a loading state in the footer.</p>
      </LoadingModal>
    </div>
  );
}
```

## Accessibility Features

### Keyboard Navigation

```tsx
import React, { useState, useEffect } from 'react';
import { Modal } from './src/components/Modal';
import { Button } from './src/components/Button';

function AccessibilityExample() {
  const [isOpen, setIsOpen] = useState(false);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'm') {
        e.preventDefault();
        setIsOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div>
      <p className="mb-4">
        Press <kbd className="px-2 py-1 bg-gray-200 rounded">Ctrl + M</kbd> to open modal
      </p>
      
      <Button onClick={() => setIsOpen(true)}>
        Open Modal (or Ctrl+M)
      </Button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Accessible Modal"
        closeOnEscape={true}
      >
        <div className="space-y-4">
          <p>This modal is fully accessible:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Focus is trapped within the modal</li>
            <li>Escape key closes the modal</li>
            <li>Tab navigation works correctly</li>
            <li>Screen readers can access the content</li>
          </ul>
        </div>
      </Modal>
    </div>
  );
}
```

---

These examples demonstrate the full capabilities of the React components. Each component is designed with accessibility, TypeScript support, and flexibility in mind. For more advanced usage patterns, refer to the main [API documentation](./API_DOCUMENTATION.md).