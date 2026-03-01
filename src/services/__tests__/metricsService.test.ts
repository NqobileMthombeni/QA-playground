import {
  calculateTestPassRate,
  calculateMTTR,
  calculateDefectDensity,
  calculateDefectLeakageRate,
  calculateReopenedRate,
  calculateTestCoverage,
  calculateBugFixRate,
  calculateEscapeRate,
} from '../metricsService';

describe('Metrics Service - Unit Tests', () => {
  /**
   * Test Pass Rate Calculations
   */
  describe('calculateTestPassRate', () => {
    it('calculates correct pass rate with normal data', () => {
      const result = calculateTestPassRate(405, 450);
      expect(result).toBe(90);
    });

    it('returns 100 when all tests pass', () => {
      const result = calculateTestPassRate(100, 100);
      expect(result).toBe(100);
    });

    it('returns 0 when no tests pass', () => {
      const result = calculateTestPassRate(0, 100);
      expect(result).toBe(0);
    });

    it('handles edge case: 0 total tests', () => {
      const result = calculateTestPassRate(0, 0);
      expect(result).toBe(0); // Should not crash, should return 0
    });

    it('handles partial pass with rounding', () => {
      const result = calculateTestPassRate(1, 3); // 33.33% should round to 33
      expect(result).toBe(33);
    });
  });

  /**
   * Mean Time To Repair (MTTR) Calculations
   */
  describe('calculateMTTR', () => {
    it('calculates correct MTTR with typical data', () => {
      const bugs = [
        { createdAt: '2026-02-20T00:00:00Z', closedAt: '2026-02-22T00:00:00Z' }, // 2 days
        { createdAt: '2026-02-20T00:00:00Z', closedAt: '2026-02-23T00:00:00Z' }, // 3 days
      ];
      const result = calculateMTTR(bugs);
      expect(result).toBe(2.5);
    });

    it('returns 0 when no bugs are closed', () => {
      const bugs = [
        { createdAt: '2026-02-20T00:00:00Z' }, // No closedAt
      ];
      const result = calculateMTTR(bugs);
      expect(result).toBe(0);
    });

    it('returns 0 when array is empty', () => {
      const result = calculateMTTR([]);
      expect(result).toBe(0);
    });

    it('handles single bug', () => {
      const bugs = [
        { createdAt: '2026-02-20T00:00:00Z', closedAt: '2026-02-25T00:00:00Z' }, // 5 days
      ];
      const result = calculateMTTR(bugs);
      expect(result).toBe(5);
    });

    it('ignores unclosed bugs when calculating average', () => {
      const bugs = [
        { createdAt: '2026-02-20T00:00:00Z', closedAt: '2026-02-22T00:00:00Z' }, // 2 days
        { createdAt: '2026-02-20T00:00:00Z' }, // No closedAt - should be ignored
        { createdAt: '2026-02-20T00:00:00Z', closedAt: '2026-02-24T00:00:00Z' }, // 4 days
      ];
      const result = calculateMTTR(bugs);
      expect(result).toBe(3); // (2 + 4) / 2 = 3
    });
  });

  /**
   * Defect Density Calculations
   */
  describe('calculateDefectDensity', () => {
    it('calculates correct defect density', () => {
      const result = calculateDefectDensity(142, 50000);
      // (142 / 50000) * 1000 = 2.84
      expect(result).toBe(2.8);
    });

    it('returns 0 when no bugs', () => {
      const result = calculateDefectDensity(0, 50000);
      expect(result).toBe(0);
    });

    it('returns 0 when lines of code is 0', () => {
      const result = calculateDefectDensity(100, 0);
      expect(result).toBe(0); // Should not crash
    });

    it('handles small projects correctly', () => {
      const result = calculateDefectDensity(5, 1000);
      // (5 / 1000) * 1000 = 5
      expect(result).toBe(5);
    });
  });

  /**
   * Defect Leakage Rate Calculations
   */
  describe('calculateDefectLeakageRate', () => {
    it('calculates leakage rate correctly', () => {
      const result = calculateDefectLeakageRate(12, 150);
      // (12 / 150) * 100 = 8%
      expect(result).toBe(8);
    });

    it('returns 0 when no production bugs', () => {
      const result = calculateDefectLeakageRate(0, 100);
      expect(result).toBe(0);
    });

    it('returns 0 when no QA testing (edge case)', () => {
      const result = calculateDefectLeakageRate(10, 0);
      expect(result).toBe(0); // Should not crash
    });

    it('handles 100% leakage (worst case)', () => {
      const result = calculateDefectLeakageRate(100, 100);
      expect(result).toBe(100); // All bugs escaped
    });
  });

  /**
   * Reopened Bug Rate Calculations
   */
  describe('calculateReopenedRate', () => {
    it('calculates reopened rate correctly', () => {
      const result = calculateReopenedRate(12, 150);
      // (12 / 150) * 100 = 8%
      expect(result).toBe(8);
    });

    it('returns 0 when no bugs reopened', () => {
      const result = calculateReopenedRate(0, 50);
      expect(result).toBe(0);
    });

    it('returns 0 when no closed bugs', () => {
      const result = calculateReopenedRate(5, 0);
      expect(result).toBe(0);
    });

    it('handles high reopened rate', () => {
      const result = calculateReopenedRate(50, 100);
      expect(result).toBe(50); // 50% of bugs were reopened (bad!)
    });
  });

  /**
   * Test Coverage Calculations
   */
  describe('calculateTestCoverage', () => {
    it('calculates coverage correctly', () => {
      const result = calculateTestCoverage(42, 50);
      // (42 / 50) * 100 = 84%
      expect(result).toBe(84);
    });

    it('returns 0 when no features tested', () => {
      const result = calculateTestCoverage(0, 100);
      expect(result).toBe(0);
    });

    it('returns 0 when no total features', () => {
      const result = calculateTestCoverage(50, 0);
      expect(result).toBe(0);
    });

    it('returns 100 when all features tested', () => {
      const result = calculateTestCoverage(50, 50);
      expect(result).toBe(100);
    });
  });

  /**
   * Bug Fix Rate Calculations
   */
  describe('calculateBugFixRate', () => {
    it('calculates fix rate per day', () => {
      const result = calculateBugFixRate(50, 7); // 50 bugs fixed in 7 days
      // 50 / 7 = 7.14 bugs per day
      expect(result).toBe(7.1);
    });

    it('returns 0 when no days elapsed', () => {
      const result = calculateBugFixRate(50, 0);
      expect(result).toBe(0);
    });

    it('returns 0 when no bugs fixed', () => {
      const result = calculateBugFixRate(0, 30);
      expect(result).toBe(0);
    });

    it('handles single day period', () => {
      const result = calculateBugFixRate(10, 1);
      expect(result).toBe(10);
    });
  });

  /**
   * Escape Rate Calculations
   */
  describe('calculateEscapeRate', () => {
    it('calculates escape rate correctly', () => {
      const result = calculateEscapeRate(5, 100); // 5 bugs escaped out of 100 detected
      // (5 / 100) * 100 = 5%
      expect(result).toBe(5);
    });

    it('returns 0 when no escapes', () => {
      const result = calculateEscapeRate(0, 50);
      expect(result).toBe(0);
    });

    it('returns 0 when no bugs detected', () => {
      const result = calculateEscapeRate(5, 0);
      expect(result).toBe(0);
    });

    it('handles worst case: all bugs escaped', () => {
      const result = calculateEscapeRate(50, 50);
      expect(result).toBe(100); // 100% escape rate (terrible!)
    });
  });

  /**
   * Integration: Real-world scenarios
   */
  describe('Real-world scenarios', () => {
    it('calculates metrics for healthy project', () => {
      // Healthy QA metrics
      expect(calculateTestPassRate(450, 500)).toBe(90); // 90% pass rate ✓
      expect(calculateDefectLeakageRate(5, 150)).toBe(3.3); // 3.3% leakage ✓
      expect(calculateReopenedRate(4, 100)).toBe(4); // 4% reopened ✓
    });

    it('calculates metrics for struggling project', () => {
      // Struggling QA metrics
      expect(calculateTestPassRate(200, 500)).toBe(40); // 40% pass rate ✗
      expect(calculateDefectLeakageRate(50, 100)).toBe(50); // 50% leakage ✗
      expect(calculateReopenedRate(25, 100)).toBe(25); // 25% reopened ✗
    });

    it('combines multiple metrics for health check', () => {
      // Week 1
      const week1 = {
        passRate: calculateTestPassRate(80, 100),
        leakage: calculateDefectLeakageRate(2, 50),
        reopened: calculateReopenedRate(1, 30),
      };

      // Week 2 (improving)
      const week2 = {
        passRate: calculateTestPassRate(88, 100),
        leakage: calculateDefectLeakageRate(1, 50),
        reopened: calculateReopenedRate(0, 35),
      };

      // Verify improvement
      expect(week2.passRate).toBeGreaterThan(week1.passRate);
      expect(week2.leakage).toBeLessThan(week1.leakage);
      expect(week2.reopened).toBeLessThanOrEqual(week1.reopened);
    });
  });
});
