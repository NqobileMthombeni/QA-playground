import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import type { Bug as BugType, TestRun } from '../types';
import { bugService } from '../services/bugService';
import { testRunService } from '../services/testRunService';
import * as metricsService from '../services/metricsService';

interface MetricsPageProps {
  darkMode?: boolean;
}

interface ChartDataPoint {
  name?: string;
  value?: number;
  date?: string;
  [key: string]: string | number | undefined;
}

export const MetricsPage: React.FC<MetricsPageProps> = ({ darkMode = false }) => {
  const [bugs, setBugs] = useState<BugType[]>([]);
  const [testRuns, setTestRuns] = useState<TestRun[]>([]);
  const [loading, setLoading] = useState(true);

  // Calculated metrics
  const [metrics, setMetrics] = useState({
    testPassRate: 0,
    mttr: 0,
    defectDensity: 0,
    defectLeakage: 0,
    reopenedRate: 0,
    escapeRate: 0,
    bugFixRate: 0,
  });

  const [chartData, setChartData] = useState<{
    statusDistribution: ChartDataPoint[];
    severityDistribution: ChartDataPoint[];
    priorityDistribution: ChartDataPoint[];
    ageDistribution: ChartDataPoint[];
    trendData: ChartDataPoint[];
  }>({
    statusDistribution: [],
    severityDistribution: [],
    priorityDistribution: [],
    ageDistribution: [],
    trendData: [],
  });

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    try {
      const bugsData = await bugService.getAllBugs();
      const runsData = await testRunService.getAllTestRuns();

      setBugs(bugsData);
      setTestRuns(runsData);

      // Calculate metrics
      const passRate = metricsService.calculateTestPassRate(
        runsData.reduce((sum, run) => sum + run.passedTests, 0),
        runsData.reduce((sum, run) => sum + run.totalTests, 0)
      );

      const mttr = metricsService.calculateMTTR(bugsData);
      const density = metricsService.calculateDefectDensity(bugsData.length, 50000); // Assume 50k LOC
      const leakage = metricsService.calculateDefectLeakageRate(
        bugsData.filter(b => b.createdBy === 'production').length,
        bugsData.length
      );
      const reopened = metricsService.calculateReopenedRate(
        bugsData.filter(b => b.status === 'reopened').length,
        bugsData.filter(b => b.status === 'closed').length
      );
      const escape = metricsService.calculateEscapeRate(
        bugsData.filter(b => b.severity === 'critical').length,
        bugsData.length
      );
      const fixRate = metricsService.calculateBugFixRate(
        bugsData.filter(b => b.status === 'closed').length,
        7 // Last 7 days
      );

      setMetrics({
        testPassRate: passRate,
        mttr: mttr,
        defectDensity: density,
        defectLeakage: leakage,
        reopenedRate: reopened,
        escapeRate: escape,
        bugFixRate: fixRate,
      });

      // Prepare chart data
      const statusDist = metricsService.getBugsByStatus(bugsData);
      const severityDist = metricsService.getSeverityDistribution(bugsData);
      const priorityDist = metricsService.getBugsByPriority(bugsData);
      const ageDist = metricsService.categorizeBugsByAge(bugsData);

      setChartData({
        statusDistribution: Object.entries(statusDist).map(([status, count]) => ({
          name: status.replace('-', ' '),
          value: count,
        })),
        severityDistribution: Object.entries(severityDist).map(([severity, percentage]) => ({
          name: severity,
          value: Math.round(Number(percentage)),
        })),
        priorityDistribution: Object.entries(priorityDist).map(([priority, count]) => ({
          name: priority.toUpperCase(),
          value: count,
        })),
        ageDistribution: Object.entries(ageDist).map(([age, count]) => ({
          name: age,
          value: count,
        })),
        trendData: generateTrendData(runsData),
      });
    } catch (error) {
      console.error('Error loading metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateTrendData = (runs: TestRun[]) => {
    // Group test runs by day and calculate pass rate trend
    const dayGroups: { [key: string]: TestRun[] } = {};

    runs.forEach(run => {
      const day = new Date(run.startedAt).toISOString().split('T')[0];
      if (!dayGroups[day]) dayGroups[day] = [];
      dayGroups[day].push(run);
    });

    return Object.entries(dayGroups)
      .sort(([dayA], [dayB]) => dayA.localeCompare(dayB))
      .map(([day, dayRuns]) => {
        const totalTests = dayRuns.reduce((sum, r) => sum + r.totalTests, 0);
        const passedTests = dayRuns.reduce((sum, r) => sum + r.passedTests, 0);
        return {
          day: day.substring(5), // MM-DD format
          passRate: Math.round((passedTests / totalTests) * 100),
          totalTests,
        };
      });
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const bgColor = darkMode ? '#1a1916' : '#ffffff';
  const textColor = darkMode ? '#ffffff' : '#1a1916';
  const gridColor = darkMode ? '#2a2925' : '#e4e2dc';

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '64px 16px', color: darkMode ? '#9b9891' : '#6b6860' }}>
        <Activity className="w-8 h-8 mx-auto mb-4 animate-spin" />
        <p>Loading metrics...</p>
      </div>
    );
  }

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
        }}>QA Metrics Dashboard</h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.95rem' }}>
          Comprehensive quality metrics and trends
        </p>
      </div>

      {/* Key Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {/* Test Pass Rate */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h3 style={{ fontWeight: 'bold', color: textColor }}>Test Pass Rate</h3>
            {metrics.testPassRate >= 85 ? (
              <TrendingUp className="w-5 h-5 text-green-600" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-600" />
            )}
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: metrics.testPassRate >= 85 ? '#16a34a' : '#dc2626' }}>
            {metrics.testPassRate}%
          </p>
          <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '8px' }}>
            {metrics.testPassRate >= 85 ? 'Healthy' : 'Needs attention'}
          </p>
        </div>

        {/* MTTR */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h3 style={{ fontWeight: 'bold', color: textColor, marginBottom: '12px' }}>Mean Time to Resolve</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: metrics.mttr < 5 ? '#16a34a' : '#f59e0b' }}>
            {metrics.mttr.toFixed(1)} days
          </p>
          <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '8px' }}>
            Average days to fix bugs
          </p>
        </div>

        {/* Defect Density */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h3 style={{ fontWeight: 'bold', color: textColor, marginBottom: '12px' }}>Defect Density</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: metrics.defectDensity < 3 ? '#16a34a' : '#dc2626' }}>
            {metrics.defectDensity.toFixed(1)}
          </p>
          <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '8px' }}>
            Per 1000 lines of code
          </p>
        </div>

        {/* Escape Rate */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h3 style={{ fontWeight: 'bold', color: textColor, marginBottom: '12px' }}>Escape Rate</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: metrics.escapeRate < 5 ? '#16a34a' : '#dc2626' }}>
            {metrics.escapeRate.toFixed(1)}%
          </p>
          <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '8px' }}>
            Bugs reaching production
          </p>
        </div>

        {/* Reopened Rate */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h3 style={{ fontWeight: 'bold', color: textColor, marginBottom: '12px' }}>Reopened Rate</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: metrics.reopenedRate < 10 ? '#16a34a' : '#dc2626' }}>
            {metrics.reopenedRate.toFixed(1)}%
          </p>
          <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '8px' }}>
            % of bugs that resurface
          </p>
        </div>

        {/* Fix Rate */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h3 style={{ fontWeight: 'bold', color: textColor, marginBottom: '12px' }}>Bug Fix Rate</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>
            {metrics.bugFixRate.toFixed(1)}/day
          </p>
          <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginTop: '8px' }}>
            Bugs closed per day
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '16px' }}>
        {/* Test Pass Rate Trend */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: textColor, marginBottom: '16px' }}>
            Test Pass Rate Trend
          </h2>
          {chartData.trendData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData.trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="day" stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <YAxis stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#2a2925' : '#ffffff',
                    border: `1px solid ${gridColor}`,
                    borderRadius: '6px',
                    color: textColor,
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="passRate" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>No trend data available</p>
          )}
        </div>

        {/* Bug Status Distribution */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: textColor, marginBottom: '16px' }}>
            Bug Status Distribution
          </h2>
          {chartData.statusDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData.statusDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.statusDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#2a2925' : '#ffffff',
                    border: `1px solid ${gridColor}`,
                    borderRadius: '6px',
                    color: textColor,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>No data available</p>
          )}
        </div>

        {/* Bug Severity Distribution */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: textColor, marginBottom: '16px' }}>
            Bug Severity Distribution
          </h2>
          {chartData.severityDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData.severityDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <YAxis stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#2a2925' : '#ffffff',
                    border: `1px solid ${gridColor}`,
                    borderRadius: '6px',
                    color: textColor,
                  }}
                />
                <Bar dataKey="value" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>No data available</p>
          )}
        </div>

        {/* Bug Priority Distribution */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: textColor, marginBottom: '16px' }}>
            Bug Priority Distribution
          </h2>
          {chartData.priorityDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData.priorityDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <YAxis stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#2a2925' : '#ffffff',
                    border: `1px solid ${gridColor}`,
                    borderRadius: '6px',
                    color: textColor,
                  }}
                />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>No data available</p>
          )}
        </div>

        {/* Bug Age Distribution */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: textColor, marginBottom: '16px' }}>
            Bug Age Distribution
          </h2>
          {chartData.ageDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData.ageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <YAxis stroke={darkMode ? '#9b9891' : '#6b6860'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#2a2925' : '#ffffff',
                    border: `1px solid ${gridColor}`,
                    borderRadius: '6px',
                    color: textColor,
                  }}
                />
                <Bar dataKey="value" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: darkMode ? '#9b9891' : '#6b6860' }}>No data available</p>
          )}
        </div>

        {/* Quality Summary */}
        <div style={{ backgroundColor: bgColor, borderRadius: '8px', padding: '20px', border: `1px solid ${gridColor}` }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: textColor, marginBottom: '16px' }}>
            Quality Summary
          </h2>
          <div className="space-y-4">
            <div>
              <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginBottom: '4px' }}>
                Total Bugs
              </p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: textColor }}>
                {bugs.length}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginBottom: '4px' }}>
                Test Runs
              </p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: textColor }}>
                {testRuns.length}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', marginBottom: '4px' }}>
                Critical Bugs
              </p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc2626' }}>
                {bugs.filter(b => b.severity === 'critical').length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
