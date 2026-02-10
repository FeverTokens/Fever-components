'use client'

/**
 * Tabs Component
 * A fully accessible tabbed interface with keyboard navigation
 * Matches the quality and design patterns of Navigation component
 */

import React, { createContext, useContext, useState, useRef, useEffect } from 'react'
import { cn } from '../utils/cn'

// ============================================================================
// Context & Types
// ============================================================================

interface TabsContextType {
  activeTab: string
  setActiveTab: (value: string) => void
  variant: 'default' | 'pills' | 'underline'
  size: 'sm' | 'md' | 'lg'
  orientation: 'horizontal' | 'vertical'
}

const TabsContext = createContext<TabsContextType | undefined>(undefined)

const useTabsContext = () => {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs provider')
  }
  return context
}

export interface TabsProps {
  defaultValue: string
  value?: string
  onValueChange?: (value: string) => void
  variant?: 'default' | 'pills' | 'underline'
  size?: 'sm' | 'md' | 'lg'
  orientation?: 'horizontal' | 'vertical'
  className?: string
  children: React.ReactNode
}

export interface TabsListProps {
  className?: string
  children: React.ReactNode
  'aria-label'?: string
}

export interface TabsTriggerProps {
  value: string
  icon?: React.ComponentType<{ className?: string }>
  className?: string
  disabled?: boolean
  children: React.ReactNode
}

export interface TabsContentProps {
  value: string
  className?: string
  forceMount?: boolean
  children: React.ReactNode
}

// ============================================================================
// Tabs Root Component
// ============================================================================

export const Tabs: React.FC<TabsProps> = ({
  defaultValue,
  value: controlledValue,
  onValueChange,
  variant = 'default',
  size = 'md',
  orientation = 'horizontal',
  className,
  children,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const activeTab = isControlled ? controlledValue : internalValue

  const setActiveTab = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue)
    }
    onValueChange?.(newValue)
  }

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab, variant, size, orientation }}>
      <div
        className={cn('fever-tabs', className)}
        data-orientation={orientation}
      >
        {children}
      </div>
    </TabsContext.Provider>
  )
}

// ============================================================================
// TabsList Component
// ============================================================================

export const TabsList: React.FC<TabsListProps> = ({
  className,
  children,
  'aria-label': ariaLabel,
}) => {
  const { orientation, variant } = useTabsContext()
  const listRef = useRef<HTMLDivElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const triggers = listRef.current?.querySelectorAll('[role="tab"]:not([disabled])')
    if (!triggers || triggers.length === 0) return

    const currentIndex = Array.from(triggers).findIndex(
      (trigger) => trigger === document.activeElement
    )

    let nextIndex = currentIndex

    if (orientation === 'horizontal') {
      if (e.key === 'ArrowRight') {
        nextIndex = currentIndex + 1
        if (nextIndex >= triggers.length) nextIndex = 0
        e.preventDefault()
      } else if (e.key === 'ArrowLeft') {
        nextIndex = currentIndex - 1
        if (nextIndex < 0) nextIndex = triggers.length - 1
        e.preventDefault()
      }
    } else {
      if (e.key === 'ArrowDown') {
        nextIndex = currentIndex + 1
        if (nextIndex >= triggers.length) nextIndex = 0
        e.preventDefault()
      } else if (e.key === 'ArrowUp') {
        nextIndex = currentIndex - 1
        if (nextIndex < 0) nextIndex = triggers.length - 1
        e.preventDefault()
      }
    }

    if (e.key === 'Home') {
      nextIndex = 0
      e.preventDefault()
    } else if (e.key === 'End') {
      nextIndex = triggers.length - 1
      e.preventDefault()
    }

    if (nextIndex !== currentIndex) {
      (triggers[nextIndex] as HTMLElement).focus()
      ;(triggers[nextIndex] as HTMLElement).click()
    }
  }

  // Container styles based on variant and orientation
  const containerClasses = {
    default: orientation === 'horizontal' ? 'flex space-x-1' : 'flex flex-col space-y-1',
    pills: orientation === 'horizontal' ? 'inline-flex items-center gap-1 p-1 bg-[var(--fever-background-subtle)] rounded-lg' : 'inline-flex flex-col gap-1 p-1 bg-[var(--fever-background-subtle)] rounded-lg',
    underline: orientation === 'horizontal' ? 'flex space-x-6 border-b border-[var(--fever-border-subtle)]' : 'flex flex-col space-y-2 border-l border-[var(--fever-border-subtle)]',
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel || 'Tabs'}
      aria-orientation={orientation}
      className={cn(containerClasses[variant], className)}
      onKeyDown={handleKeyDown}
      data-orientation={orientation}
    >
      {children}
    </div>
  )
}

