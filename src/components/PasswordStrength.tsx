'use client';

import React, { useMemo } from 'react';
import { cn } from '../utils/cn';
import '../styles/base.css';

export interface PasswordStrengthProps {
  password: string;
  showLabel?: boolean;
  className?: string;
}

type StrengthLevel = 'weak' | 'fair' | 'good' | 'strong';

interface StrengthResult {
  level: StrengthLevel;
  score: number;
  label: string;
  color: string;
}

const calculatePasswordStrength = (password: string): StrengthResult => {
  if (!password) {
    return { level: 'weak', score: 0, label: '', color: 'var(--fever-border, #e5e7eb)' };
  }

  let score = 0;

  // Length check
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  // Character variety checks
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  // Determine strength level
  if (score <= 2) {
    return { level: 'weak', score: 1, label: 'Weak', color: 'var(--fever-error, #ef4444)' };
  } else if (score <= 4) {
    return { level: 'fair', score: 2, label: 'Fair', color: 'var(--fever-warning, #f59e0b)' };
  } else if (score <= 5) {
    return { level: 'good', score: 3, label: 'Good', color: 'var(--fever-warning-text, #eab308)' };
  } else {
    return { level: 'strong', score: 4, label: 'Strong', color: 'var(--fever-success, #10b981)' };
  }
};

const PasswordStrength = React.forwardRef<HTMLDivElement, PasswordStrengthProps>(
  ({ password, showLabel = true, className }, ref) => {
    const strength = useMemo(() => calculatePasswordStrength(password), [password]);

    if (!password) {
      return null;
    }

    return (
      <div ref={ref} className={cn('password-strength', className)}>
        <div className="password-strength-bars">
          {[1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={cn(
                'password-strength-bar',
                level <= strength.score && 'password-strength-bar-active'
              )}
              style={{
                backgroundColor: level <= strength.score ? strength.color : 'var(--fever-border, #e5e7eb)',
              }}
            />
          ))}
        </div>
        {showLabel && (
          <span
            className="password-strength-label"
            style={{ color: strength.color }}
          >
            {strength.label}
          </span>
        )}
      </div>
    );
  }
);

PasswordStrength.displayName = 'PasswordStrength';

export { PasswordStrength, calculatePasswordStrength };
