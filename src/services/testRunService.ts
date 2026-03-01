import type { TestRun } from '../types';

// Mock test run data
const mockTestRuns: TestRun[] = [
  {
    id: 'TR-2026-0228-001',
    name: 'Login Feature Tests - Build 1.2.3',
    suiteId: 'SUITE-001',
    suiteName: 'Login Feature Tests',
    environment: 'staging',
    status: 'completed',
    tests: [
      {
        testId: 'TEST-001',
        testName: 'User can login with valid credentials',
        status: 'pass',
        duration: 1200,
        runAt: '2026-02-28T08:15:30Z',
      },
      {
        testId: 'TEST-002',
        testName: 'User sees error with invalid password',
        status: 'pass',
        duration: 980,
        runAt: '2026-02-28T08:16:45Z',
      },
      {
        testId: 'TEST-003',
        testName: 'Login form validates empty email',
        status: 'pass',
        duration: 750,
        runAt: '2026-02-28T08:17:30Z',
      },
      {
        testId: 'TEST-004',
        testName: 'Session persists on page reload',
        status: 'fail',
        duration: 2100,
        error: 'Session lost after reload',
        runAt: '2026-02-28T08:18:15Z',
      },
      {
        testId: 'TEST-005',
        testName: 'Mobile: Login button is clickable',
        status: 'fail',
        duration: 1800,
        error: 'Button not responding on iOS',
        runAt: '2026-02-28T08:19:00Z',
      },
    ],
    totalTests: 5,
    passedTests: 3,
    failedTests: 2,
    blockedTests: 0,
    skippedTests: 0,
    passRate: 60,
    startedAt: '2026-02-28T08:15:00Z',
    completedAt: '2026-02-28T08:20:30Z',
    executedBy: 'nqobile.mthombeni',
    notes: 'Found 2 critical issues blocking login on mobile',
  },
  {
    id: 'TR-2026-0227-001',
    name: 'Dashboard Feature Tests - Build 1.2.2',
    suiteId: 'SUITE-002',
    suiteName: 'Dashboard Feature Tests',
    environment: 'staging',
    status: 'completed',
    tests: [
      {
        testId: 'TEST-010',
        testName: 'Dashboard loads successfully',
        status: 'pass',
        duration: 1500,
        runAt: '2026-02-27T14:00:00Z',
      },
      {
        testId: 'TEST-011',
        testName: 'Charts render with data',
        status: 'fail',
        duration: 3000,
        error: 'Chart component not rendering',
        runAt: '2026-02-27T14:01:30Z',
      },
      {
        testId: 'TEST-012',
        testName: 'Filters work correctly',
        status: 'pass',
        duration: 2200,
        runAt: '2026-02-27T14:04:30Z',
      },
      {
        testId: 'TEST-013',
        testName: 'Export to PDF works',
        status: 'pass',
        duration: 1800,
        runAt: '2026-02-27T14:06:30Z',
      },
    ],
    totalTests: 4,
    passedTests: 3,
    failedTests: 1,
    blockedTests: 0,
    skippedTests: 0,
    passRate: 75,
    startedAt: '2026-02-27T13:59:00Z',
    completedAt: '2026-02-27T14:08:00Z',
    executedBy: 'qa.tester2',
    notes: 'Chart rendering issue matches BUG-002',
  },
  {
    id: 'TR-2026-0226-001',
    name: 'API Tests - Build 1.2.1',
    suiteId: 'SUITE-003',
    suiteName: 'API Integration Tests',
    environment: 'dev',
    status: 'completed',
    tests: [
      {
        testId: 'TEST-020',
        testName: 'GET /api/bugs returns all bugs',
        status: 'pass',
        duration: 450,
        runAt: '2026-02-26T10:30:00Z',
      },
      {
        testId: 'TEST-021',
        testName: 'POST /api/bugs creates new bug',
        status: 'pass',
        duration: 520,
        runAt: '2026-02-26T10:31:00Z',
      },
      {
        testId: 'TEST-022',
        testName: 'PUT /api/bugs/:id updates bug',
        status: 'pass',
        duration: 480,
        runAt: '2026-02-26T10:32:00Z',
      },
      {
        testId: 'TEST-023',
        testName: 'DELETE /api/bugs/:id removes bug',
        status: 'pass',
        duration: 410,
        runAt: '2026-02-26T10:33:00Z',
      },
      {
        testId: 'TEST-024',
        testName: 'Slow networks: API timeout handled',
        status: 'pass',
        duration: 2000,
        runAt: '2026-02-26T10:35:00Z',
      },
    ],
    totalTests: 5,
    passedTests: 5,
    failedTests: 0,
    blockedTests: 0,
    skippedTests: 0,
    passRate: 100,
    startedAt: '2026-02-26T10:29:00Z',
    completedAt: '2026-02-26T10:36:00Z',
    executedBy: 'qa.automation',
    notes: 'All API tests passing - green light for merge',
  },
];

