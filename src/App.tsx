import { useState } from 'react'
import { Navigation } from './components/Navigation'
import { Dashboard } from './pages/Dashboard'
import { BugList } from './pages/BugList'
import { CreateBug } from './pages/CreateBug'
import { BugDetail } from './pages/BugDetail'
import { TestRunsPage } from './pages/TestRunsPage'
import { MetricsPage } from './pages/MetricsPage'
import { useToast, ToastContainer } from './components/Toast'
import { useOnboarding, OnboardingTour } from './components/Onboarding'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [darkMode, setDarkMode] = useState(true)
  const [selectedBugId, setSelectedBugId] = useState<string | null>(null)
  const { toasts, closeToast } = useToast()
  const { showOnboarding, completeOnboarding } = useOnboarding()

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard darkMode={darkMode} setDarkMode={setDarkMode} />
      case 'bugs':
        return selectedBugId ? (
          <BugDetail bugId={selectedBugId} onBack={() => setSelectedBugId(null)} />
        ) : (
          <BugList onViewBug={(bug) => setSelectedBugId(bug.id)} />
        )
      case 'create-bug':
        return <CreateBug onSuccess={() => setCurrentPage('bugs')} />
      case 'test-results':
        return <TestRunsPage darkMode={darkMode} />
      case 'metrics':
        return <MetricsPage darkMode={darkMode} />
      default:
        return <Dashboard darkMode={darkMode} setDarkMode={setDarkMode} />
    }
  }

  const bgColor = darkMode ? '#0a0a0a' : '#f5f5f5'

  return (
    <div style={{ minHeight: '100vh', backgroundColor: bgColor, display: 'flex', flexDirection: 'column' }}>
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} darkMode={darkMode} />
      <main style={{ flex: 1, maxWidth: '1280px', margin: '0 auto', width: '100%', padding: '32px 16px' }}>
        {renderPage()}
      </main>
      
      <ToastContainer toasts={toasts} onClose={closeToast} />
      
      {showOnboarding && currentPage === 'dashboard' && (
        <OnboardingTour
          darkMode={darkMode}
          steps={[
            {
              target: 'h1',
              title: 'Welcome to QA Playground',
              description: 'A comprehensive bug tracking and test automation dashboard. Let\'s take a quick tour!',
              position: 'bottom',
            },
            {
              target: '[data-tour="stats"]',
              title: 'Track Your Metrics',
              description: 'Monitor bugs, tests, and quality metrics at a glance. All your important data in one place.',
              position: 'bottom',
            },
            {
              target: '[data-tour="nav"]',
              title: 'Navigate Anywhere',
              description: 'Use the navigation menu to access bug tracking, test results, and more.',
              position: 'right',
            },
          ]}
          onComplete={completeOnboarding}
        />
      )}
      
      <footer style={{ backgroundColor: darkMode ? '#0f0f0e' : '#f9f7f3', borderTop: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`, marginTop: '64px', padding: '32px 16px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: darkMode ? '#ffffff' : '#1a1916', marginBottom: '8px', fontSize: '1rem', letterSpacing: '-0.01em' }}>QA Playground</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', fontWeight: 400 }}>Professional testing and automation workflows</p>
            </div>
            <div style={{ display: 'flex', gap: '24px', fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', fontFamily: 'var(--font-body)', fontWeight: 400 }}>
              <span>Manual Testing</span>
              <span>Automation</span>
              <span>API Integration</span>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${darkMode ? '#2a2925' : '#e4e2dc'}`, marginTop: '24px', paddingTop: '24px', textAlign: 'center', fontSize: '0.875rem', color: darkMode ? '#9b9891' : '#6b6860', fontFamily: 'var(--font-body)', fontWeight: 400 }}>
            <p>Built with React + TypeScript + Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
