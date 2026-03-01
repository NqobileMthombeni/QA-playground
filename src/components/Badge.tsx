import React from 'react';

interface BadgeProps {
  children?: React.ReactNode;
  label?: string;
  variant: 'critical' | 'high' | 'medium' | 'low' | 'passed' | 'failed' | 'pending' | 'open' | 'in-progress' | 'resolved' | 'closed' | 'testing' | 'reopened' | 'p0' | 'p1' | 'p2' | 'p3' | 'completed' | 'blocked' | 'skipped';
  darkMode?: boolean;
  className?: string;
}

const variantStyles: Record<string, { bg: string; text: string; border: string; darkBg?: string; darkText?: string; darkBorder?: string }> = {
  critical: { bg: '#fee2e2', text: '#7f1d1d', border: '#fecaca', darkBg: '#7f1d1d', darkText: '#fca5a5', darkBorder: '#dc2626' },
  high: { bg: '#ffedd5', text: '#7c2d12', border: '#fed7aa', darkBg: '#7c2d12', darkText: '#fdba74', darkBorder: '#ea580c' },
  medium: { bg: '#fef9c3', text: '#713f12', border: '#fde047', darkBg: '#713f12', darkText: '#facc15', darkBorder: '#ca8a04' },
  low: { bg: '#dbeafe', text: '#1e3a8a', border: '#93c5fd', darkBg: '#1e3a8a', darkText: '#60a5fa', darkBorder: '#3b82f6' },
  passed: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0', darkBg: '#15803d', darkText: '#86efac', darkBorder: '#22c55e' },
  failed: { bg: '#fee2e2', text: '#7f1d1d', border: '#fecaca', darkBg: '#7f1d1d', darkText: '#fca5a5', darkBorder: '#dc2626' },
  pending: { bg: '#fef9c3', text: '#713f12', border: '#fde047', darkBg: '#713f12', darkText: '#facc15', darkBorder: '#ca8a04' },
  open: { bg: '#dbeafe', text: '#1e3a8a', border: '#93c5fd', darkBg: '#1e3a8a', darkText: '#60a5fa', darkBorder: '#3b82f6' },
  'in-progress': { bg: '#f3e8ff', text: '#5b21b6', border: '#e9d5ff', darkBg: '#5b21b6', darkText: '#d8b4fe', darkBorder: '#a855f7' },
  resolved: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0', darkBg: '#15803d', darkText: '#86efac', darkBorder: '#22c55e' },
  closed: { bg: '#f3f4f6', text: '#374151', border: '#d1d5db', darkBg: '#374151', darkText: '#9ca3af', darkBorder: '#6b7280' },
  testing: { bg: '#f5f3ff', text: '#6b21a8', border: '#e9d5ff', darkBg: '#6b21a8', darkText: '#d8b4fe', darkBorder: '#a855f7' },
  reopened: { bg: '#fee2e2', text: '#991b1b', border: '#fecaca', darkBg: '#991b1b', darkText: '#fca5a5', darkBorder: '#dc2626' },
  p0: { bg: '#fee2e2', text: '#7f1d1d', border: '#fecaca', darkBg: '#7f1d1d', darkText: '#fca5a5', darkBorder: '#dc2626' },
  p1: { bg: '#ffedd5', text: '#7c2d12', border: '#fed7aa', darkBg: '#7c2d12', darkText: '#fdba74', darkBorder: '#ea580c' },
  p2: { bg: '#fef9c3', text: '#713f12', border: '#fde047', darkBg: '#713f12', darkText: '#facc15', darkBorder: '#ca8a04' },
  p3: { bg: '#dbeafe', text: '#1e3a8a', border: '#93c5fd', darkBg: '#1e3a8a', darkText: '#60a5fa', darkBorder: '#3b82f6' },
  completed: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0', darkBg: '#15803d', darkText: '#86efac', darkBorder: '#22c55e' },
  blocked: { bg: '#fef3c7', text: '#92400e', border: '#fcd34d', darkBg: '#92400e', darkText: '#fef08a', darkBorder: '#f59e0b' },
  skipped: { bg: '#e5e7eb', text: '#374151', border: '#d1d5db', darkBg: '#374151', darkText: '#9ca3af', darkBorder: '#6b7280' },
};

export const Badge: React.FC<BadgeProps> = ({ children, label, variant, darkMode = false, className }) => {
  const styles = variantStyles[variant];
  const bgColor = darkMode ? styles.darkBg : styles.bg;
  const textColor = darkMode ? styles.darkText : styles.text;
  const borderColor = darkMode ? styles.darkBorder : styles.border;
  
  // Display content with proper formatting
  let content = children ?? label;
  if (!content && variant) {
    // Auto-format if no content provided
    content = variant.replace('-', ' ').toUpperCase();
  }

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '6px 12px',
        borderRadius: '9999px',
        fontSize: '0.875rem',
        fontWeight: 500,
        fontFamily: 'var(--font-body)',
        backgroundColor: bgColor,
        color: textColor,
        border: `1px solid ${borderColor}`,
      }}
      className={className}
    >
      {content}
    </span>
  );
};
