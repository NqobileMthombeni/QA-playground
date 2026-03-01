import { useState, useEffect } from 'react';
import { StatCard } from '../components/StatCard';
import { useToast } from '../components/Toast';
import { bugService } from '../services/bugService';
import { testService } from '../services/testService';
import type { BugStats, TestStats } from '../types/stats';
import { BugIcon, TestIcon, CheckIcon, AlertIcon, LayersIcon, TrendingUpIcon, ClockIcon, UsersIcon, LoaderIcon, SunIcon, MoonIcon } from '../components/Icons';

interface DashboardProps {
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ darkMode, setDarkMode }) => {
  const { showToast } = useToast();
  const [bugStats, setBugStats] = useState<BugStats | null>(null);
  const [testStats, setTestStats] = useState<TestStats | null>(null);
  const [loading, setLoading] = useState(true);

  // Unified theme colors
  const theme = {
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

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [bugs, tests] = await Promise.all([bugService.getBugStats(), testService.getTestStats()]);
        setBugStats(bugs);
        setTestStats(tests);
      } catch (error) {
        showToast('Failed to load statistics. Please refresh the page.', 'error');
        console.error('Error loading stats:', error);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '24rem' }}>
        <div style={{ textAlign: 'center', color: darkMode ? '#9b9891' : '#6b6860' }}>
          <LoaderIcon size={32} style={{ margin: '0 auto 12px' }} />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const severityRows = [
    { label: 'Critical', value: bugStats?.bySeverity?.critical || 0, color: '#ef4444', track: '#fee2e2' },
    { label: 'High',     value: bugStats?.bySeverity?.high     || 0, color: '#f97316', track: '#ffedd5' },
    { label: 'Medium',   value: bugStats?.bySeverity?.medium   || 0, color: '#eab308', track: '#fef9c3' },
    { label: 'Low',      value: bugStats?.bySeverity?.low      || 0, color: '#3b82f6', track: '#dbeafe' },
  ];

  const quickStats = [
    { label: 'Test Suites',  value: testStats?.totalSuites || 0,      icon: LayersIcon,     color: '#2563eb', bg: '#eff6ff' },
    { label: 'Pass Rate',    value: `${testStats?.successRate || 0}%`, icon: TrendingUpIcon, color: '#16a34a', bg: '#f0fdf4' },
    { label: 'In Progress',  value: bugStats?.byStatus?.inProgress || 0, icon: ClockIcon,   color: '#d97706', bg: '#fffbeb' },
    { label: 'Team Assigned',value: 3,                                 icon: UsersIcon,      color: '#7c3aed', bg: '#f5f3ff' },
  ];

  const sectionLabel: React.CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: '1.05rem',
    letterSpacing: '-0.01em',
    color: theme.text.primary,
    marginBottom: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  };

  const card: React.CSSProperties = {
    backgroundColor: theme.bg.card,
    border: `1px solid ${theme.border}`,
    borderRadius: '10px',
    padding: '22px 24px',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

      {/* Theme Toggle */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '-20px' }}>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '8px',
            border: `1px solid ${theme.border}`,
            backgroundColor: theme.bg.card,
            color: theme.text.muted,
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            fontWeight: 500,
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            const btn = e.currentTarget as HTMLButtonElement;
            btn.style.backgroundColor = theme.bg.hover;
            btn.style.color = theme.text.secondary;
          }}
          onMouseLeave={(e) => {
            const btn = e.currentTarget as HTMLButtonElement;
            btn.style.backgroundColor = theme.bg.card;
            btn.style.color = theme.text.muted;
          }}
        >
          {darkMode ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0066cc 0%, #0052a3 100%)',
          borderRadius: '12px',
          padding: '24px 32px',
          boxShadow: '0 2px 8px rgba(0, 102, 204, 0.2)',
        }}
      >
        <div style={{ position: 'relative' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '2.2rem',
            letterSpacing: '-0.03em',
            color: 'white',
            margin: '0 0 6px',
          }}>
            QA Playground
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.9rem', margin: 0, fontWeight: 400 }}>
            Monitor bugs and test results in real-time
          </p>
        </div>
      </div>

      {/* Bug Statistics */}
      <div data-tour="stats">
        <h2 style={sectionLabel}>
          <BugIcon size={17} strokeWidth={2.5} color="#ef4444" />
          Bug Tracking
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Bugs"  value={bugStats?.total || 0}                icon={<BugIcon size={16} />}           color="blue"   darkMode={darkMode} theme={theme} />
          <StatCard title="Open"        value={bugStats?.byStatus?.open || 0}        icon={<AlertIcon size={16} />} color="yellow" darkMode={darkMode} theme={theme} />
          <StatCard title="Resolved"    value={bugStats?.byStatus?.resolved || 0}    icon={<CheckIcon size={16} />}   color="green"  darkMode={darkMode} theme={theme} />
          <StatCard title="Critical"    value={bugStats?.bySeverity?.critical || 0}  icon={<AlertIcon size={16} />} color="red"    darkMode={darkMode} theme={theme} />
        </div>
      </div>

      {/* Test Statistics */}
      <div>
        <h2 style={sectionLabel}>
          <TestIcon size={17} strokeWidth={2.5} color="#16a34a" />
          Test Automation
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Tests"   value={testStats?.totalTests || 0}        icon={<LayersIcon size={16} />}       color="blue"  darkMode={darkMode} theme={theme} />
          <StatCard title="Passed"        value={testStats?.passed || 0}            icon={<CheckIcon size={16} />}  color="green" darkMode={darkMode} theme={theme} />
          <StatCard title="Failed"        value={testStats?.failed || 0}            icon={<AlertIcon size={16}/>} color="red"   darkMode={darkMode} theme={theme} />
          <StatCard title="Success Rate"  value={`${testStats?.successRate || 0}%`} icon={<TrendingUpIcon size={16} />}   color="green" darkMode={darkMode} theme={theme} />
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Severity Distribution */}
        <div style={card}>
          <h3 style={{ ...sectionLabel, fontSize: '0.95rem', marginBottom: '18px' }}>
            Severity Distribution
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {severityRows.map(row => {
              const pct = bugStats?.total ? (row.value / bugStats.total) * 100 : 0;
              return (
                <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.825rem',
                    fontWeight: 500,
                    color: row.color,
                    width: '54px',
                    flexShrink: 0,
                  }}>
                    {row.label}
                  </span>
                  <div style={{ flex: 1, height: '6px', backgroundColor: darkMode ? `${row.track}20` : row.track, borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      backgroundColor: row.color,
                      borderRadius: '99px',
                      transition: 'width 0.6s ease',
                    }} />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: theme.text.muted,
                    width: '20px',
                    textAlign: 'right',
                    flexShrink: 0,
                  }}>
                    {row.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div style={card}>
          <h3 style={{ ...sectionLabel, fontSize: '0.95rem', marginBottom: '18px' }}>
            Quick Stats
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {quickStats.map(stat => {
              const Icon = stat.icon;
              const bgDark = darkMode ? theme.bg.hover : stat.bg;
              const textDark = darkMode ? theme.text.secondary : '#3a3835';
              return (
                <div key={stat.label} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  backgroundColor: bgDark,
                  borderRadius: '8px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                    <Icon size={15} color={stat.color} strokeWidth={2} />
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: textDark }}>
                      {stat.label}
                    </span>
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    color: stat.color,
                    letterSpacing: '-0.02em',
                  }}>
                    {stat.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};