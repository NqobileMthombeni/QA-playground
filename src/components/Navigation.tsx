import { useState } from 'react';
import { DashboardIcon, BugIcon, AddIcon, TestIcon, MenuIcon, CloseIcon, MetricsIcon } from './Icons';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  darkMode?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate, darkMode = true }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Theme colors
  const theme = {
    text: {
      primary: darkMode ? '#ffffff' : '#1a1916',
      secondary: darkMode ? '#e5e3df' : '#3a3835',
      muted: darkMode ? '#9b9891' : '#6b6860',
    },
    bg: {
      card: darkMode ? '#1a1916' : '#ffffff',
      hover: darkMode ? '#2a2925' : '#f0f0f0',
      nav: darkMode ? '#0f0f0e' : '#ffffff',
    },
    border: darkMode ? '#2a2925' : '#e4e2dc',
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'bugs', label: 'Bug List', icon: BugIcon },
    { id: 'create-bug', label: 'Report Bug', icon: AddIcon },
    { id: 'test-results', label: 'Test Results', icon: TestIcon },
    { id: 'metrics', label: 'Metrics', icon: MetricsIcon },
  ];

  return (
    <nav
      style={{
        backgroundColor: theme.bg.nav,
        borderBottom: `2px solid #0066cc`,
        fontFamily: 'var(--font-body)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo with Professional Icon */}
          <button
            onClick={() => onNavigate('dashboard')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'none',
              border: 'none',
              padding: '0',
              cursor: 'pointer',
            }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '6px',
              background: 'linear-gradient(135deg, #0066cc 0%, #0052a3 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '22px',
              fontWeight: 'bold',
              boxShadow: '0 2px 8px rgba(0, 102, 204, 0.3)',
            }}>
              ✓
            </div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.25rem',
                letterSpacing: '-0.02em',
                color: theme.text.primary,
              }}
            >
              QA Playground
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1" data-tour="nav">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 500,
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: isActive ? '#0066cc' : 'transparent',
                    color: isActive ? 'white' : theme.text.muted,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    if (!isActive) {
                      el.style.backgroundColor = darkMode ? 'rgba(0, 102, 204, 0.15)' : 'rgba(0, 102, 204, 0.08)';
                      el.style.color = '#0066cc';
                      el.style.transform = 'scale(1.05)';
                    }
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLButtonElement;
                    if (!isActive) {
                      el.style.backgroundColor = 'transparent';
                      el.style.color = theme.text.muted;
                      el.style.transform = 'scale(1)';
                    }
                  }}
                >
                  <Icon size={15} strokeWidth={isActive ? 2.5 : 2} />
                  {item.label}
                  {isActive && (
                    <span
                      style={{
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        backgroundColor: '#3b82f6',
                        marginLeft: '1px',
                        flexShrink: 0,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                background: 'none',
                border: `1px solid ${theme.border}`,
                borderRadius: '6px',
                padding: '6px 8px',
                cursor: 'pointer',
                color: theme.text.muted,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {isMenuOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            style={{
              paddingBottom: '12px',
              borderTop: `1px solid ${theme.border}`,
              marginTop: '2px',
            }}
          >
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMenuOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    width: '100%',
                    padding: '10px 12px',
                    marginTop: '4px',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 600 : 400,
                    fontFamily: 'var(--font-body)',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    backgroundColor: isActive ? (darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)') : 'transparent',
                    color: isActive ? theme.text.primary : theme.text.muted,
                  }}
                >
                  <Icon size={15} strokeWidth={isActive ? 2.5 : 2} />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};