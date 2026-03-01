/**
 * Type definitions for QA Playground
 */

// Status history tracking for bugs
export interface StatusChange {
  status: 'open' | 'in-progress' | 'resolved' | 'testing' | 'closed' | 'reopened';
  changedBy: string;
  changedAt: string;
  reason?: string;
}

export interface Bug {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  priority: 'p0' | 'p1' | 'p2' | 'p3'; // P0=ASAP, P1=This sprint, P2=Next sprint, P3=Backlog
  status: 'open' | 'in-progress' | 'resolved' | 'testing' | 'closed' | 'reopened';
  assignee?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  statusHistory: StatusChange[]; // Track all status changes
  stepsToReproduce?: string;
  expectedBehavior?: string;
  actualBehavior?: string;
  attachments?: string[];
  linkedTestIds?: string[]; // Tests that verify this bug
}

export interface TestResult {
  id: string;
  testName: string;
  status: 'passed' | 'failed' | 'pending' | 'skipped';
  duration: number;
  timestamp: string;
  errorMessage?: string;
  assertions?: Assertion[];
}

export interface Assertion {
  description: string;
  passed: boolean;
  actual?: string;
  expected?: string;
}

export interface TestSuite {
  id: string;
  name: string;
  totalTests: number;
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
  timestamp: string;
  results: TestResult[];
}

// Test Run: A single execution of tests
export interface TestRun {
  id: string;
  name: string;
  suiteId: string;
  suiteName: string;
  environment: 'dev' | 'staging' | 'production';
  status: 'in-progress' | 'completed' | 'failed';
  tests: Array<{
    testId: string;
    testName: string;
    status: 'pass' | 'fail' | 'blocked' | 'skipped';
    duration: number;
    error?: string;
    runAt: string;
  }>;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  blockedTests: number;
  skippedTests: number;
  passRate: number; // percentage
  startedAt: string;
  completedAt?: string;
  executedBy: string;
  notes?: string;
}

export interface DashboardStats {
  totalBugs: number;
  openBugs: number;
  closedBugs: number;
  criticalBugs: number;
  testsPassed: number;
  testsFailed: number;
  testSuccess: number;
}
