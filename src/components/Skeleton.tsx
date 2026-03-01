interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
  darkMode?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  width = '100%', 
  height = '16px', 
  className = '',
  darkMode = false 
}) => {
  return (
    <div
      className={className}
      style={{
        width,
        height,
        background: darkMode 
          ? 'linear-gradient(90deg, #2a2925 25%, rgba(255, 255, 255, 0.1) 50%, #2a2925 75%)'
          : 'linear-gradient(90deg, #e4e2dc 25%, rgba(255, 255, 255, 0.5) 50%, #e4e2dc 75%)',
        backgroundSize: '1000px 100%',
        borderRadius: '8px',
        animation: 'shimmer 2s infinite',
      }}
    >
      <style>{`
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
      `}</style>
    </div>
  );
};

interface SkeletonCardProps {
  darkMode?: boolean;
  count?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ darkMode = false, count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array(count).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            backgroundColor: darkMode ? '#1a1916' : '#ffffff',
            border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`,
            borderRadius: '10px',
            padding: '22px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <Skeleton width="60%" height="14px" darkMode={darkMode} />
          <Skeleton width="100%" height="28px" darkMode={darkMode} />
          <Skeleton width="80%" height="12px" darkMode={darkMode} />
        </div>
      ))}
    </div>
  );
};

interface SkeletonChartProps {
  darkMode?: boolean;
}

export const SkeletonChart: React.FC<SkeletonChartProps> = ({ darkMode = false }) => {
  return (
    <div
      style={{
        backgroundColor: darkMode ? '#1a1916' : '#ffffff',
        border: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`,
        borderRadius: '10px',
        padding: '22px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <Skeleton width="40%" height="18px" darkMode={darkMode} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {Array(4).fill(0).map((_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Skeleton width="60px" height="14px" darkMode={darkMode} />
            <Skeleton width="100%" height="6px" darkMode={darkMode} />
            <Skeleton width="30px" height="14px" darkMode={darkMode} />
          </div>
        ))}
      </div>
    </div>
  );
};
