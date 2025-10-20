"use client";

import React, { useState } from "react";
import "../src/tokens/index"; // Ensure tokens are loaded
import { Button } from "../src/components/Button";
import {
  Play, Download, Upload, Settings, Edit, Trash2, Plus, Minus, Search, Filter, Check, X,
  Home, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, ChevronRight, ChevronDown, Menu, MoreHorizontal,
  Globe, Calendar, Bell, CheckCircle, AlertTriangle, Info, Heart, Star, Share2, Eye, EyeOff,
  Lock, Unlock, Shield, Zap, FileText, Folder, Image, Video, Code, Mail, Phone, User, Users,
  UserPlus, Send, CornerUpLeft, AtSign, Hash, Smile, TrendingUp, Megaphone, Server, Wifi,
  Database, Cloud
} from "../src/components/Icons";
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator
} from "../src/components/Dropdown";
import { Navigation } from "../src/components/Navigation";
import type { NavigationItem } from "../src/components/Navigation";

// Demo Components for Dropdown
function DropdownDemo() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">
          Open Menu <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent align="start">
        <DropdownLabel>My Account</DropdownLabel>
        <DropdownItem>
          <User className="mr-2 h-4 w-4" />
          Profile
        </DropdownItem>
        <DropdownItem>
          <Settings className="mr-2 h-4 w-4" />
          Settings
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem>
          <Mail className="mr-2 h-4 w-4" />
          Messages
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

function DropdownWithDestructiveDemo() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">
          Actions <MoreHorizontal className="ml-2 h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownContent align="start">
        <DropdownItem>
          <Edit className="mr-2 h-4 w-4" />
          Edit
        </DropdownItem>
        <DropdownItem>
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem variant="destructive">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

function DropdownAlignStartDemo() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="ghost">Align Start</Button>
      </DropdownTrigger>
      <DropdownContent align="start">
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
        <DropdownItem>Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

function DropdownAlignCenterDemo() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="ghost">Align Center</Button>
      </DropdownTrigger>
      <DropdownContent align="center">
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
        <DropdownItem>Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

function DropdownAlignEndDemo() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="ghost">Align End</Button>
      </DropdownTrigger>
      <DropdownContent align="end">
        <DropdownItem>Item 1</DropdownItem>
        <DropdownItem>Item 2</DropdownItem>
        <DropdownItem>Item 3</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

