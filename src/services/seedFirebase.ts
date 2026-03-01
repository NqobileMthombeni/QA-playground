import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import type { Bug, TestRun } from '../types';

/**
 * Seed data for Firebase
 * Run this once to populate Firebase with initial data
 * 
 * This gives you realistic sample data to work with
 */

const seedBugs: Omit<Bug, 'id'>[] = [
  {
    title: 'Login button not responsive on mobile',
    description: 'The login button is not clickable on iPhone devices',
    severity: 'high',
    priority: 'p1',
    status: 'open',
    assignee: undefined,
    createdBy: 'nqobile.mthombeni',
    createdAt: '2026-02-20T10:30:00Z',
    updatedAt: '2026-02-20T10:30:00Z',
    statusHistory: [
      {
        status: 'open',
        changedBy: 'system',
        changedAt: '2026-02-20T10:30:00Z',
        reason: 'Bug created',
      },
    ],
    stepsToReproduce: '1. Open app on iPhone\n2. Navigate to login\n3. Try clicking login button',
    expectedBehavior: 'Button should be clickable and navigate to login page',
    actualBehavior: 'Button does not respond to taps',
    linkedTestIds: ['TEST-005', 'TEST-006'],
  },
  {
    title: 'Dashboard chart not rendering data',
    description: 'The test results chart shows no data points',
    severity: 'critical',
    priority: 'p0',
    status: 'in-progress',
    assignee: 'Sarah Johnson',
    createdBy: 'qa.lead',
    createdAt: '2026-02-18T14:20:00Z',
    updatedAt: '2026-02-25T09:15:00Z',
    statusHistory: [
      {
        status: 'open',
        changedBy: 'system',
        changedAt: '2026-02-18T14:20:00Z',
        reason: 'Bug created',
      },
      {
        status: 'in-progress',
        changedBy: 'qa.lead',
        changedAt: '2026-02-21T10:00:00Z',
        reason: 'Assigned to Sarah for investigation',
      },
    ],
    stepsToReproduce: '1. Navigate to dashboard\n2. Check chart area',
    expectedBehavior: 'Chart should display test result data',
    actualBehavior: 'Chart is empty with no data visualization',
    linkedTestIds: ['TEST-001', 'TEST-002'],
  },
  {
    title: 'API timeout on slow networks',
    description: 'API requests timeout after 5 seconds on 3G connections',
    severity: 'medium',
    priority: 'p2',
    status: 'resolved',
    assignee: 'Mike Chen',
    createdBy: 'qa.tester',
    createdAt: '2026-02-15T11:00:00Z',
    updatedAt: '2026-02-22T16:45:00Z',
    statusHistory: [
      {
        status: 'open',
        changedBy: 'system',
        changedAt: '2026-02-15T11:00:00Z',
        reason: 'Bug created',
      },
      {
        status: 'in-progress',
        changedBy: 'qa.lead',
        changedAt: '2026-02-16T09:30:00Z',
      },
      {
        status: 'resolved',
        changedBy: 'dev.mike',
        changedAt: '2026-02-22T14:20:00Z',
        reason: 'Increased timeout to 15 seconds',
      },
    ],
    linkedTestIds: ['TEST-003'],
  },
  {
    title: 'Typo in error message',
    description: 'Error message says "unkown error" instead of "unknown error"',
    severity: 'low',
    priority: 'p3',
    status: 'closed',
    assignee: 'Mike Chen',
    createdBy: 'qa.tester',
    createdAt: '2026-02-10T08:00:00Z',
    updatedAt: '2026-02-24T15:30:00Z',
    statusHistory: [
      {
        status: 'open',
        changedBy: 'system',
        changedAt: '2026-02-10T08:00:00Z',
      },
      {
        status: 'in-progress',
        changedBy: 'qa.lead',
        changedAt: '2026-02-11T10:00:00Z',
      },
      {
        status: 'resolved',
        changedBy: 'dev.mike',
        changedAt: '2026-02-23T11:45:00Z',
        reason: 'Fixed typo',
      },
      {
        status: 'testing',
        changedBy: 'nqobile.mthombeni',
        changedAt: '2026-02-24T14:00:00Z',
        reason: 'Verifying fix in staging',
      },
      {
        status: 'closed',
        changedBy: 'nqobile.mthombeni',
        changedAt: '2026-02-24T15:30:00Z',
        reason: 'Verified - fix works correctly',
      },
    ],
    linkedTestIds: [],
  },
];

