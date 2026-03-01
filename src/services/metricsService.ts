import type { Bug } from '../types';

/**
 * Metrics Service - Handles all QA metrics calculations
 * These are critical calculations that must be accurate
 */

/**
 * Calculate Test Pass Rate
 * Formula: (Passing Tests / Total Tests) × 100
 * @param passingTests Number of tests that passed
 * @param totalTests Total number of tests
 * @returns Pass rate as percentage (0-100)
 */
export function calculateTestPassRate(passingTests: number, totalTests: number): number {
  if (totalTests === 0) return 0; // Edge case: no tests
  return Math.round((passingTests / totalTests) * 100);
}

/**
 * Calculate Mean Time To Repair (MTTR)
 * Formula: Sum of all (resolution_date - report_date) / total bugs closed
 * @param bugs Array of bugs with createdAt and optional closedAt
 * @returns Average days to fix bugs
 */
export function calculateMTTR(
  bugs: Array<{ createdAt: string; closedAt?: string }>
): number {
  // Filter only closed bugs
  const closedBugs = bugs.filter(b => b.closedAt);

  if (closedBugs.length === 0) return 0; // Edge case: no closed bugs

  const totalDays = closedBugs.reduce((sum, bug) => {
    const created = new Date(bug.createdAt).getTime();
    const closed = new Date(bug.closedAt!).getTime();
    const daysToFix = (closed - created) / (1000 * 60 * 60 * 24); // Convert ms to days
    return sum + daysToFix;
  }, 0);

  const averageDays = totalDays / closedBugs.length;
  return Math.round(averageDays * 10) / 10; // Round to 1 decimal place
}

/**
 * Calculate Defect Density
 * Formula: (Total Bugs Found / Lines of Code) × 1000
 * @param totalBugs Total number of bugs found
 * @param linesOfCode Estimated lines of code in project
 * @returns Bugs per 1000 lines of code
 */
export function calculateDefectDensity(totalBugs: number, linesOfCode: number): number {
  if (linesOfCode === 0) return 0; // Edge case: no code
  return Math.round((totalBugs / linesOfCode) * 1000 * 10) / 10; // Round to 1 decimal
}

/**
 * Calculate Defect Leakage Rate
 * Formula: (Bugs found in production / Bugs found in QA) × 100
 * @param productionBugs Bugs discovered after release
 * @param qaBugs Bugs found during QA testing
 * @returns Percentage of bugs we missed
 */
export function calculateDefectLeakageRate(productionBugs: number, qaBugs: number): number {
  if (qaBugs === 0) return 0; // Edge case: no QA tests
  return Math.round((productionBugs / qaBugs) * 100 * 10) / 10;
}

/**
 * Calculate Reopened Bug Rate
 * Formula: (Bugs reopened after fix / Total bugs closed) × 100
 * @param reopenedBugs Number of bugs that were reopened
 * @param closedBugs Total number of bugs closed
 * @returns Percentage of bugs that resurfaced
 */
export function calculateReopenedRate(reopenedBugs: number, closedBugs: number): number {
  if (closedBugs === 0) return 0; // Edge case: no closed bugs
  return Math.round((reopenedBugs / closedBugs) * 100);
}

/**
 * Calculate Test Coverage
 * Formula: (Number of tested features / Total features) × 100
 * @param testedFeatures Features with test cases
 * @param totalFeatures Total features in application
 * @returns Test coverage percentage
 */
export function calculateTestCoverage(testedFeatures: number, totalFeatures: number): number {
  if (totalFeatures === 0) return 0;
  return Math.round((testedFeatures / totalFeatures) * 100);
}

/**
 * Calculate Bug Fix Rate (bugs fixed per day)
 * @param closedBugs Number of closed bugs
 * @param daysInPeriod Number of days in the period
 * @returns Bugs fixed per day
 */
export function calculateBugFixRate(closedBugs: number, daysInPeriod: number): number {
  if (daysInPeriod === 0) return 0;
  return Math.round((closedBugs / daysInPeriod) * 10) / 10;
}

/**
 * Calculate Bug Escape Rate (what % of bugs made it to production)
 * @param escapeCount Bugs found in production
 * @param totalDetected Total bugs detected in any phase
 * @returns Escape rate as percentage
 */