// ============================================================================
// TabsTrigger Component
// ============================================================================

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  value,
  icon: Icon,
  className,
  disabled = false,
  children,
}) => {
  const { activeTab, setActiveTab, variant, size } = useTabsContext()
  const isActive = activeTab === value
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isActive && triggerRef.current) {
      triggerRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      })
    }
  }, [isActive])

  // Size classes
  const sizeClasses = {
    sm: 'text-xs px-2 py-1.5',
    md: 'text-sm px-3 py-2',
    lg: 'text-base px-4 py-3',
  }

  // Variant-specific styles
  const variantClasses = {
    default: {
      base: 'rounded-md font-medium transition-colors',
      active: 'bg-[var(--fever-primary)]/10 text-[var(--fever-primary)] shadow-sm',
      inactive: 'text-[var(--fever-text-secondary)] hover:text-[var(--fever-text)] hover:bg-[var(--fever-background-subtle)]',
    },
    pills: {
      base: 'rounded-md font-medium transition-all',
      active: 'bg-[var(--fever-background)] text-[var(--fever-primary)] shadow-sm',
      inactive: 'text-[var(--fever-text-secondary)] hover:text-[var(--fever-text)] hover:bg-[var(--fever-background-muted)]',
    },
    underline: {
      base: 'font-medium transition-colors border-b-2',
      active: 'border-[var(--fever-primary)] text-[var(--fever-primary)]',
      inactive: 'border-transparent text-[var(--fever-text-secondary)] hover:text-[var(--fever-text)] hover:border-[var(--fever-border)]',
    },
  }

  const baseClasses = 'inline-flex items-center gap-2 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[var(--fever-primary)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

  return (
    <button
      ref={triggerRef}
      role="tab"
      type="button"
      aria-selected={isActive}
      aria-controls={`panel-${value}`}
      id={`tab-${value}`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      data-state={isActive ? 'active' : 'inactive'}
      className={cn(
        baseClasses,
        variantClasses[variant].base,
        sizeClasses[size],
        isActive
          ? variantClasses[variant].active
          : variantClasses[variant].inactive,
        className
      )}
      onClick={() => setActiveTab(value)}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      <span>{children}</span>
    </button>
  )
}

// ============================================================================
// TabsContent Component
// ============================================================================

export const TabsContent: React.FC<TabsContentProps> = ({
  value,
  className,
  forceMount = false,
  children,
}) => {
  const { activeTab } = useTabsContext()
  const isActive = activeTab === value

  if (!isActive && !forceMount) {
    return null
  }

  return (
    <div
      role="tabpanel"
      id={`panel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      data-state={isActive ? 'active' : 'inactive'}
      className={cn(
        'mt-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--fever-primary)] focus-visible:ring-offset-2',
        className
      )}
      hidden={!isActive && forceMount}
    >
      {children}
    </div>
  )
}

// Display names for better debugging
Tabs.displayName = 'Tabs'
TabsList.displayName = 'TabsList'
TabsTrigger.displayName = 'TabsTrigger'
TabsContent.displayName = 'TabsContent'
