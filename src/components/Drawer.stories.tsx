import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from './Drawer';
import { Button } from './Button';

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

// Right Drawer (Default)
export const Right: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Right Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} direction="right">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Right Drawer</DrawerTitle>
              <DrawerDescription>
                This drawer slides in from the right side.
              </DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Drawer content goes here.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// Left Drawer
export const Left: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Left Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} direction="left">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Left Drawer</DrawerTitle>
              <DrawerDescription>
                This drawer slides in from the left side.
              </DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Drawer content goes here.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// Top Drawer
export const Top: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Top Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} direction="top">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Top Drawer</DrawerTitle>
              <DrawerDescription>
                This drawer slides in from the top.
              </DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Drawer content goes here.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// Bottom Drawer
export const Bottom: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Bottom Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} direction="bottom">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Bottom Drawer</DrawerTitle>
              <DrawerDescription>
                This drawer slides in from the bottom.
              </DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Drawer content goes here.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// Small Size
export const Small: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Small Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} size="sm">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Small Drawer</DrawerTitle>
              <DrawerDescription>This is a small drawer.</DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Compact drawer content.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// Large Size
export const Large: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Large Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} size="lg">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Large Drawer</DrawerTitle>
              <DrawerDescription>This is a large drawer.</DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>More space for content.</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// Extra Large Size
export const ExtraLarge: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Extra Large Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} size="xl">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Extra Large Drawer</DrawerTitle>
              <DrawerDescription>This is an extra large drawer.</DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Maximum space for complex content.</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// Full Size
export const FullSize: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Full Size Drawer
        </Button>
        <Drawer open={open} onOpenChange={setOpen} size="full">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Full Size Drawer</DrawerTitle>
              <DrawerDescription>This drawer takes up the full viewport.</DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Full viewport width/height.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// No Close Button
export const NoCloseButton: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          No Close Button
        </Button>
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent>
            <DrawerHeader showCloseButton={false}>
              <DrawerTitle>No Close Button</DrawerTitle>
              <DrawerDescription>
                This drawer has no close button. Click outside to close.
              </DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Drawer content.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};

// No Overlay Click
export const NoOverlayClick: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          No Overlay Click
        </Button>
        <Drawer open={open} onOpenChange={setOpen} closeOnOverlayClick={false}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>No Overlay Click</DrawerTitle>
              <DrawerDescription>
                Click the X button to close this drawer.
              </DrawerDescription>
            </DrawerHeader>
            <div style={{ padding: '20px' }}>
              <p>Drawer content.</p>
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  },
};
