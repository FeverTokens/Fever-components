'use client';

import React from 'react';

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The content to be scrollable
   */
  children: React.ReactNode;
  /**
   * Maximum height of the scroll area
   * @default "24rem" (96 in Tailwind)
   */
  maxHeight?: string;
  /**
   * Direction of scrolling
   * @default "both"
   */
  direction?: 'vertical' | 'horizontal' | 'both';
  /**
   * Show scrollbar always or only on hover
   * @default "hover"
   */
  scrollbarVisibility?: 'always' | 'hover';
  /**
   * Additional className for the scroll container
   */
  className?: string;
}

/**
 * ScrollArea Component
 *
 * A customizable scrollable container with styled scrollbars.
 * Used for displaying long content like code, JSON, or lists.
 *
 * @example
 * ```tsx
 * <ScrollArea maxHeight="500px">
 *   <pre>{longCode}</pre>
 * </ScrollArea>
 * ```
 */
export const ScrollArea: React.FC<ScrollAreaProps> = ({
  children,
  maxHeight = '24rem',
  direction = 'both',
  scrollbarVisibility = 'hover',
  className = '',
  ...props
}) => {
  const getOverflowClass = () => {
    switch (direction) {
      case 'vertical':
        return 'overflow-y-auto overflow-x-hidden';
      case 'horizontal':
        return 'overflow-x-auto overflow-y-hidden';
      case 'both':
      default:
        return 'overflow-auto';
    }
  };

  const scrollbarClass = scrollbarVisibility === 'always'
    ? 'scrollbar-visible'
    : 'scrollbar-hover';

  return (
    <div
      className={`scroll-area ${getOverflowClass()} ${scrollbarClass} ${className}`}
      style={{ maxHeight }}
      {...props}
    >
      {children}
    </div>
  );
};

ScrollArea.displayName = 'ScrollArea';

export default ScrollArea;
