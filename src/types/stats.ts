export interface BugStats {
  total: number;
  byStatus: {
    open: number;
    inProgress: number;
    resolved: number;
    testing: number;
    closed: number;
    reopened: number;
  };
  byPriority: {
    p0: number;
    p1: number;
    p2: number;
    p3: number;
  };
  bySeverity: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  avgResolutionTime?: number;
  criticalBugsCount?: number;
}

export interface TestStats {
  totalSuites: number;
  totalTests: number;
  passed: number;
  failed: number;
  skipped: number;
  successRate: number;
  lastRun: string;
}