export function calculateEscapeRate(escapeCount: number, totalDetected: number): number {
  if (totalDetected === 0) return 0;
  return Math.round((escapeCount / totalDetected) * 100);
}

/**
 * Get bug age in days
 * @param createdAt Bug creation date
 * @returns Age in days (rounded)
 */
export function getBugAge(createdAt: string): number {
  const created = new Date(createdAt).getTime();
  const now = new Date().getTime();
  const ageInDays = (now - created) / (1000 * 60 * 60 * 24);
  return Math.round(ageInDays);
}

/**
 * Categorize bugs by age (for trend analysis)
 * @param bugs Array of bugs
 * @returns Object with counts by age category
 */
export function categorizeBugsByAge(bugs: Bug[]) {
  const now = new Date().getTime();
  
  return {
    lessThanDay: bugs.filter(b => {
      const age = (now - new Date(b.createdAt).getTime()) / (1000 * 60 * 60);
      return age < 24;
    }).length,
    oneToSevenDays: bugs.filter(b => {
      const age = (now - new Date(b.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      return age >= 1 && age <= 7;
    }).length,
    oneToFourWeeks: bugs.filter(b => {
      const age = (now - new Date(b.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      return age > 7 && age <= 28;
    }).length,
    moreThanFourWeeks: bugs.filter(b => {
      const age = (now - new Date(b.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      return age > 28;
    }).length,
  };
}

/**
 * Get severity distribution with percentages
 */
export function getSeverityDistribution(bugs: Bug[]) {
  const total = bugs.length;
  if (total === 0) return { critical: 0, high: 0, medium: 0, low: 0 };

  return {
    critical: Math.round((bugs.filter(b => b.severity === 'critical').length / total) * 100),
    high: Math.round((bugs.filter(b => b.severity === 'high').length / total) * 100),
    medium: Math.round((bugs.filter(b => b.severity === 'medium').length / total) * 100),
    low: Math.round((bugs.filter(b => b.severity === 'low').length / total) * 100),
  };
}

/**
 * Calculate bugs by priority
 */
export function getBugsByPriority(bugs: Bug[]) {
  return {
    p0: bugs.filter(b => b.priority === 'p0').length,
    p1: bugs.filter(b => b.priority === 'p1').length,
    p2: bugs.filter(b => b.priority === 'p2').length,
    p3: bugs.filter(b => b.priority === 'p3').length,
  };
}

/**
 * Calculate bugs by status
 */
export function getBugsByStatus(bugs: Bug[]) {
  return {
    open: bugs.filter(b => b.status === 'open').length,
    inProgress: bugs.filter(b => b.status === 'in-progress').length,
    resolved: bugs.filter(b => b.status === 'resolved').length,
    testing: bugs.filter(b => b.status === 'testing').length,
    closed: bugs.filter(b => b.status === 'closed').length,
    reopened: bugs.filter(b => b.status === 'reopened').length,
  };
}

/**
 * Calculate average time in each status
 */
export function getAverageTimePerStatus(
  bugs: Array<Bug & { statusHistory: Array<any> }>
) {
  const statusTimes: Record<string, number[]> = {};

  bugs.forEach(bug => {
    const history = bug.statusHistory;
    for (let i = 0; i < history.length - 1; i++) {
      const current = new Date(history[i].changedAt).getTime();
      const next = new Date(history[i + 1].changedAt).getTime();
      const timeDays = (next - current) / (1000 * 60 * 60 * 24);

      const status = history[i].status;
      if (!statusTimes[status]) statusTimes[status] = [];
      statusTimes[status].push(timeDays);
    }
  });

  // Calculate averages
  const averages: Record<string, number> = {};
  Object.entries(statusTimes).forEach(([status, times]) => {
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    averages[status] = Math.round(avg * 10) / 10;
  });

  return averages;
}

/**
 * Trending helper: Compare two periods
 */
export function calculateTrend(current: number, previous: number): { change: number; percent: number } {
  const change = current - previous;
  const percent = previous === 0 ? 0 : Math.round((change / previous) * 100);
  return { change, percent };
}
