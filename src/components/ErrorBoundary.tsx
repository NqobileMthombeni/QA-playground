import { Component, type ReactNode, type ErrorInfo } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary Component
 * Catches errors in child components and displays a fallback UI
 * Helps prevent entire app crash and enables recovery
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, _errorInfo: ErrorInfo) {
    // Log error details for debugging
    console.error('Error Boundary caught an error:', error);
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: '32px',
            textAlign: 'center',
            minHeight: '400px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#fff5f5',
            borderRadius: '12px',
            border: '1px solid #fed7d7',
            margin: '24px',
          }}
        >
          <AlertCircle
            size={48}
            style={{
              color: '#c53030',
              marginBottom: '16px',
            }}
          />
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#c53030',
              marginBottom: '8px',
            }}
          >
            Oops! Something went wrong
          </h2>
          <p
            style={{
              color: '#742a2a',
              marginBottom: '16px',
              maxWidth: '400px',
              fontSize: '0.95rem',
            }}
          >
            We encountered an unexpected error. The issue has been logged and our team has been notified.
          </p>

          {import.meta.env.DEV && this.state.error && (
            <div
              style={{
                backgroundColor: '#fed7d7',
                padding: '16px',
                borderRadius: '8px',
                marginBottom: '20px',
                maxWidth: '600px',
                textAlign: 'left',
                fontSize: '0.85rem',
                fontFamily: 'monospace',
                color: '#742a2a',
                overflow: 'auto',
                maxHeight: '200px',
              }}
            >
              <strong>Error Details:</strong>
              <pre style={{ margin: '8px 0 0 0', whiteSpace: 'pre-wrap' }}>
                {this.state.error.toString()}
              </pre>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              onClick={this.reset}
              style={{
                padding: '10px 20px',
                backgroundColor: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#0052a3';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#0066cc';
              }}
            >
              <RefreshCw size={16} />
              Try Again
            </button>
            <button
              onClick={() => (window.location.href = '/')}
              style={{
                padding: '10px 20px',
                backgroundColor: 'transparent',
                color: '#0066cc',
                border: '1px solid #0066cc',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: 600,
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(0, 102, 204, 0.1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
              }}
            >
              Go Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
