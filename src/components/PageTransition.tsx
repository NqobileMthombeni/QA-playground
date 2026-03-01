import type { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
  delay?: number;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children, delay = 0 }) => {
  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .page-transition {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
      <div
        className="page-transition"
        style={{
          animationDelay: `${delay}ms`,
        }}
      >
        {children}
      </div>
    </>
  );
};

interface ScaleInProps {
  children: ReactNode;
  delay?: number;
}

export const ScaleIn: React.FC<ScaleInProps> = ({ children, delay = 0 }) => {
  return (
    <>
      <style>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .scale-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
      `}</style>
      <div
        className="scale-in"
        style={{
          animationDelay: `${delay}ms`,
        }}
      >
        {children}
      </div>
    </>
  );
};

interface StaggerProps {
  children: ReactNode[];
  delay?: number;
  stagger?: number;
}

export const Stagger: React.FC<StaggerProps> = ({ children, delay = 0, stagger = 100 }) => {
  return (
    <>
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .stagger-item {
          animation: slideInLeft 0.4s ease-out forwards;
        }
      `}</style>
      {children.map((child, i) => (
        <div
          key={i}
          className="stagger-item"
          style={{
            animationDelay: `${delay + i * stagger}ms`,
          }}
        >
          {child}
        </div>
      ))}
    </>
  );
};
