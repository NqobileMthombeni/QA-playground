import { useState } from 'react';
import { Send } from 'lucide-react';
import { bugService } from '../services/bugService';
import { useToast } from '../components/Toast';

interface CreateBugProps {
  onSuccess?: () => void;
}

export const CreateBug: React.FC<CreateBugProps> = ({ onSuccess }) => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'medium' as const,
    status: 'open' as const,
    stepsToReproduce: '',
    expectedBehavior: '',
    actualBehavior: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newBug = await bugService.createBug({
        ...formData,
        priority: 'p2',
        createdBy: 'current.user',
      }, 'current.user');
      showToast(`Bug ${newBug.id} created successfully!`, 'success');
      setFormData({
        title: '',
        description: '',
        severity: 'medium',
        status: 'open',
        stepsToReproduce: '',
        expectedBehavior: '',
        actualBehavior: '',
      });
      onSuccess?.();
    } catch (error) {
      showToast('Failed to create bug. Please try again.', 'error');
      console.error('Error creating bug:', error);
    } finally {
      setLoading(false);
    }
  };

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
        }}>Report a Bug</h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '0.95rem',
        }}>Help us improve by reporting issues you've found</p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg p-8 border border-gray-200 shadow-sm max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="form-group">
            <label>Bug Title <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Login button disabled after 3 failed attempts"
              required
              maxLength={100}
              className="w-full"
            />
            <small>Be specific and descriptive {formData.title.length}/100</small>
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description <span className="text-red-500">*</span></label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain what went wrong, when it happens, and how it affects users..."
              rows={4}
              required
              maxLength={500}
              className="w-full resize-none"
            ></textarea>
            <small>Provide context {formData.description.length}/500</small>
          </div>

          {/* Steps to Reproduce */}
          <div className="form-group">
            <label>Steps to Reproduce</label>
            <textarea
              name="stepsToReproduce"
              value={formData.stepsToReproduce}
              onChange={handleChange}
              placeholder="1. Open the login page&#10;2. Enter any credentials&#10;3. Click login 3 times&#10;4. Button becomes disabled"
              rows={3}
              maxLength={300}
              className="w-full resize-none"
            ></textarea>
            <small>Number each step {formData.stepsToReproduce.length}/300</small>
          </div>

          {/* Expected vs Actual */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label>Expected Behavior</label>
              <textarea
                name="expectedBehavior"
                value={formData.expectedBehavior}
                onChange={handleChange}
                placeholder="What should happen when everything works correctly..."
                rows={3}
                maxLength={300}
                className="w-full resize-none"
              ></textarea>
              <small>Describe ideal outcome {formData.expectedBehavior.length}/300</small>
            </div>
            <div className="form-group">
              <label>Actual Behavior</label>
              <textarea
                name="actualBehavior"
                value={formData.actualBehavior}
                onChange={handleChange}
                placeholder="What actually happens instead..."
                rows={3}
                maxLength={300}
                className="w-full resize-none"
              ></textarea>
              <small>Describe what went wrong {formData.actualBehavior.length}/300</small>
            </div>
          </div>

          {/* Severity & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label>Severity <span className="text-red-500">*</span></label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                className="w-full"
              >
                <option value="low">Low - Cosmetic issue or minor inconvenience</option>
                <option value="medium">Medium - Affects core functionality</option>
                <option value="high">High - Major feature broken, workaround exists</option>
                <option value="critical">Critical - App broken, no workaround</option>
              </select>
              <small>How much does this impact users?</small>
            </div>
            <div className="form-group">
              <label>Status <span className="text-red-500">*</span></label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full"
              >
                <option value="open">Open - Just reported</option>
                <option value="in-progress">In Progress - Being investigated</option>
                <option value="resolved">Resolved - Fix implemented</option>
                <option value="closed">Closed - Verified fixed</option>
              </select>
              <small>Current state of this bug</small>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-4 border-t border-gray-200">
            <button
              type="submit"
              disabled={loading}
              style={{
                flex: 1,
                padding: '12px 24px',
                background: loading ? '#999' : '#0066cc',
                color: 'white',
                borderRadius: '8px',
                fontWeight: 600,
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '0.95em',
              }}
              onMouseEnter={(e) => {
                if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#0052a3';
              }}
              onMouseLeave={(e) => {
                if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#0066cc';
              }}
            >
              <Send size={18} />
              {loading ? 'Reporting Bug...' : 'Report Bug'}
            </button>
            <button
              type="reset"
              style={{
                padding: '12px 24px',
                background: '#f0f0f0',
                color: '#1a1916',
                borderRadius: '8px',
                fontWeight: 600,
                border: '1px solid #e4e2dc',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontSize: '0.95em',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = '#e8e8e8';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = '#f0f0f0';
              }}
            >
              Clear Form
            </button>
          </div>
        </form>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <h3 className="font-bold text-blue-900 mb-3">Tips for a Good Bug Report</h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li>• Be clear and descriptive in the title</li>
          <li>• Include exact steps to reproduce the issue</li>
          <li>• Specify what you expected vs what actually happened</li>
          <li>• Assign the correct severity level</li>
          <li>• Include any error messages or screenshots if possible</li>
        </ul>
      </div>
    </div>
  );
};
