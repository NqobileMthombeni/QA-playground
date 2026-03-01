import { useState, useEffect } from 'react';
import { ArrowLeft, Clock, AlertCircle, CheckCircle2, AlertTriangle, Circle } from 'lucide-react';
import type { Bug } from '../types';
import { bugService } from '../services/bugService';
import { Badge } from '../components/Badge';
import { formatDate, formatTime } from '../utils/formatters';

interface BugDetailProps {
  bugId?: string;
  onBack?: () => void;
}

export const BugDetail: React.FC<BugDetailProps> = ({ bugId, onBack }) => {
  const [bug, setBug] = useState<Bug | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusReason, setStatusReason] = useState('');
  const [validTransitions, setValidTransitions] = useState<string[]>([]);
  const [updating, setUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState('');

  useEffect(() => {
    const loadBug = async () => {
      if (!bugId) {
        setError('Bug ID is required');
        setLoading(false);
        return;
      }

      try {
        const data = await bugService.getBugById(bugId);
        if (!data) {
          setError('Bug not found');
        } else {
          setBug(data);
          setNewStatus(data.status);
          // Get valid transitions for this bug
          const valid = bugService.getValidTransitions(data.status);
          setValidTransitions(valid);
        }
      } catch (err) {
        setError('Error loading bug details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadBug();
  }, [bugId]);

  const handleStatusChange = async () => {
    if (!bug || newStatus === bug.status) {
      setUpdateMessage('Please select a different status');
      return;
    }

    if (!bugService.isValidTransition(bug.status, newStatus)) {
      setUpdateMessage(`Cannot transition from ${bug.status} to ${newStatus}`);
      return;
    }

    setUpdating(true);
    try {
      const updated = await bugService.updateBugStatus(
        bug.id,
        newStatus as Bug['status'],
        'current.user',
        statusReason || undefined
      );
      if (updated) {
        setBug(updated);
        setUpdateMessage('Status updated successfully!');
        setTimeout(() => setUpdateMessage(''), 3000);
        setStatusReason('');
      }
    } catch (err) {
      setUpdateMessage('Failed to update status');
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
        </div>
        <div className="bg-white rounded-lg p-8 h-96 animate-pulse"></div>
      </div>
    );
  }

  if (error || !bug) {
    return (
      <div className="space-y-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Bugs
        </button>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-800">
          <p className="font-semibold">{error || 'Bug not found'}</p>
        </div>
      </div>
    );
  }

  const statusIcon = {
    open: <Circle className="w-4 h-4" />,
    'in-progress': <Clock className="w-4 h-4" />,
    resolved: <CheckCircle2 className="w-4 h-4" />,
    testing: <AlertTriangle className="w-4 h-4" />,
    closed: <CheckCircle2 className="w-4 h-4" />,
    reopened: <AlertCircle className="w-4 h-4" />,
  };

  const statusColor = {
    open: 'bg-blue-50 border-blue-200 text-blue-900',
    'in-progress': 'bg-yellow-50 border-yellow-200 text-yellow-900',
    resolved: 'bg-green-50 border-green-200 text-green-900',
    testing: 'bg-purple-50 border-purple-200 text-purple-900',
    closed: 'bg-gray-50 border-gray-200 text-gray-900',
    reopened: 'bg-red-50 border-red-200 text-red-900',
  };

  return (
    <div className="space-y-6">
      {/* Header with back button */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px',
        paddingBottom: '16px',
        borderBottom: '2px solid #0066cc',
      }}>
        <button
          onClick={onBack}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: 'rgba(0, 102, 204, 0.1)',
            color: '#0066cc',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(0, 102, 204, 0.2)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(0, 102, 204, 0.1)';
          }}
          title="Back to bug list"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 style={{
            fontSize: '1.875rem',
            fontWeight: 700,
            color: '#1a1916',
            margin: 0,
          }}>{bug.title}</h1>
          <p style={{
            color: '#6b6860',
            marginTop: '4px',
            fontSize: '0.875rem',
          }}>{bug.id}</p>
        </div>
      </div>

      {updateMessage && (
        <div className={`p-4 rounded-lg border ${
          updateMessage.includes('successfully')
            ? 'bg-green-50 border-green-200 text-green-800'
            : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          {updateMessage}
        </div>
      )}

      {/* Main content - Two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Bug details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{bug.description}</p>
          </div>

          {/* Steps to Reproduce */}
          {bug.stepsToReproduce && (
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Steps to Reproduce</h2>
              <ol className="space-y-2 text-gray-700">
                {bug.stepsToReproduce.split('\n').map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-semibold text-blue-600 min-w-6">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Expected vs Actual */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bug.expectedBehavior && (
              <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                <h3 className="text-lg font-bold text-green-900 mb-3">Expected Behavior</h3>
                <p className="text-green-800">{bug.expectedBehavior}</p>
              </div>
            )}
            {bug.actualBehavior && (
              <div className="bg-red-50 rounded-lg p-6 border border-red-200">
                <h3 className="text-lg font-bold text-red-900 mb-3">Actual Behavior</h3>
                <p className="text-red-800">{bug.actualBehavior}</p>
              </div>
            )}
          </div>

          {/* Status History Timeline */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Status History</h2>
            <div className="space-y-4">
              {bug.statusHistory && bug.statusHistory.length > 0 ? (
                bug.statusHistory.map((change, idx) => (
                  <div key={idx} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                    <div className="flex-shrink-0 mt-1">
                      {statusIcon[change.status] || <Circle className="w-4 h-4" />}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-baseline gap-2 mb-1">
                        <Badge variant={change.status}>
                          {change.status.replace('-', ' ')}
                        </Badge>
                        <span className="text-sm text-gray-600">by {change.changedBy}</span>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        {formatDate(change.changedAt)} at {formatTime(change.changedAt)}
                      </div>
                      {change.reason && (
                        <p className="text-sm text-gray-700 italic">"{change.reason}"</p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No status changes recorded</p>
              )}
            </div>
          </div>
        </div>

        {/* Right column - Quick info & actions */}
        <div className="space-y-6">
          {/* Status card */}
          <div className={`rounded-lg p-6 border ${statusColor[bug.status]}`}>
            <div className="flex items-center gap-2 mb-2">
              {statusIcon[bug.status]}
              <h3 className="font-bold">Current Status</h3>
            </div>
            <p className="text-lg font-bold capitalize">{bug.status.replace('-', ' ')}</p>
          </div>

          {/* Status transition */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Change Status</h3>
            <div className="space-y-3">
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
              >
                {validTransitions.map(status => (
                  <option key={status} value={status}>
                    {status.replace('-', ' ')}
                  </option>
                ))}
              </select>
              <textarea
                value={statusReason}
                onChange={(e) => setStatusReason(e.target.value)}
                placeholder="Why are you changing the status? (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066cc] text-sm h-24"
              />
              <button
                onClick={handleStatusChange}
                disabled={updating || newStatus === bug.status}
                className="w-full px-4 py-2 bg-[#0066cc] text-white rounded-lg hover:bg-[#0052a3] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </div>

          {/* Metadata */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Details</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-600 font-medium">Severity</p>
                <Badge variant={bug.severity} className="mt-1" />
              </div>
              <div>
                <p className="text-gray-600 font-medium">Priority</p>
                <Badge variant={bug.priority} className="mt-1" />
              </div>
              <div>
                <p className="text-gray-600 font-medium">Reported By</p>
                <p className="text-gray-900 mt-1">{bug.createdBy}</p>
              </div>
              <div>
                <p className="text-gray-600 font-medium">Created</p>
                <p className="text-gray-900 mt-1">{formatDate(bug.createdAt)}</p>
              </div>
              <div>
                <p className="text-gray-600 font-medium">Last Updated</p>
                <p className="text-gray-900 mt-1">{formatDate(bug.updatedAt)}</p>
              </div>
              {bug.assignee && (
                <div>
                  <p className="text-gray-600 font-medium">Assigned To</p>
                  <p className="text-gray-900 mt-1">{bug.assignee}</p>
                </div>
              )}
            </div>
          </div>

          {/* Linked Tests */}
          {bug.linkedTestIds && bug.linkedTestIds.length > 0 && (
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Linked Tests</h3>
              <div className="space-y-2">
                {bug.linkedTestIds.map(testId => (
                  <div key={testId} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">{testId}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
