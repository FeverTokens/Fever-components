import React from 'react'
import { cn } from '../utils/cn'

export interface NavigationItem {
  name: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  isActive?: boolean
}

export interface NavigationProps {
  items: NavigationItem[]
  variant?: 'default' | 'pills' | 'underline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  itemClassName?: string
  onItemClick?: (item: NavigationItem, e: React.MouseEvent<HTMLAnchorElement>) => void
}

export const Navigation: React.FC<NavigationProps> = ({
  items,
  variant = 'default',
  size = 'md',
  className,
  itemClassName,
  onItemClick,
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1.5',
    md: 'text-sm px-3 py-2',
    lg: 'text-base px-4 py-3',
  }

  const variantClasses = {
    default: {
      active: 'bg-[var(--fever-primary)]/20 text-[var(--fever-primary-light)] border-r-2 border-[var(--fever-primary)]',
      inactive: 'text-[var(--fever-text-tertiary)] hover:text-[var(--fever-text)] hover:bg-[var(--fever-background-muted)]',
    },
    pills: {
      active: 'bg-[var(--fever-primary)] text-white shadow-sm',
      inactive: 'text-[var(--fever-text-secondary)] hover:text-[var(--fever-text)] hover:bg-[var(--fever-background-subtle)]',
    },
    underline: {
      active: 'border-b-2 border-[var(--fever-primary)] font-semibold text-[var(--fever-primary-light)]',
      inactive: 'text-[var(--fever-text-tertiary)] hover:text-[var(--fever-text)] border-b-2 border-transparent',
    },
  }

  const baseClasses = 'flex items-center space-x-2 font-medium rounded-md transition-colors'
  const containerClasses = {
    default: 'flex space-x-8',
    pills: 'flex space-x-2',
    underline: 'flex space-x-6 border-b border-border',
  }

  return (
    <nav className={cn(containerClasses[variant], className)} aria-label="Navigation">
      {items.map((item) => {
        const Icon = item.icon
        const isActive = item.isActive || false

        return (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => {
              if (onItemClick) {
                e.preventDefault()
                onItemClick(item, e)
              }
            }}
            className={cn(
              baseClasses,
              sizeClasses[size],
              isActive
                ? variantClasses[variant].active
                : variantClasses[variant].inactive,
              itemClassName
            )}
          >
            {Icon && <Icon className="h-4 w-4" />}
            <span>{item.name}</span>
          </a>
        )
      })}
    </nav>
  )
}

Navigation.displayName = 'Navigation'
