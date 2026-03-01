import { useState, useEffect } from 'react';
import { Play, CheckCircle, XCircle, Clock, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import type { TestSuite, TestResult } from '../types';
import { testService } from '../services/testService';
import { Badge } from '../components/Badge';
import { formatDate, formatDuration } from '../utils/formatters';

export const TestResults: React.FC = () => {
  const [testSuites, setTestSuites] = useState<TestSuite[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedSuite, setExpandedSuite] = useState<string | null>(null);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const loadTestData = async () => {
      try {
        const [suites, testStats] = await Promise.all([
          testService.getAllTestSuites(),
          testService.getTestStats(),
        ]);
        setTestSuites(suites);
        setStats(testStats);
      } catch (error) {
        console.error('Error loading test data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTestData();
  }, []);

  const handleRunTests = async () => {
    setLoading(true);
    try {
      const newSuite = await testService.runCypressTests();
      setTestSuites([newSuite, ...testSuites]);
      const updatedStats = await testService.getTestStats();
      setStats(updatedStats);
    } catch (error) {
      console.error('Error running tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'skipped':
        return <XCircle className="w-5 h-5 text-gray-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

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
        }}>Test Results</h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '0.95rem',
        }}>Cypress & Automation Testing Results Dashboard</p>
      </div>

      {/* Test Statistics */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-blue-600 font-medium mb-1">Total Tests</p>
            <p className="text-3xl font-bold text-blue-900">{stats.totalTests}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <p className="text-sm text-green-600 font-medium mb-1">Passed</p>
            <p className="text-3xl font-bold text-green-900">{stats.passed}</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <p className="text-sm text-red-600 font-medium mb-1">Failed</p>
            <p className="text-3xl font-bold text-red-900">{stats.failed}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <p className="text-sm text-yellow-600 font-medium mb-1">Pass Rate</p>
            <p className="text-3xl font-bold text-yellow-900">{stats.successRate}%</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={handleRunTests}
          disabled={loading}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors font-medium flex items-center gap-2"
        >
          <Play className="w-4 h-4" />
          {loading ? 'Running...' : 'Run Tests'}
        </button>
        <button className="px-6 py-3 bg-[#0066cc] text-white rounded-lg hover:bg-[#0052a3] transition-colors font-medium flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {/* Test Suites */}
      {loading && testSuites.length === 0 ? (
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="text-center py-4 text-gray-500 mb-4">Loading...</div>
            <p className="text-gray-600">Loading test results...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {testSuites.map(suite => (
            <div key={suite.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              {/* Suite Header */}
              <button
                onClick={() =>
                  setExpandedSuite(expandedSuite === suite.id ? null : suite.id)
                }
                className="w-full p-6 hover:bg-gray-50 transition-colors text-left flex items-center justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg font-semibold text-gray-900">{suite.name}</span>
                    <Badge
                      label={`${suite.passed}/${suite.totalTests}`}
                      variant={suite.failed === 0 ? 'passed' : 'failed'}
                    />
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>{formatDate(suite.timestamp)}</span>
                    <span>{formatDuration(suite.duration)}</span>
                  </div>
                </div>
                <div className="ml-4 text-2xl">
                  {expandedSuite === suite.id ? (
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  )}
                </div>
              </button>

              {/* Test Results (Expandable) */}
              {expandedSuite === suite.id && (
                <div className="bg-gray-50 border-t border-gray-200 p-6 space-y-3">
                  {suite.results.map((result: TestResult) => (
                    <div
                      key={result.id}
                      className="bg-white rounded-lg p-4 border border-gray-200"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">
                            {getStatusIcon(result.status)}
                          </span>
                          <div>
                            <p className="font-medium text-gray-900">
                              {result.testName}
                            </p>
                            <p className="text-sm text-gray-600">
                              Duration: {formatDuration(result.duration)}
                            </p>
                          </div>
                        </div>
                        <Badge label={result.status} variant={result.status as 'passed' | 'failed' | 'pending' | 'skipped'} />
                      </div>

                      {result.errorMessage && (
                        <div className="mt-3 p-3 bg-red-50 rounded border border-red-200 text-sm text-red-800">
                          <p className="font-medium">Error:</p>
                          <p>{result.errorMessage}</p>
                        </div>
                      )}

                      {result.assertions && result.assertions.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <p className="text-sm font-medium text-gray-700">
                            Assertions:
                          </p>
                          {result.assertions.map(
                            (assertion, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-sm text-gray-600 ml-4"
                              >
                                <span>
                                  {assertion.passed ? 'Pass' : 'Fail'}
                                </span>
                                <span>{assertion.description}</span>
                                {!assertion.passed && (
                                  <span className="text-red-600">
                                    Expected: {assertion.expected}, Got:
                                    {assertion.actual}
                                  </span>
                                )}
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Integration Info */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <h3 className="font-bold text-blue-900 mb-3">Test Integration</h3>
        <p className="text-blue-800 text-sm mb-3">
          This dashboard integrates with Cypress for end-to-end testing and can be extended to include Postman API tests.
        </p>
        <div className="space-y-2 text-sm text-blue-800">
          <p>
            <strong>Cypress:</strong> Automated UI testing and E2E workflows
          </p>
          <p>
            <strong>Postman:</strong> API testing and integration testing
          </p>
          <p>
            <strong>CI/CD:</strong> Integrate with GitHub Actions, Jenkins, or your favorite tool
          </p>
        </div>
      </div>
    </div>
  );
};
