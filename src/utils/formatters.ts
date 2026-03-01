/**
 * Utility functions for formatting data
 */

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

export const formatDuration = (milliseconds: number): string => {
  if (milliseconds < 1000) {
    return `${milliseconds}ms`;
  }
  const seconds = (milliseconds / 1000).toFixed(2);
  return `${seconds}s`;
};

export const getSeverityColor = (severity: string): string => {
  const colors: Record<string, string> = {
    critical: 'bg-red-100 text-red-800 border-red-300',
    high: 'bg-orange-100 text-orange-800 border-orange-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    low: 'bg-blue-100 text-blue-800 border-blue-300',
  };
  return colors[severity] || colors.low;
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    passed: 'bg-green-100 text-green-800 border-green-300',
    failed: 'bg-red-100 text-red-800 border-red-300',
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    skipped: 'bg-gray-100 text-gray-800 border-gray-300',
    open: 'bg-blue-100 text-blue-800 border-blue-300',
    'in-progress': 'bg-purple-100 text-purple-800 border-purple-300',
    resolved: 'bg-green-100 text-green-800 border-green-300',
    closed: 'bg-gray-100 text-gray-800 border-gray-300',
  };
  return colors[status] || colors.pending;
};

export const getStatusBgColor = (status: string): string => {
  const colors: Record<string, string> = {
    passed: 'bg-green-50',
    failed: 'bg-red-50',
    pending: 'bg-yellow-50',
    skipped: 'bg-gray-50',
    open: 'bg-blue-50',
    'in-progress': 'bg-purple-50',
    resolved: 'bg-green-50',
    closed: 'bg-gray-50',
  };
  return colors[status] || colors.pending;
};
