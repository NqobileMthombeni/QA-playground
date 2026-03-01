import type { Bug, StatusChange } from '../types';

// Mock data fallback for when Firebase is not configured
const mockBugs: Bug[] = [
  {
    id: 'BUG-001',
    title: 'Login button not responsive on mobile',
    description: 'The login button is not clickable on iPhone devices',
    severity: 'high',
    priority: 'p1', // High severity defaults to P1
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
    id: 'BUG-002',
    title: 'Dashboard chart not rendering data',
    description: 'The test results chart shows no data points',
    severity: 'critical',
    priority: 'p0', // Critical defaults to P0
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
    id: 'BUG-003',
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
    id: 'BUG-004',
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

// Valid status transitions
const validTransitions: Record<string, string[]> = {
  open: ['in-progress', 'reopened'],
  'in-progress': ['resolved', 'open', 'reopened'],
  resolved: ['testing', 'reopened'],
  testing: ['closed', 'reopened'],
  closed: [], // Terminal state, can't transition from closed
  reopened: ['in-progress', 'open'],
};

export const bugService = {
  /**
   * Get all bugs with optional filtering
   */
  getAllBugs: async (filters?: {
    status?: string;
    severity?: string;
    priority?: string;
    searchTerm?: string;
  }): Promise<Bug[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    let result = [...mockBugs];

    if (filters?.status) {
      result = result.filter(bug => bug.status === filters.status);
    }

    if (filters?.severity) {
      result = result.filter(bug => bug.severity === filters.severity);
    }

    if (filters?.priority) {
      result = result.filter(bug => bug.priority === filters.priority);
    }

    if (filters?.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      result = result.filter(
        bug =>
          bug.title.toLowerCase().includes(term) ||
          bug.description.toLowerCase().includes(term) ||
          bug.id.toLowerCase().includes(term)
      );
    }

    return result;
  },

  /**
   * Get a single bug by ID
   */
  getBugById: async (id: string): Promise<Bug | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockBugs.find(bug => bug.id === id) || null;
  },

  /**
   * Create a new bug
   */
  createBug: async (
    bugData: Omit<Bug, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory'>,
    currentUser: string
  ): Promise<Bug> => {
    await new Promise(resolve => setTimeout(resolve, 400));

    // Default priority based on severity
    const defaultPriority = {
      critical: 'p0',
      high: 'p1',
      medium: 'p2',
      low: 'p3',
    }[bugData.severity] as Bug['priority'];

    const newBug: Bug = {
      ...bugData,
      priority: bugData.priority || defaultPriority,
      id: `BUG-${String(mockBugs.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      statusHistory: [
        {
          status: 'open',
          changedBy: currentUser,
          changedAt: new Date().toISOString(),
          reason: 'Bug created',
        },
      ],
    };

    mockBugs.push(newBug);
    return newBug;
  },

  /**
   * Update bug status with validation
   */
  updateBugStatus: async (
    id: string,
    newStatus: Bug['status'],
    currentUser: string,
    reason?: string
  ): Promise<Bug | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const bugIndex = mockBugs.findIndex(bug => bug.id === id);
    if (bugIndex === -1) return null;

    const bug = mockBugs[bugIndex];

    // Validate transition
    if (!validTransitions[bug.status]?.includes(newStatus)) {
      throw new Error(
        `Invalid status transition: ${bug.status} → ${newStatus}. ` +
        `Valid transitions: ${validTransitions[bug.status]?.join(', ') || 'None (terminal state)'}`
      );
    }

    // Add to status history
    const statusChange: StatusChange = {
      status: newStatus,
      changedBy: currentUser,
      changedAt: new Date().toISOString(),
      reason,
    };

    bug.statusHistory.push(statusChange);
    bug.status = newStatus;
    bug.updatedAt = new Date().toISOString();

    mockBugs[bugIndex] = bug;
    return bug;
  },

  /**
   * Update an existing bug
   */
  updateBug: async (id: string, updates: Partial<Bug>): Promise<Bug | null> => {
    await new Promise(resolve => setTimeout(resolve, 400));

    const bugIndex = mockBugs.findIndex(bug => bug.id === id);
    if (bugIndex === -1) return null;

    mockBugs[bugIndex] = {
      ...mockBugs[bugIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return mockBugs[bugIndex];
  },

  /**
   * Delete a bug
   */
  deleteBug: async (id: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const index = mockBugs.findIndex(bug => bug.id === id);
    if (index === -1) return false;

    mockBugs.splice(index, 1);
    return true;
  },

  /**
   * Get bug statistics
   */
  getBugStats: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));

    return {
      total: mockBugs.length,
      byStatus: {
        open: mockBugs.filter(b => b.status === 'open').length,
        inProgress: mockBugs.filter(b => b.status === 'in-progress').length,
        resolved: mockBugs.filter(b => b.status === 'resolved').length,
        testing: mockBugs.filter(b => b.status === 'testing').length,
        closed: mockBugs.filter(b => b.status === 'closed').length,
        reopened: mockBugs.filter(b => b.status === 'reopened').length,
      },
      byPriority: {
        p0: mockBugs.filter(b => b.priority === 'p0').length,
        p1: mockBugs.filter(b => b.priority === 'p1').length,
        p2: mockBugs.filter(b => b.priority === 'p2').length,
        p3: mockBugs.filter(b => b.priority === 'p3').length,
      },
      bySeverity: {
        critical: mockBugs.filter(b => b.severity === 'critical').length,
        high: mockBugs.filter(b => b.severity === 'high').length,
        medium: mockBugs.filter(b => b.severity === 'medium').length,
        low: mockBugs.filter(b => b.severity === 'low').length,
      },
    };
  },

  /**
   * Check if status transition is valid
   */
  isValidTransition: (currentStatus: string, newStatus: string): boolean => {
    return validTransitions[currentStatus]?.includes(newStatus) ?? false;
  },

  /**
   * Get valid next statuses for a given status
   */
  getValidTransitions: (status: string): string[] => {
    return validTransitions[status] || [];
  },
};