export default function ComponentTesting() {
  const [activeComponent, setActiveComponent] = useState<string>('overview');

  // Components we'll add as we build them
  const components = [
    { id: 'overview', title: 'Overview', icon: '🏠' },
    { id: 'button', title: 'Button', icon: '🔘' },        // ✅ Built
    { id: 'icons', title: 'Icons', icon: '⭐' },          // ✅ Built
    { id: 'dropdown', title: 'Dropdown', icon: '📋' },    // ✅ Built
    { id: 'navigation', title: 'Navigation', icon: '🧭' }, // ✅ Built
    // { id: 'input', title: 'Input', icon: '📝' },          // Will uncomment as we build
    // { id: 'badge', title: 'Badge', icon: '🏷️' },         // Will uncomment as we build
    // { id: 'alert', title: 'Alert', icon: '⚠️' },          // Will uncomment as we build
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-h2 font-bold" style={{ color: 'var(--accent-default)' }}>
                Fever Components Testing
              </h1>
            </div>
            <div className="text-caption text-secondary">
              Built components only • Extracted from UI Validation
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 border-r border-gray-200 bg-white">
          <div className="p-4">
            <div className="space-y-1">
              {components.map((component) => (
                <button
                  key={component.id}
                  onClick={() => setActiveComponent(component.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-left text-label rounded-lg transition-colors ${
                    activeComponent === component.id
                      ? 'bg-accent-selected text-accent font-medium'
                      : 'text-secondary hover:bg-gray-50 hover:text-default'
                  }`}
                >
                  <span className="text-base">{component.icon}</span>
                  {component.title}
                </button>
              ))}
            </div>

            {/* Component Count */}
            <div className="mt-6 p-3 rounded-lg" style={{ backgroundColor: 'var(--background-subtle)' }}>
              <div className="text-caption text-secondary">Components Built</div>
              <div className="text-h3 font-bold" style={{ color: 'var(--accent-default)' }}>
                1 / 4
              </div>
              <div className="text-caption text-secondary mt-1">
                Foundation components ready
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Overview Section */}
          {activeComponent === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-h1 mb-4" style={{ color: 'var(--accent-default)' }}>
                  Component Testing Environment
                </h2>
                <p className="text-body text-secondary max-w-3xl">
                  This testing environment showcases only the components we've actually built and extracted
                  from the UI validation showcase. Each component is tested individually to ensure it works
                  correctly with the Fever design system.
                </p>
              </div>

              {/* Status Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Button', status: 'ready', description: 'Primary, secondary, ghost variants' },
                  { name: 'Input', status: 'pending', description: 'Text fields with Fever focus states' },
                  { name: 'Badge', status: 'pending', description: 'Status indicators with enhanced styling' },
                  { name: 'Alert', status: 'pending', description: 'Success, warning, error, info variants' },
                ].map((component, i) => (
                  <div key={i} className="surface-elevated rounded-lg p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-label font-medium">{component.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-caption ${
                        component.status === 'ready'
                          ? 'bg-success text-success'
                          : 'bg-warning text-warning'
                      }`}>
                        {component.status === 'ready' ? 'Ready' : 'Pending'}
                      </span>
                    </div>
                    <p className="text-caption text-secondary">{component.description}</p>
                  </div>
                ))}
              </div>

              {/* Design System Status */}
              <div className="space-y-6">
                <h3 className="text-h2">Design System Integration</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Colors */}
                  <div className="surface-elevated rounded-lg p-6">
                    <h4 className="text-label font-medium mb-4">Colors</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--accent-default)' }}></div>
                        <span className="text-caption">Fever Red (Primary)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--text-success)' }}></div>
                        <span className="text-caption">Success Green</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--text-warning)' }}></div>
                        <span className="text-caption">Warning Orange</span>
                      </div>
                    </div>
                  </div>

                  {/* Typography */}
                  <div className="surface-elevated rounded-lg p-6">
                    <h4 className="text-label font-medium mb-4">Typography</h4>
                    <div className="space-y-2">
                      <div className="text-h4">EXO Heading</div>
                      <div className="text-body">Body text (16px)</div>
                      <div className="text-label">Label text (14px)</div>
                      <div className="text-caption">Caption text (12px)</div>
                    </div>
                  </div>

                  {/* Tokens */}
                  <div className="surface-elevated rounded-lg p-6">
                    <h4 className="text-label font-medium mb-4">Design Tokens</h4>
                    <div className="space-y-2 text-caption text-secondary">
                      <div>✅ Colors extracted</div>
                      <div>✅ Typography defined</div>
                      <div>✅ Spacing system</div>
                      <div>✅ CSS variables ready</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="surface-elevated rounded-lg p-6">
                <h3 className="text-h3 mb-4">How This Works</h3>
                <div className="space-y-3 text-body">
                  <p>
                    <strong>1. Component Extraction:</strong> We extract working components from the UI validation showcase
                  </p>
                  <p>
                    <strong>2. Individual Testing:</strong> Each component is tested here in isolation
                  </p>
                  <p>
                    <strong>3. Design System Integration:</strong> Components use proper Fever design tokens
                  </p>
                  <p>
                    <strong>4. Documentation:</strong> Each component gets complete documentation
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Button Component Testing */}
          {activeComponent === 'button' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-h1 mb-4" style={{ color: 'var(--accent-default)' }}>
                  Button Component
                </h2>
                <p className="text-body text-secondary max-w-3xl">
                  Extracted from the Interactive Elements section of the UI validation showcase.
                  Includes all variants: primary, secondary, ghost, destructive, and icon buttons.
                </p>
              </div>

              {/* Primary Buttons */}
              <div className="space-y-4">
                <h3 className="text-h3">Primary Buttons</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="flex flex-wrap gap-3">
                    <Button size="lg">Large Primary</Button>
                    <Button>Default Primary</Button>
                    <Button size="sm">Small Primary</Button>
                    <Button disabled>Disabled</Button>
                    <Button>
                      <Play className="w-4 h-4 mr-2" />
                      With Icon
                    </Button>
                    <Button loading>Loading Button</Button>
                  </div>
                </div>
              </div>

              {/* Secondary Buttons */}
              <div className="space-y-4">
                <h3 className="text-h3">Secondary Buttons</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="secondary" size="lg">Large Secondary</Button>
                    <Button variant="secondary">Default Secondary</Button>
                    <Button variant="secondary" size="sm">Small Secondary</Button>
                    <Button variant="secondary" disabled>Disabled</Button>
                    <Button variant="secondary">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>

              {/* Ghost Buttons */}
              <div className="space-y-4">
                <h3 className="text-h3">Ghost Buttons</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="ghost" size="sm">Small Ghost</Button>
                    <Button variant="ghost" disabled>Disabled</Button>
                    <Button variant="ghost">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Button>
                  </div>
                </div>
              </div>

              {/* Destructive Buttons */}
              <div className="space-y-4">
                <h3 className="text-h3">Destructive Buttons</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="destructive">Delete</Button>
                    <Button variant="destructive" size="sm">Remove</Button>
                    <Button variant="destructive" disabled>Disabled</Button>
                    <Button variant="destructive">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Item
                    </Button>
                  </div>
                </div>
              </div>

              {/* Icon Buttons */}
              <div className="space-y-4">
                <h3 className="text-h3">Icon Buttons</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary" size="icon">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button variant="secondary" size="icon">
                      <Star className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button variant="destructive" size="icon">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <MoreHorizontal className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Component Info */}
              <div className="surface-elevated rounded-lg p-6">
                <h3 className="text-h3 mb-4">Component Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-label font-medium mb-2">Available Variants</h4>
                    <ul className="text-caption text-secondary space-y-1">
                      <li>• primary (default)</li>
                      <li>• secondary</li>
                      <li>• ghost</li>
                      <li>• destructive</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-label font-medium mb-2">Available Sizes</h4>
                    <ul className="text-caption text-secondary space-y-1">
                      <li>• sm</li>
                      <li>• default</li>
                      <li>• lg</li>
                      <li>• icon</li>
                      <li>• icon-sm</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Icons Component Testing */}
          {activeComponent === 'icons' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-h1 mb-4" style={{ color: 'var(--accent-default)' }}>
                  Icon Component
                </h2>
                <p className="text-body text-secondary max-w-3xl">
                  Heroicons integration with Fever design system. Includes both solid (filled) and outline variants.
                  All icons support size, color, and interactive properties.
                </p>
              </div>

              {/* Actions Icons */}
              <div className="space-y-4">
                <h3 className="text-h3">Actions</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
                    {[
                      { icon: <Play className="w-5 h-5" />, name: 'Play' },
                      { icon: <Download className="w-5 h-5" />, name: 'Download' },
                      { icon: <Upload className="w-5 h-5" />, name: 'Upload' },
                      { icon: <Settings className="w-5 h-5" />, name: 'Settings' },
                      { icon: <Edit className="w-5 h-5" />, name: 'Edit' },
                      { icon: <Trash2 className="w-5 h-5" />, name: 'Delete' },
                      { icon: <Plus className="w-5 h-5" />, name: 'Add' },
                      { icon: <Minus className="w-5 h-5" />, name: 'Remove' },
                      { icon: <Search className="w-5 h-5" />, name: 'Search' },
                      { icon: <Filter className="w-5 h-5" />, name: 'Filter' },
                      { icon: <Check className="w-5 h-5" />, name: 'Check' },
                      { icon: <X className="w-5 h-5" />, name: 'Close' },
                    ].map((item) => (
                      <div key={item.name} className="text-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="flex justify-center mb-2 icon-default icon-interactive">
                          {item.icon}
                        </div>
                        <div className="text-caption text-tertiary">{item.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation Icons */}
              <div className="space-y-4">
                <h3 className="text-h3">Navigation</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
                    {[
                      { icon: <Home className="w-5 h-5" />, name: 'Home' },
                      { icon: <ArrowLeft className="w-5 h-5" />, name: 'Back' },
                      { icon: <ArrowRight className="w-5 h-5" />, name: 'Forward' },
                      { icon: <ArrowUp className="w-5 h-5" />, name: 'Up' },
                      { icon: <ArrowDown className="w-5 h-5" />, name: 'Down' },
                      { icon: <ChevronRight className="w-5 h-5" />, name: 'Next' },
                      { icon: <ChevronDown className="w-5 h-5" />, name: 'Expand' },
                      { icon: <Menu className="w-5 h-5" />, name: 'Menu' },
                      { icon: <MoreHorizontal className="w-5 h-5" />, name: 'More' },
                      { icon: <Globe className="w-5 h-5" />, name: 'Web' },
                      { icon: <Calendar className="w-5 h-5" />, name: 'Calendar' },
                      { icon: <Bell className="w-5 h-5" />, name: 'Notifications' },
                    ].map((item) => (
                      <div key={item.name} className="text-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="flex justify-center mb-2 icon-default icon-interactive">
                          {item.icon}
                        </div>
                        <div className="text-caption text-tertiary">{item.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status & Feedback Icons */}
              <div className="space-y-4">
                <h3 className="text-h3">Status & Feedback</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
                    {[
                      { icon: <CheckCircle className="w-5 h-5" />, name: 'Success', color: 'icon-success' },
                      { icon: <AlertTriangle className="w-5 h-5" />, name: 'Warning', color: 'icon-warning' },
                      { icon: <Info className="w-5 h-5" />, name: 'Info', color: 'icon-accent' },
                      { icon: <Heart className="w-5 h-5" />, name: 'Like', color: 'icon-error' },
                      { icon: <Star className="w-5 h-5" />, name: 'Favorite', color: 'icon-warning' },
                      { icon: <Share2 className="w-5 h-5" />, name: 'Share', color: 'icon-accent' },
                      { icon: <Eye className="w-5 h-5" />, name: 'View', color: 'icon-default' },
                      { icon: <EyeOff className="w-5 h-5" />, name: 'Hide', color: 'icon-secondary' },
                      { icon: <Lock className="w-5 h-5" />, name: 'Locked', color: 'icon-error' },
                      { icon: <Unlock className="w-5 h-5" />, name: 'Unlocked', color: 'icon-success' },
                      { icon: <Shield className="w-5 h-5" />, name: 'Security', color: 'icon-accent' },
                      { icon: <Zap className="w-5 h-5" />, name: 'Power', color: 'icon-warning' },
                    ].map((item) => (
                      <div key={item.name} className="text-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className={`flex justify-center mb-2 ${item.color || 'icon-default icon-interactive'}`}>
                          {item.icon}
                        </div>
                        <div className="text-caption text-tertiary">{item.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content & Media Icons */}
              <div className="space-y-4">
                <h3 className="text-h3">Content & Media</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
                    {[
                      { icon: <FileText className="w-5 h-5" />, name: 'Document' },
                      { icon: <Folder className="w-5 h-5" />, name: 'Folder' },
                      { icon: <Image className="w-5 h-5" />, name: 'Image' },
                      { icon: <Video className="w-5 h-5" />, name: 'Video' },
                      { icon: <Code className="w-5 h-5" />, name: 'Code' },
                      { icon: <Database className="w-5 h-5" />, name: 'Database' },
                      { icon: <Cloud className="w-5 h-5" />, name: 'Cloud' },
                      { icon: <User className="w-5 h-5" />, name: 'User' },
                      { icon: <Mail className="w-5 h-5" />, name: 'Email' },
                      { icon: <Phone className="w-5 h-5" />, name: 'Phone' },
                    ].map((item) => (
                      <div key={item.name} className="text-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="flex justify-center mb-2 icon-default icon-interactive">
                          {item.icon}
                        </div>
                        <div className="text-caption text-tertiary">{item.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Communication Icons */}
              <div className="space-y-4">
                <h3 className="text-h3">Communication</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
                    {[
                      { icon: <Mail className="w-5 h-5" />, name: 'Mail' },
                      { icon: <Phone className="w-5 h-5" />, name: 'Phone' },
                      { icon: <User className="w-5 h-5" />, name: 'User' },
                      { icon: <Users className="w-5 h-5" />, name: 'Users' },
                      { icon: <UserPlus className="w-5 h-5" />, name: 'Add User' },
                      { icon: <Send className="w-5 h-5" />, name: 'Send' },
                      { icon: <CornerUpLeft className="w-5 h-5" />, name: 'Reply' },
                      { icon: <AtSign className="w-5 h-5" />, name: 'Mention' },
                      { icon: <Hash className="w-5 h-5" />, name: 'Hashtag' },
                      { icon: <Smile className="w-5 h-5" />, name: 'Emoji' },
                    ].map((item) => (
                      <div key={item.name} className="text-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="flex justify-center mb-2 icon-default icon-interactive">
                          {item.icon}
                        </div>
                        <div className="text-caption text-tertiary">{item.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Business & Analytics Icons */}
              <div className="space-y-4">
                <h3 className="text-h3">Business & Analytics</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
                    {[
                      { icon: <TrendingUp className="w-5 h-5" />, name: 'Trending' },
                      { icon: <Megaphone className="w-5 h-5" />, name: 'Marketing' },
                      { icon: <Server className="w-5 h-5" />, name: 'Server' },
                      { icon: <Wifi className="w-5 h-5" />, name: 'Wifi' },
                      { icon: <Database className="w-5 h-5" />, name: 'Database' },
                      { icon: <Cloud className="w-5 h-5" />, name: 'Cloud' },
                    ].map((item) => (
                      <div key={item.name} className="text-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="flex justify-center mb-2 icon-default icon-interactive">
                          {item.icon}
                        </div>
                        <div className="text-caption text-tertiary">{item.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Size & Color Examples */}
              <div className="space-y-4">
                <h3 className="text-h3">Sizes & Colors</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <div className="space-y-6">
                    {/* Sizes */}
                    <div>
                      <h4 className="text-label font-medium mb-3">Icon Sizes</h4>
                      <div className="flex items-center gap-8">
                        <div className="text-center">
                          <Settings className="w-4 h-4 mx-auto mb-2 icon-accent" />
                          <div className="text-caption text-tertiary">Small (16px)</div>
                          <div className="text-caption text-tertiary font-mono">w-4 h-4</div>
                        </div>
                        <div className="text-center">
                          <Settings className="w-5 h-5 mx-auto mb-2 icon-accent" />
                          <div className="text-caption text-tertiary">Default (20px)</div>
                          <div className="text-caption text-tertiary font-mono">w-5 h-5</div>
                        </div>
                        <div className="text-center">
                          <Settings className="w-6 h-6 mx-auto mb-2 icon-accent" />
                          <div className="text-caption text-tertiary">Medium (24px)</div>
                          <div className="text-caption text-tertiary font-mono">w-6 h-6</div>
                        </div>
                        <div className="text-center">
                          <Settings className="w-8 h-8 mx-auto mb-2 icon-accent" />
                          <div className="text-caption text-tertiary">Large (32px)</div>
                          <div className="text-caption text-tertiary font-mono">w-8 h-8</div>
                        </div>
                      </div>
                    </div>

                    {/* Colors */}
                    <div>
                      <h4 className="text-label font-medium mb-3">Icon Colors (Design Tokens)</h4>
                      <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                        {[
                          { icon: <Settings className="w-6 h-6" />, name: 'Default', class: 'icon-default' },
                          { icon: <Settings className="w-6 h-6" />, name: 'Secondary', class: 'icon-secondary' },
                          { icon: <CheckCircle className="w-6 h-6" />, name: 'Success', class: 'icon-success' },
                          { icon: <AlertTriangle className="w-6 h-6" />, name: 'Warning', class: 'icon-warning' },
                          { icon: <Trash2 className="w-6 h-6" />, name: 'Error', class: 'icon-error' },
                          { icon: <Star className="w-6 h-6" />, name: 'Accent', class: 'icon-accent' },
                          { icon: <Share2 className="w-6 h-6" />, name: 'Hover', class: 'icon-hover' },
                          { icon: <User className="w-6 h-6" />, name: 'Inverse', class: 'icon-inverse bg-gray-900 rounded p-1' },
                        ].map((item) => (
                          <div key={item.name} className="text-center">
                            <div className={`flex justify-center mb-2 ${item.class}`}>
                              {item.icon}
                            </div>
                            <div className="text-caption text-tertiary">{item.name}</div>
                            <div className="text-caption text-tertiary font-mono">.{item.class.replace(' bg-gray-900 rounded p-1', '')}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Dropdown Testing Section */}
          {activeComponent === 'dropdown' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-h1 mb-4" style={{ color: 'var(--accent-default)' }}>
                  Dropdown Component
                </h2>
                <p className="text-body text-secondary max-w-3xl">
                  A fully accessible dropdown menu component with compositional API similar to shadcn/ui.
                  Supports keyboard navigation, click-outside-to-close, and multiple variants.
                </p>
              </div>

              {/* Basic Dropdown */}
              <div className="space-y-4">
                <h3 className="text-h3">Basic Dropdown</h3>
                <div className="flex gap-4 items-start">
                  <DropdownDemo />
                </div>
              </div>

              {/* Dropdown with Destructive Item */}
              <div className="space-y-4">
                <h3 className="text-h3">With Destructive Action</h3>
                <div className="flex gap-4 items-start">
                  <DropdownWithDestructiveDemo />
                </div>
              </div>

              {/* Dropdown Alignment Examples */}
              <div className="space-y-4">
                <h3 className="text-h3">Alignment Options</h3>
                <div className="flex gap-4 items-start justify-between">
                  <DropdownAlignStartDemo />
                  <DropdownAlignCenterDemo />
                  <DropdownAlignEndDemo />
                </div>
              </div>

              {/* Features List */}
              <div className="mt-8 p-6 rounded-lg" style={{ backgroundColor: 'var(--background-subtle)' }}>
                <h4 className="text-h4 mb-4">Features</h4>
                <ul className="space-y-2 text-body text-secondary">
                  <li>✅ Compositional API (Dropdown, DropdownTrigger, DropdownContent, etc.)</li>
                  <li>✅ Keyboard navigation (Escape to close)</li>
                  <li>✅ Click outside to close</li>
                  <li>✅ Alignment options (start, center, end)</li>
                  <li>✅ Size variants (sm, default, lg)</li>
                  <li>✅ Item variants (default, destructive)</li>
                  <li>✅ DropdownLabel and DropdownSeparator support</li>
                  <li>✅ Full TypeScript support</li>
                  <li>✅ Accessible (ARIA attributes)</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation Testing Section */}
          {activeComponent === 'navigation' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-h1 mb-4" style={{ color: 'var(--accent-default)' }}>
                  Navigation Component
                </h2>
                <p className="text-body text-secondary max-w-3xl">
                  A flexible navigation/tabs component extracted from ProjectNavigation.tsx.
                  Supports multiple variants (default, pills, underline), sizes, and icon integration.
                </p>
              </div>

              {/* Default Variant */}
              <div className="space-y-4">
                <h3 className="text-h3">Default Variant (Pills with Border)</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <Navigation
                    variant="default"
                    items={[
                      { name: 'Overview', href: '#overview', icon: Home, isActive: true },
                      { name: 'Projects', href: '#projects', icon: Folder },
                      { name: 'Settings', href: '#settings', icon: Settings },
                      { name: 'Team', href: '#team', icon: Users },
                    ]}
                    onItemClick={(item, e) => {
                      e.preventDefault();
                      console.log('Clicked:', item.name);
                    }}
                  />
                </div>
              </div>

              {/* Pills Variant */}
              <div className="space-y-4">
                <h3 className="text-h3">Pills Variant</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <Navigation
                    variant="pills"
                    items={[
                      { name: 'Dashboard', href: '#dashboard', icon: Home },
                      { name: 'Analytics', href: '#analytics', icon: TrendingUp, isActive: true },
                      { name: 'Reports', href: '#reports', icon: FileText },
                      { name: 'Settings', href: '#settings', icon: Settings },
                    ]}
                    onItemClick={(item, e) => {
                      e.preventDefault();
                      console.log('Clicked:', item.name);
                    }}
                  />
                </div>
              </div>

              {/* Underline Variant */}
              <div className="space-y-4">
                <h3 className="text-h3">Underline Variant</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <Navigation
                    variant="underline"
                    items={[
                      { name: 'Code', href: '#code', icon: Code, isActive: true },
                      { name: 'Issues', href: '#issues', icon: AlertTriangle },
                      { name: 'Pull Requests', href: '#prs', icon: Send },
                      { name: 'Discussions', href: '#discussions', icon: Users },
                    ]}
                    onItemClick={(item, e) => {
                      e.preventDefault();
                      console.log('Clicked:', item.name);
                    }}
                  />
                </div>
              </div>

              {/* Size Variants */}
              <div className="space-y-4">
                <h3 className="text-h3">Size Variants</h3>
                <div className="space-y-6">
                  {/* Small */}
                  <div className="surface-elevated rounded-lg p-6">
                    <h4 className="text-label font-medium mb-4">Small (sm)</h4>
                    <Navigation
                      variant="pills"
                      size="sm"
                      items={[
                        { name: 'All', href: '#all', isActive: true },
                        { name: 'Active', href: '#active' },
                        { name: 'Completed', href: '#completed' },
                      ]}
                      onItemClick={(item, e) => e.preventDefault()}
                    />
                  </div>

                  {/* Medium (Default) */}
                  <div className="surface-elevated rounded-lg p-6">
                    <h4 className="text-label font-medium mb-4">Medium (md - default)</h4>
                    <Navigation
                      variant="pills"
                      size="md"
                      items={[
                        { name: 'All', href: '#all', icon: Globe, isActive: true },
                        { name: 'Active', href: '#active', icon: CheckCircle },
                        { name: 'Completed', href: '#completed', icon: Check },
                      ]}
                      onItemClick={(item, e) => e.preventDefault()}
                    />
                  </div>

                  {/* Large */}
                  <div className="surface-elevated rounded-lg p-6">
                    <h4 className="text-label font-medium mb-4">Large (lg)</h4>
                    <Navigation
                      variant="pills"
                      size="lg"
                      items={[
                        { name: 'Dashboard', href: '#dashboard', icon: Home, isActive: true },
                        { name: 'Projects', href: '#projects', icon: Folder },
                        { name: 'Settings', href: '#settings', icon: Settings },
                      ]}
                      onItemClick={(item, e) => e.preventDefault()}
                    />
                  </div>
                </div>
              </div>

              {/* Without Icons */}
              <div className="space-y-4">
                <h3 className="text-h3">Without Icons</h3>
                <div className="surface-elevated rounded-lg p-6">
                  <Navigation
                    variant="underline"
                    items={[
                      { name: 'Home', href: '#home', isActive: true },
                      { name: 'About', href: '#about' },
                      { name: 'Services', href: '#services' },
                      { name: 'Contact', href: '#contact' },
                    ]}
                    onItemClick={(item, e) => e.preventDefault()}
                  />
                </div>
              </div>

              {/* Features List */}
              <div className="mt-8 p-6 rounded-lg" style={{ backgroundColor: 'var(--background-subtle)' }}>
                <h4 className="text-h4 mb-4">Features</h4>
                <ul className="space-y-2 text-body text-secondary">
                  <li>✅ Three variants (default, pills, underline)</li>
                  <li>✅ Three size options (sm, md, lg)</li>
                  <li>✅ Optional icon support</li>
                  <li>✅ Active state highlighting</li>
                  <li>✅ Responsive layout</li>
                  <li>✅ Custom click handlers with onItemClick callback</li>
                  <li>✅ Full TypeScript support</li>
                  <li>✅ Fever design token integration</li>
                  <li>✅ Accessible navigation markup</li>
                </ul>
              </div>

              {/* Component API */}
              <div className="mt-8 p-6 rounded-lg" style={{ backgroundColor: 'var(--background-subtle)' }}>
                <h4 className="text-h4 mb-4">Component API</h4>
                <div className="space-y-4">
                  <div>
                    <h5 className="text-label font-medium mb-2">Props</h5>
                    <div className="space-y-2 text-caption text-secondary font-mono">
                      <div>• items: NavigationItem[] - Array of navigation items</div>
                      <div>• variant?: 'default' | 'pills' | 'underline' - Visual style</div>
                      <div>• size?: 'sm' | 'md' | 'lg' - Size variant</div>
                      <div>• className?: string - Custom container classes</div>
                      <div>• itemClassName?: string - Custom item classes</div>
                      <div>• onItemClick?: (item, e) =&gt; void - Click handler</div>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-label font-medium mb-2">NavigationItem Type</h5>
                    <div className="space-y-2 text-caption text-secondary font-mono">
                      <div>• name: string - Display name</div>
                      <div>• href: string - Link URL</div>
                      <div>• icon?: React.ComponentType - Optional icon component</div>
                      <div>• isActive?: boolean - Active state flag</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Placeholder for other components */}
          {activeComponent !== 'overview' && activeComponent !== 'button' && activeComponent !== 'icons' && activeComponent !== 'dropdown' && activeComponent !== 'navigation' && (
            <div className="text-center py-12">
              <div className="text-h2 mb-4">Component Not Built Yet</div>
              <p className="text-body text-secondary">
                This component will appear here once we extract it from the UI validation showcase.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}