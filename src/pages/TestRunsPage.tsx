import { useState, useEffect } from 'react';
import { Play, Check, X, AlertCircle, BarChart3 } from 'lucide-react';
import type { TestRun } from '../types';
import { testRunService } from '../services/testRunService';
import { Badge } from '../components/Badge';
import { formatDate } from '../utils/formatters';

interface TestRunsPageProps {
  darkMode?: boolean;
}

export const TestRunsPage: React.FC<TestRunsPageProps> = ({ darkMode = false }) => {
  const [testRuns, setTestRuns] = useState<TestRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterEnvironment, setFilterEnvironment] = useState('');
  const [selectedRun, setSelectedRun] = useState<TestRun | null>(null);
  const [showNewRunForm, setShowNewRunForm] = useState(false);
  const [newRunForm, setNewRunForm] = useState<{
    name: string;
    suiteId: string;
    suiteName: string;
    environment: 'dev' | 'staging' | 'production';
  }>({
    name: '',
    suiteId: 'SUITE-001',
    suiteName: 'Login Feature Tests',
    environment: 'staging',
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadTestRuns();
  }, [filterEnvironment]);

  const loadTestRuns = async () => {
    setLoading(true);
    try {
      const data = await testRunService.getAllTestRuns({
        environment: filterEnvironment || undefined,
      });
      setTestRuns(data);
    } catch (error) {
      console.error('Error loading test runs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTestRun = async () => {
    if (!newRunForm.name.trim()) {
      alert('Please enter a test run name');
      return;
    }

    setCreating(true);
    try {
      // Create test run with all required fields
      const run = await testRunService.createTestRun({
        name: newRunForm.name,
        suiteId: newRunForm.suiteId,
        suiteName: newRunForm.suiteName,
        environment: newRunForm.environment,
        status: 'in-progress',
        totalTests: 0,
        passedTests: 0,
        failedTests: 0,
        blockedTests: 0,
        skippedTests: 0,
        passRate: 0,
        executedBy: 'qa.tester',
      }, 'qa.tester');
      setTestRuns([run, ...testRuns]);
      setNewRunForm({
        name: '',
        suiteId: 'SUITE-001',
        suiteName: 'Login Feature Tests',
        environment: 'staging',
      });
      setShowNewRunForm(false);
    } catch (error) {
      console.error('Error creating test run:', error);
      alert('Failed to create test run');
    } finally {
      setCreating(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <Check className="w-4 h-4 text-green-600" />;
      case 'fail':
        return <X className="w-4 h-4 text-red-600" />;
      case 'blocked':
        return <AlertCircle className="w-4 h-4 text-orange-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const bgColor = darkMode ? '#1a1916' : '#ffffff';
  const textColor = darkMode ? '#ffffff' : '#1a1916';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #0066cc 0%, #0052a3 100%)',
        borderRadius: '8px',
        padding: '24px 32px',
        boxShadow: '0 2px 8px rgba(0, 102, 204, 0.2)',
        marginBottom: '24px',
      }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 700,
          color: 'white',
          marginBottom: '8px',
          fontFamily: 'var(--font-display)',
        }}>Test Runs</h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '0.95rem',
        }}>Execute and track your test suites</p>
      </div>

      {/* Create New Test Run */}
      {!showNewRunForm ? (
        <button
          onClick={() => setShowNewRunForm(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            backgroundColor: '#0066cc',
            color: 'white',
            borderRadius: '8px',
            border: 'none',
            fontWeight: 'bold',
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
          <Play className="w-4 h-4" />
          Create New Test Run
        </button>
      ) : (
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '24px', border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}` }}>
          <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem', color: textColor, marginBottom: '16px' }}>
            Create New Test Run
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: textColor, marginBottom: '8px' }}>
                Test Run Name *
              </label>
              <input
                type="text"
                value={newRunForm.name}
                onChange={(e) => setNewRunForm({ ...newRunForm, name: e.target.value })}
                placeholder="e.g., Release 1.2.3 Regression Tests"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`,
                  borderRadius: '6px',
                  backgroundColor: darkMode ? '#2a2925' : '#f5f5f5',
                  color: textColor,
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: textColor, marginBottom: '8px' }}>
                Environment
              </label>
              <select
                value={newRunForm.environment}
                onChange={(e) => setNewRunForm({ ...newRunForm, environment: e.target.value as 'dev' | 'staging' | 'production' })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`,
                  borderRadius: '6px',
                  backgroundColor: darkMode ? '#2a2925' : '#f5f5f5',
                  color: textColor,
                }}
              >
                <option value="dev">Development</option>
                <option value="staging">Staging</option>
                <option value="production">Production</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleCreateTestRun}
              disabled={creating}
              style={{
                padding: '8px 16px',
                backgroundColor: '#3b82f6',
                color: 'white',
                borderRadius: '6px',
                border: 'none',
                fontWeight: 'bold',
                cursor: creating ? 'not-allowed' : 'pointer',
                opacity: creating ? 0.6 : 1,
              }}
              className="hover:bg-blue-700 transition-colors"
            >
              {creating ? 'Creating...' : 'Create'}
            </button>
            <button
              onClick={() => setShowNewRunForm(false)}
              style={{
                padding: '8px 16px',
                backgroundColor: darkMode ? '#2a2925' : '#e4e2dc',
                color: textColor,
                borderRadius: '6px',
                border: 'none',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
              className="hover:opacity-80 transition-opacity"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '16px', border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}` }}>
        <select
          value={filterEnvironment}
          onChange={(e) => setFilterEnvironment(e.target.value)}
          style={{
            padding: '8px 12px',
            border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`,
            borderRadius: '6px',
            backgroundColor: darkMode ? '#2a2925' : '#f5f5f5',
            color: textColor,
          }}
        >
          <option value="">All Environments</option>
          <option value="dev">Development</option>
          <option value="staging">Staging</option>
          <option value="production">Production</option>
        </select>
      </div>

      {/* Test Runs List / Detail */}
      {!selectedRun ? (
        <div className="space-y-4">
          {loading ? (
            <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '32px', textAlign: 'center' }}>
              <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>Loading test runs...</p>
            </div>
          ) : testRuns.length === 0 ? (
            <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '32px', textAlign: 'center' }}>
              <BarChart3 className="w-8 h-8 mx-auto mb-4" style={{ color: darkMode ? '#9b9891' : '#6b6860' }} />
              <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>No test runs yet</p>
            </div>
          ) : (
            testRuns.map((run) => (
              <button
                key={run.id}
                onClick={() => setSelectedRun(run)}
                style={{
                  display: 'block',
                  width: '100%',
                  backgroundColor: bgColor,
                  border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`,
                  borderRadius: '8px',
                  padding: '16px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s',
                }}
                className="hover:border-blue-500"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '16px' }}>
                  <div>
                    <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem', color: textColor }}>{run.name}</h3>
                    <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '4px' }}>
                      {run.suiteName} • {run.environment}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '4px' }}>
                      {formatDate(run.startedAt)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <Badge variant={run.status as 'in-progress' | 'completed' | 'failed'}>
                      {run.status}
                    </Badge>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860' }}>
                      <span>{run.passedTests}</span>
                      <span>{run.failedTests}</span>
                      <span>{run.blockedTests}</span>
                    </div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 'bold', color: run.passRate >= 80 ? '#16a34a' : '#dc2626' }}>
                      {run.passRate}%
                    </div>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      ) : (
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '24px', border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}` }}>
          <button
            onClick={() => setSelectedRun(null)}
            style={{
              color: '#0066cc',
              fontWeight: 600,
              marginBottom: '16px',
              cursor: 'pointer',
              border: 'none',
              backgroundColor: 'transparent',
              fontSize: '0.95rem',
              padding: '8px 0',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = '#0052a3';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = '#0066cc';
            }}
          >
            ← Back to Test Runs
          </button>

          {/* Test Run Details */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
              <div>
                <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: textColor }}>{selectedRun.name}</h2>
                <p style={{ color: darkMode ? '#9b9891' : '#6b6860', marginTop: '4px' }}>
                  {selectedRun.suiteName} • {selectedRun.environment}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: selectedRun.passRate >= 80 ? '#16a34a' : '#dc2626' }}>
                  {selectedRun.passRate}%
                </div>
                <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860' }}>Pass Rate</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginBottom: '16px' }}>
              <div style={{ backgroundColor: darkMode ? '#2a2925' : '#f5f5f5', borderRadius: '6px', padding: '12px' }}>
                <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', fontWeight: 500 }}>Total Tests</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: textColor }}>{selectedRun.totalTests}</p>
              </div>
              <div style={{ backgroundColor: darkMode ? '#2a2925' : '#f5f5f5', borderRadius: '6px', padding: '12px' }}>
                <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', fontWeight: 500 }}>Passed</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#16a34a' }}>{selectedRun.passedTests}</p>
              </div>
              <div style={{ backgroundColor: darkMode ? '#2a2925' : '#f5f5f5', borderRadius: '6px', padding: '12px' }}>
                <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', fontWeight: 500 }}>Failed</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc2626' }}>{selectedRun.failedTests}</p>
              </div>
              <div style={{ backgroundColor: darkMode ? '#2a2925' : '#f5f5f5', borderRadius: '6px', padding: '12px' }}>
                <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', fontWeight: 500 }}>Blocked</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b' }}>{selectedRun.blockedTests}</p>
              </div>
            </div>
          </div>

          {/* Tests */}
          <div>
            <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem', color: textColor, marginBottom: '12px' }}>Test Results</h3>
            <div className="space-y-2">
              {selectedRun.tests && selectedRun.tests.length > 0 ? (
                selectedRun.tests.map((test, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      backgroundColor: darkMode ? '#2a2925' : '#f5f5f5',
                      borderRadius: '6px',
                      borderLeft: `4px solid ${
                        test.status === 'pass'
                          ? '#16a34a'
                          : test.status === 'fail'
                          ? '#dc2626'
                          : test.status === 'blocked'
                          ? '#f59e0b'
                          : '#9b9891'
                      }`,
                    }}
                  >
                    {getStatusIcon(test.status)}
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 500, color: textColor }}>{test.testName}</p>
                      <p style={{ fontSize: '0.75rem', color: darkMode ? '#9b9891' : '#6b6860' }}>
                        {test.duration}ms
                      </p>
                    </div>
                    <Badge variant={test.status === 'pass' ? 'passed' : test.status === 'fail' ? 'failed' : test.status} />
                  </div>
                ))
              ) : (
                <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>No tests recorded</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
