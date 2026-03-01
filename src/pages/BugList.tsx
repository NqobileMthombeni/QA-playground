import { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import type { Bug } from '../types';
import { bugService } from '../services/bugService';
import { Badge } from '../components/Badge';
import { formatDate } from '../utils/formatters';
import { EmptyState } from '../components/EmptyState';
import { SkeletonCard } from '../components/Skeleton';
import { PageTransition } from '../components/PageTransition';
import { CriticalIcon, AlertIcon, ChevronUpIcon, ChevronDownIcon, CloseIcon } from '../components/Icons';

interface BugListProps {
  onViewBug?: (bug: Bug) => void;
}

type SortField = 'createdAt' | 'severity' | 'status';
type SortOrder = 'asc' | 'desc';

export const BugList: React.FC<BugListProps> = ({ onViewBug }) => {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filters, setFilters] = useState({
    status: '',
    severity: '',
    searchTerm: '',
  });

  const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  const statusOrder = { open: 0, 'in-progress': 1, 'in progress': 1, resolved: 2, testing: 3, closed: 4, reopened: 5 };

  useEffect(() => {
    const loadBugs = async () => {
      try {
        const filterParams = {
          ...filters,
          status: filters.status || undefined,
          severity: filters.severity || undefined,
          searchTerm: filters.searchTerm || undefined,
        };
        let data = await bugService.getAllBugs(filterParams);
        
        // Sort the data
        data.sort((a, b) => {
          let aVal: any = a[sortField];
          let bVal: any = b[sortField];
          
          if (sortField === 'severity') {
            aVal = severityOrder[a.severity as keyof typeof severityOrder] ?? 999;
            bVal = severityOrder[b.severity as keyof typeof severityOrder] ?? 999;
          } else if (sortField === 'status') {
            aVal = statusOrder[a.status.toLowerCase() as keyof typeof statusOrder] ?? 999;
            bVal = statusOrder[b.status.toLowerCase() as keyof typeof statusOrder] ?? 999;
          }
          
          const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
          return sortOrder === 'asc' ? comparison : -comparison;
        });
        
        setBugs(data);
      } catch (error) {
        console.error('Error loading bugs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBugs();
  }, [filters, sortField, sortOrder]);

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
        }}>Bug List</h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '0.95rem',
        }}>Track and manage all reported bugs</p>
      </div>

      {/* Filters & Sort */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search bugs..."
              value={filters.searchTerm}
              onChange={e => setFilters({ ...filters, searchTerm: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filters.status}
              onChange={e => setFilters({ ...filters, status: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
            >
              <option value="">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
            <select
              value={filters.severity}
              onChange={e => setFilters({ ...filters, severity: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
            >
              <option value="">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortField}
              onChange={e => setSortField(e.target.value as SortField)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
            >
              <option value="createdAt">Date Created</option>
              <option value="severity">Severity</option>
              <option value="status">Status</option>
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium flex items-center justify-center gap-2"
              title={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
            >
              {sortOrder === 'asc' ? <ChevronUpIcon size={18} /> : <ChevronDownIcon size={18} />}
              {sortOrder === 'asc' ? 'ASC' : 'DESC'}
            </button>
            <button
              onClick={() => setFilters({ status: '', severity: '', searchTerm: '' })}
              className="px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              title="Reset filters"
            >
              <CloseIcon size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bug List */}
      {loading ? (
        <SkeletonCard count={3} />
      ) : bugs.length === 0 ? (
        <EmptyState
          icon={AlertCircle}
          title="No bugs found"
          description="Great job! There are no bugs matching your filters. Start by creating a new bug report to test the system."
          action={{
            label: 'Create Bug',
            onClick: () => window.location.href = '/create-bug',
          }}
        />
      ) : (
        <PageTransition>
          <div className="space-y-3">
            {bugs.map(bug => (
              <div
                key={bug.id}
                onClick={() => onViewBug?.(bug)}
                className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-400 transition-all cursor-pointer group overflow-hidden relative"
                style={{
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = 'translateY(-2px)';
                  el.style.borderColor = '#60a5fa';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = 'translateY(0)';
                  el.style.borderColor = '#e5e7eb';
                }}
              >
                {/* Gradient overlay on hover */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(0, 102, 204, 0.02) 0%, transparent 100%)',
                    pointerEvents: 'none',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                  }}
                  className="group-hover:opacity-100"
                />
                
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        {bug.severity === 'critical' && (
                          <CriticalIcon className="w-5 h-5 text-red-600" />
                        )}
                        {bug.severity === 'high' && (
                          <AlertIcon className="w-5 h-5 text-orange-600" />
                        )}
                        {bug.severity !== 'critical' && bug.severity !== 'high' && (
                          <AlertIcon className="w-5 h-5 text-yellow-600" />
                        )}
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{bug.id}</h3>
                      </div>
                      <Badge label={bug.severity} variant={bug.severity as 'critical' | 'high' | 'medium' | 'low'} />
                      <Badge label={bug.status} variant={bug.status as 'open' | 'in-progress' | 'resolved' | 'testing' | 'closed' | 'reopened'} />
                    </div>
                    <p className="text-gray-700 font-medium mb-2 group-hover:text-gray-900 transition-colors">{bug.title}</p>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{bug.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span className="bg-gray-100 px-2 py-1 rounded">{bug.assignee || 'Unassigned'}</span>
                      <span>{formatDate(bug.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PageTransition>
      )}
    </div>
  );
};
