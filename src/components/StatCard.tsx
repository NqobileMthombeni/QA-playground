import React from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: 'blue' | 'red' | 'green' | 'yellow' | 'purple';
  trend?: {
    value: number;
    isPositive: boolean;
  };
  darkMode?: boolean;
  theme?: {
    text: { primary: string; secondary: string; muted: string };
    bg: { card: string; hover: string };
    border: string;
  };
}

const colorMap = {
  blue: { accent: '#2563eb', light: '#eff6ff' },
  red: { accent: '#ef4444', light: '#fee2e2' },
  green: { accent: '#16a34a', light: '#f0fdf4' },
  yellow: { accent: '#eab308', light: '#fef9c3' },
  purple: { accent: '#7c3aed', light: '#f5f3ff' },
};

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, trend, darkMode = false, theme }) => {
  const themedTheme = theme || {
    text: {
      primary: darkMode ? '#ffffff' : '#1a1916',
      secondary: darkMode ? '#e5e3df' : '#3a3835',
      muted: darkMode ? '#9b9891' : '#6b6860',
    },
    bg: {
      card: darkMode ? '#1a1916' : '#ffffff',
      hover: darkMode ? '#2a2925' : '#f0f0f0',
    },
    border: darkMode ? '#2a2925' : '#e4e2dc',
  };

  const colors = colorMap[color];
  const bgColor = darkMode ? themedTheme.bg.card : colors.light;
  const borderColor = darkMode ? themedTheme.border : colors.accent;

  return (
    <div
      style={{
        backgroundColor: bgColor,
        border: `2px solid ${borderColor}`,
        borderRadius: '12px',
        padding: '20px',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = 'translateY(-4px)';
        el.style.boxShadow = '0 12px 24px rgba(0, 102, 204, 0.15)';
        el.style.borderColor = colors.accent;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
        el.style.borderColor = borderColor;
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: themedTheme.text.muted,
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            {title}
          </p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.25rem',
            fontWeight: 700,
            color: themedTheme.text.primary,
            letterSpacing: '-0.02em',
            marginBottom: '12px',
          }}>
            {value}
          </p>
          {trend && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: trend.isPositive ? 'rgba(22, 163, 74, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              borderRadius: '6px',
              padding: '6px 12px',
              width: 'fit-content',
              transition: 'all 0.2s ease',
            }}>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.25rem',
                color: trend.isPositive ? '#16a34a' : '#ef4444',
                fontWeight: 600,
              }}>
                {trend.isPositive ? '↗' : '↘'}
              </span>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: trend.isPositive ? '#16a34a' : '#ef4444',
                fontWeight: 600,
                margin: 0,
              }}>
                {Math.abs(trend.value)}%
              </p>
            </div>
          )}
        </div>
        <div
          style={{
            backgroundColor: colors.light,
            borderRadius: '12px',
            padding: '14px',
            fontSize: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: 'scale(1)',
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLDivElement;
            el.style.transform = 'scale(1.1) rotate(5deg)';
            el.style.backgroundColor = colors.accent;
            el.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLDivElement;
            el.style.transform = 'scale(1) rotate(0deg)';
            el.style.backgroundColor = colors.light;
            el.style.color = 'inherit';
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};
