import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  darkMode?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  action,
  darkMode = false,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        textAlign: 'center',
        borderRadius: '16px',
        backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 102, 204, 0.04)',
        border: `2px dashed ${darkMode ? '#3a3835' : '#c0d0e0'}`,
        transition: 'all 0.3s ease',
      }}
    >
      <div
        style={{
          backgroundColor: darkMode ? 'rgba(0, 102, 204, 0.1)' : 'rgba(0, 102, 204, 0.08)',
          padding: '20px',
          borderRadius: '16px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse-gentle 3s ease-in-out infinite',
        }}
      >
        <Icon size={40} color="#0066cc" strokeWidth={1.5} />
      </div>

      <h3
        style={{
          fontSize: '1.35rem',
          fontWeight: 700,
          color: darkMode ? '#ffffff' : '#1a1916',
          margin: '0 0 12px 0',
          fontFamily: 'var(--font-display)',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: '0.95rem',
          color: darkMode ? '#9b9891' : '#6b6860',
          marginBottom: action ? '32px' : '0',
          maxWidth: '320px',
          fontFamily: 'var(--font-body)',
          lineHeight: 1.6,
        }}
      >
        {description}
      </p>

      {action && (
        <button
          onClick={action.onClick}
          style={{
            padding: '12px 28px',
            backgroundColor: '#0066cc',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#0052a3';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#0066cc';
          }}
        >
          {action.label}
        </button>
      )}
    </div>
  );
};
