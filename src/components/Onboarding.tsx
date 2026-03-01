import { useState, useEffect, useRef } from 'react';
import { ChevronRight, X, SkipForward } from 'lucide-react';

interface OnboardingStep {
  target: string;
  title: string;
  description: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

interface OnboardingTourProps {
  steps: OnboardingStep[];
  darkMode?: boolean;
  onComplete?: () => void;
}

const TOOLTIP_WIDTH = 300;
const TOOLTIP_HEIGHT = 180;
const OFFSET = 20;

export const OnboardingTour: React.FC<OnboardingTourProps> = ({ steps, darkMode = false, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [targetFound, setTargetFound] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const retryCountRef = useRef(0);

  if (!isVisible || currentStep >= steps.length) {
    return null;
  }

  const step = steps[currentStep];

  // Retry logic for finding elements that may not be in DOM yet
  useEffect(() => {
    const findAndPositionTarget = () => {
      const target = document.querySelector(step.target);
      
      if (!target) {
        // Retry up to 10 times with 200ms delay
        if (retryCountRef.current < 10) {
          retryCountRef.current += 1;
          const timer = setTimeout(findAndPositionTarget, 200);
          return () => clearTimeout(timer);
        }
        // If still not found, skip this step
        setTargetFound(false);
        return;
      }

      retryCountRef.current = 0;
      setTargetFound(true);

      const rect = target.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollLeft = window.scrollX || document.documentElement.scrollLeft;

      let top = rect.top + scrollTop;
      let left = rect.left + scrollLeft;

      // Smart positioning with viewport boundary detection
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      switch (step.position) {
        case 'top':
          top -= OFFSET + TOOLTIP_HEIGHT;
          left += rect.width / 2 - TOOLTIP_WIDTH / 2;
          // Fallback to bottom if no room at top
          if (top < OFFSET) {
            top = rect.top + scrollTop + rect.height + OFFSET;
          }
          break;
        case 'bottom':
          top += rect.height + OFFSET;
          left += rect.width / 2 - TOOLTIP_WIDTH / 2;
          // Fallback to top if no room at bottom
          if (top + TOOLTIP_HEIGHT > viewportHeight + scrollTop) {
            top = rect.top + scrollTop - OFFSET - TOOLTIP_HEIGHT;
          }
          break;
        case 'left':
          top += rect.height / 2 - TOOLTIP_HEIGHT / 2;
          left -= OFFSET + TOOLTIP_WIDTH;
          // Fallback to right if no room on left
          if (left < OFFSET) {
            left = rect.left + scrollLeft + rect.width + OFFSET;
          }
          break;
        case 'right':
          top += rect.height / 2 - TOOLTIP_HEIGHT / 2;
          left += rect.width + OFFSET;
          // Fallback to left if no room on right
          if (left + TOOLTIP_WIDTH > viewportWidth + scrollLeft) {
            left = rect.left + scrollLeft - OFFSET - TOOLTIP_WIDTH;
          }
          break;
      }

      // Ensure tooltip stays within horizontal bounds
      if (left < OFFSET) {
        left = OFFSET;
      } else if (left + TOOLTIP_WIDTH > viewportWidth - OFFSET) {
        left = viewportWidth - TOOLTIP_WIDTH - OFFSET;
      }

      setPosition({ top, left });
    };

    findAndPositionTarget();

    // Handle window resize
    const handleResize = () => {
      findAndPositionTarget();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentStep, step.target, step.position]);

  // Skip to next step if target not found
  useEffect(() => {
    if (!targetFound) {
      const timer = setTimeout(() => {
        if (currentStep < steps.length - 1) {
          setCurrentStep(currentStep + 1);
        } else {
          setIsVisible(false);
          onComplete?.();
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [targetFound, currentStep, steps.length, onComplete]);

  const bgColor = darkMode ? '#1a1916' : '#ffffff';
  const textColor = darkMode ? '#ffffff' : '#1a1916';
  const borderColor = '#0066cc';

  const target = document.querySelector(step.target);
  const rect = target?.getBoundingClientRect();
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollLeft = window.scrollX || document.documentElement.scrollLeft;

  if (!target || !rect) {
    return null;
  }

  return (
    <>
      <style>{`
        @keyframes pulse-outline {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(0, 102, 204, 0.7);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(0, 102, 204, 0);
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .onboarding-highlight {
          animation: pulse-outline 2s infinite;
          outline: 2px solid #0066cc;
          outline-offset: 4px;
          border-radius: 8px;
          position: relative;
          z-index: 9998;
        }
      `}</style>

      {/* Overlay */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 9996,
        }}
        onClick={() => setIsVisible(false)}
      />

      {/* Highlight target */}
      <div
        className="onboarding-highlight"
        style={{
          position: 'fixed',
          top: rect.top + scrollTop,
          left: rect.left + scrollLeft,
          width: rect.width,
          height: rect.height,
          zIndex: 9997,
          pointerEvents: 'none',
        }}
      />

      {/* Tooltip */}
      <div
        style={{
          position: 'fixed',
          top: `${position.top}px`,
          left: `${position.left}px`,
          width: `${TOOLTIP_WIDTH}px`,
          backgroundColor: bgColor,
          border: `2px solid ${borderColor}`,
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
          zIndex: 9999,
          animation: 'slideIn 0.3s ease-out',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
          <h3
            style={{
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: 700,
              color: textColor,
              fontFamily: 'var(--font-display)',
            }}
          >
            {step.title}
          </h3>
          <button
            onClick={() => setIsVisible(false)}
            style={{
              background: 'none',
              border: 'none',
              color: darkMode ? '#9b9891' : '#6b6860',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <p
          style={{
            margin: '0 0 16px 0',
            fontSize: '0.875rem',
            color: darkMode ? '#9b9891' : '#6b6860',
            lineHeight: 1.5,
            fontFamily: 'var(--font-body)',
          }}
        >
          {step.description}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: darkMode ? '#9b9891' : '#6b6860' }}>
            {currentStep + 1} / {steps.length}
          </span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={() => {
                setIsVisible(false);
                onComplete?.();
              }}
              title="Skip entire tour"
              style={{
                padding: '6px 10px',
                backgroundColor: 'transparent',
                color: darkMode ? '#9b9891' : '#6b6860',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = '#0066cc';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = darkMode ? '#9b9891' : '#6b6860';
              }}
            >
              <SkipForward size={14} />
              Skip
            </button>
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                style={{
                  padding: '8px 12px',
                  backgroundColor: 'transparent',
                  color: '#0066cc',
                  border: '1px solid #0066cc',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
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
                Back
              </button>
            )}
            <button
              onClick={() => {
                if (currentStep < steps.length - 1) {
                  setCurrentStep(currentStep + 1);
                } else {
                  setIsVisible(false);
                  onComplete?.();
                }
              }}
              style={{
                padding: '8px 12px',
                backgroundColor: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#0052a3';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#0066cc';
              }}
            >
              {currentStep === steps.length - 1 ? 'Got it!' : 'Next'}
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export const useOnboarding = () => {
  const [showOnboarding, setShowOnboarding] = useState(() => {
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    return !hasSeenOnboarding;
  });

  const completeOnboarding = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setShowOnboarding(false);
  };

  return { showOnboarding, completeOnboarding };
};