export const testRunService = {
  /**
   * Get all test runs
   */
  getAllTestRuns: async (filters?: {
    environment?: string;
    status?: string;
  }): Promise<TestRun[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    let result = [...mockTestRuns];

    if (filters?.environment) {
      result = result.filter(run => run.environment === filters.environment);
    }

    if (filters?.status) {
      result = result.filter(run => run.status === filters.status);
    }

    return result;
  },

  /**
   * Get a single test run
   */
  getTestRunById: async (id: string): Promise<TestRun | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockTestRuns.find(run => run.id === id) || null;
  },

  /**
   * Create a new test run
   */
  createTestRun: async (
    testRunData: Omit<TestRun, 'id' | 'startedAt' | 'completedAt' | 'tests'>,
    currentUser: string
  ): Promise<TestRun> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const newTestRun: TestRun = {
      ...testRunData,
      id: `TR-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${String(mockTestRuns.length + 1).padStart(3, '0')}`,
      tests: [],
      startedAt: new Date().toISOString(),
      executedBy: currentUser,
    };

    mockTestRuns.push(newTestRun);
    return newTestRun;
  },

  /**
   * Execute a test within a test run
   */
  executeTest: async (
    testRunId: string,
    testId: string,
    testName: string,
    status: 'pass' | 'fail' | 'blocked' | 'skipped',
    duration: number,
    error?: string
  ): Promise<TestRun | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));

    const runIndex = mockTestRuns.findIndex(run => run.id === testRunId);
    if (runIndex === -1) return null;

    const testRun = mockTestRuns[runIndex];

    // Check if test already exists
    const existingTest = testRun.tests.find(t => t.testId === testId);
    if (existingTest) {
      // Update existing test
      Object.assign(existingTest, { status, duration, error, runAt: new Date().toISOString() });
    } else {
      // Add new test result
      testRun.tests.push({
        testId,
        testName,
        status,
        duration,
        error,
        runAt: new Date().toISOString(),
      });
    }

    // Recalculate metrics
    updateTestRunMetrics(testRun);
    mockTestRuns[runIndex] = testRun;
    return testRun;
  },

  /**
   * Complete a test run
   */
  completeTestRun: async (testRunId: string): Promise<TestRun | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));

    const run = mockTestRuns.find(r => r.id === testRunId);
    if (run) {
      run.status = 'completed';
      run.completedAt = new Date().toISOString();
    }

    return run || null;
  },

  /**
   * Get test run statistics
   */
  getTestRunStats: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));

    const completedRuns = mockTestRuns.filter(r => r.status === 'completed');
    const totalTestsExecuted = completedRuns.reduce((sum, run) => sum + run.totalTests, 0);
    const totalTestsPassed = completedRuns.reduce((sum, run) => sum + run.passedTests, 0);
    const totalTestsFailed = completedRuns.reduce((sum, run) => sum + run.failedTests, 0);
    const avgPassRate =
      completedRuns.length > 0
        ? Math.round(completedRuns.reduce((sum, run) => sum + run.passRate, 0) / completedRuns.length)
        : 0;

    return {
      totalTestRuns: mockTestRuns.length,
      completedRuns: completedRuns.length,
      inProgressRuns: mockTestRuns.filter(r => r.status === 'in-progress').length,
      totalTestsExecuted,
      totalTestsPassed,
      totalTestsFailed,
      averagePassRate: avgPassRate,
    };
  },

  /**
   * Get recent test runs (last 5)
   */
  getRecentTestRuns: async (limit: number = 5): Promise<TestRun[]> => {
    await new Promise(resolve => setTimeout(resolve, 150));
    return mockTestRuns.slice(0, limit);
  },
};

/**
 * Helper function to update test run metrics
 */
function updateTestRunMetrics(testRun: TestRun) {
  testRun.passedTests = testRun.tests.filter(t => t.status === 'pass').length;
  testRun.failedTests = testRun.tests.filter(t => t.status === 'fail').length;
  testRun.blockedTests = testRun.tests.filter(t => t.status === 'blocked').length;
  testRun.skippedTests = testRun.tests.filter(t => t.status === 'skipped').length;
  testRun.totalTests = testRun.tests.length;

  if (testRun.totalTests > 0) {
    testRun.passRate = Math.round((testRun.passedTests / testRun.totalTests) * 100);
  }
}
