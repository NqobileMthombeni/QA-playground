import type { TestResult, TestSuite } from '../types';

// Mock test data
const mockTestSuites: TestSuite[] = [
  {
    id: 'SUITE-001',
    name: 'User Authentication Tests',
    totalTests: 5,
    passed: 4,
    failed: 1,
    skipped: 0,
    duration: 2345,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    results: [
      {
        id: 'TEST-001',
        testName: 'should successfully login with valid credentials',
        status: 'passed',
        duration: 523,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        assertions: [
          { description: 'login form is visible', passed: true },
          { description: 'user can enter email', passed: true },
          { description: 'user can enter password', passed: true },
          { description: 'login button is clickable', passed: true },
        ],
      },
      {
        id: 'TEST-002',
        testName: 'should show error with invalid credentials',
        status: 'failed',
        duration: 234,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        errorMessage: 'Expected error message not found',
        assertions: [
          { description: 'error message is displayed', passed: false, expected: 'Invalid credentials', actual: 'undefined' },
        ],
      },
      {
        id: 'TEST-003',
        testName: 'should redirect to dashboard after login',
        status: 'passed',
        duration: 456,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        assertions: [
          { description: 'URL changed to /dashboard', passed: true },
          { description: 'user profile is visible', passed: true },
        ],
      },
      {
        id: 'TEST-004',
        testName: 'should logout successfully',
        status: 'passed',
        duration: 345,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 'TEST-005',
        testName: 'should persist session on page reload',
        status: 'passed',
        duration: 787,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
    ],
  },
  {
    id: 'SUITE-002',
    name: 'Bug Dashboard Tests',
    totalTests: 3,
    passed: 3,
    failed: 0,
    skipped: 0,
    duration: 1234,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    results: [
      {
        id: 'TEST-006',
        testName: 'should load bug list',
        status: 'passed',
        duration: 456,
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: 'TEST-007',
        testName: 'should filter bugs by severity',
        status: 'passed',
        duration: 345,
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: 'TEST-008',
        testName: 'should create new bug',
        status: 'passed',
        duration: 433,
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
    ],
  },
];

export const testService = {
  /**
   * Get all test suites
   */
  getAllTestSuites: async (): Promise<TestSuite[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockTestSuites;
  },

  /**
   * Get a specific test suite by ID
   */
  getTestSuite: async (id: string): Promise<TestSuite | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockTestSuites.find(suite => suite.id === id) || null;
  },

  /**
   * Get test results with optional filtering
   */
  getTestResults: async (filters?: {
    status?: string;
    suiteId?: string;
  }): Promise<TestResult[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    let results: TestResult[] = [];

    if (filters?.suiteId) {
      const suite = mockTestSuites.find(s => s.id === filters.suiteId);
      results = suite?.results || [];
    } else {
      results = mockTestSuites.flatMap(suite => suite.results);
    }

    if (filters?.status) {
      results = results.filter(result => result.status === filters.status);
    }

    return results;
  },

  /**
   * Get overall test statistics
   */
  getTestStats: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));

    const allResults = mockTestSuites.flatMap(suite => suite.results);
    const passed = allResults.filter(r => r.status === 'passed').length;
    const failed = allResults.filter(r => r.status === 'failed').length;
    const skipped = allResults.filter(r => r.status === 'skipped').length;
    const total = allResults.length;

    return {
      totalSuites: mockTestSuites.length,
      totalTests: total,
      passed,
      failed,
      skipped,
      successRate: total > 0 ? Math.round((passed / total) * 100) : 0,
      lastRun: mockTestSuites[0]?.timestamp || new Date().toISOString(),
    };
  },

  /**
   * Mock Cypress test run (for demo purposes)
   */
  runCypressTests: async (testSpecPath?: string): Promise<TestSuite> => {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newSuite: TestSuite = {
      id: `SUITE-${Date.now()}`,
      name: testSpecPath || 'Mock Cypress Run',
      totalTests: 4,
      passed: 3,
      failed: 1,
      skipped: 0,
      duration: Math.floor(Math.random() * 3000) + 1000,
      timestamp: new Date().toISOString(),
      results: [
        {
          id: `TEST-${Date.now()}-1`,
          testName: 'Mock test 1',
          status: 'passed',
          duration: 234,
          timestamp: new Date().toISOString(),
        },
        {
          id: `TEST-${Date.now()}-2`,
          testName: 'Mock test 2',
          status: 'passed',
          duration: 345,
          timestamp: new Date().toISOString(),
        },
        {
          id: `TEST-${Date.now()}-3`,
          testName: 'Mock test 3',
          status: 'passed',
          duration: 456,
          timestamp: new Date().toISOString(),
        },
        {
          id: `TEST-${Date.now()}-4`,
          testName: 'Mock test 4',
          status: 'failed',
          duration: 234,
          timestamp: new Date().toISOString(),
          errorMessage: 'Element not found',
        },
      ],
    };

    return newSuite;
  },
};