const seedTestRuns: Omit<TestRun, 'id'>[] = [
  {
    name: 'Login Feature Tests - Build 1.2.3',
    suiteId: 'SUITE-001',
    suiteName: 'User Authentication',
    environment: 'staging',
    status: 'completed',
    tests: [
      { testId: 'TEST-001', testName: 'Valid login', status: 'pass', duration: 245, runAt: '2026-02-25T10:01:00Z' },
      { testId: 'TEST-002', testName: 'Invalid password', status: 'pass', duration: 189, runAt: '2026-02-25T10:02:00Z' },
      { testId: 'TEST-003', testName: 'Account lockout', status: 'fail', duration: 320, error: 'Timeout after 5 seconds', runAt: '2026-02-25T10:03:00Z' },
      { testId: 'TEST-004', testName: 'Password reset', status: 'pass', duration: 156, runAt: '2026-02-25T10:04:00Z' },
      { testId: 'TEST-005', testName: '2FA verification', status: 'blocked', duration: 0, error: '2FA service not deployed', runAt: '2026-02-25T10:05:00Z' },
    ],
    totalTests: 5,
    passedTests: 3,
    failedTests: 1,
    blockedTests: 1,
    skippedTests: 0,
    passRate: 60,
    startedAt: '2026-02-25T10:00:00Z',
    completedAt: '2026-02-25T10:06:00Z',
    executedBy: 'qa.engineer',
  },
  {
    name: 'Dashboard Tests - Build 1.2.2',
    suiteId: 'SUITE-002',
    suiteName: 'Analytics Dashboard',
    environment: 'dev',
    status: 'completed',
    tests: [
      { testId: 'TEST-006', testName: 'Chart rendering', status: 'pass', duration: 312, runAt: '2026-02-24T14:31:00Z' },
      { testId: 'TEST-007', testName: 'Metric calculations', status: 'pass', duration: 289, runAt: '2026-02-24T14:32:00Z' },
      { testId: 'TEST-008', testName: 'Export functionality', status: 'pass', duration: 267, runAt: '2026-02-24T14:33:00Z' },
    ],
    totalTests: 3,
    passedTests: 3,
    failedTests: 0,
    blockedTests: 0,
    skippedTests: 0,
    passRate: 100,
    startedAt: '2026-02-24T14:30:00Z',
    completedAt: '2026-02-24T14:34:00Z',
    executedBy: 'qa.engineer',
  },
];

/**
 * Initialize Firestore with seed data
 * This runs once when the app detects empty Firestore
 */
export async function seedFirebaseIfEmpty(): Promise<void> {
  try {
    // Check if bugs collection exists and has data
    const bugsRef = collection(db, 'bugs');
    const bugsSnapshot = await getDocs(bugsRef);

    // If bugs already exist, don't seed again
    if (bugsSnapshot.size > 0) {
      console.log('Firestore already initialized, skipping seed');
      return;
    }

    console.log('Initializing Firestore with sample data...');

    // Add seed bugs
    for (let i = 0; i < seedBugs.length; i++) {
      const bugId = `BUG-${String(i + 1).padStart(3, '0')}`;
      await setDoc(doc(db, 'bugs', bugId), {
        ...seedBugs[i],
        id: bugId,
      });
      console.log(`Added ${bugId}`);
    }

    // Add seed test runs
    for (let i = 0; i < seedTestRuns.length; i++) {
      const runId = `RUN-${String(i + 1).padStart(4, '0')}`;
      await setDoc(doc(db, 'testRuns', runId), {
        ...seedTestRuns[i],
        id: runId,
      });
      console.log(`Added test run ${runId}`);
    }

    console.log('Firestore initialized successfully');
    console.log(`Created ${seedBugs.length} bugs and ${seedTestRuns.length} test runs`);
  } catch (error) {
    console.error('Error initializing Firestore:', error);
    // Don't throw - let app continue even if seed fails
  }
}
