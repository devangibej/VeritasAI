import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import ReportModal from './components/ReportModal';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import TextVerification from './pages/TextVerification';
import ImageVerification from './pages/ImageVerification';
import VideoVerification from './pages/VideoVerification';
import EvidenceExplorer from './pages/EvidenceExplorer';
import HistoryPage from './pages/HistoryPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import { AuthProvider } from './context/AuthContext';
import { api } from './services/api';
import { Menu, X } from 'lucide-react';

function AppContent() {
  const [activePage, setActivePage] = useState('landing');
  const [activeReport, setActiveReport] = useState(null);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Check URL query parameters for direct shared report links e.g. /?report=VER-XXX
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reportId = params.get('report');
    if (reportId) {
      api.getReport(reportId).then(data => {
        if (data && data.verification_id) {
          setActiveReport(data);
          setIsReportOpen(true);
        }
      }).catch(e => console.error('Failed to load shared report', e));
    }
  }, []);

  const handleOpenReport = (report) => {
    setActiveReport(report);
    setIsReportOpen(true);
  };

  const handleCloseReport = () => {
    setIsReportOpen(false);
  };

  const isDashboardView = activePage !== 'landing';

  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* Global Navbar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Body */}
      {isDashboardView ? (
        <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
          {/* Responsive Mobile Drawer Button */}
          <div className="lg:hidden fixed bottom-4 right-4 z-40">
            <button
              onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
              className="p-3.5 rounded-full bg-cyan-accent text-black shadow-glow-cyan flex items-center justify-center font-bold"
            >
              {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Left Sidebar */}
          <Sidebar
            activePage={activePage}
            setActivePage={setActivePage}
            isMobileOpen={isMobileSidebarOpen}
            setIsMobileOpen={setIsMobileSidebarOpen}
          />

          {/* Content Pane */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-full overflow-y-auto">
            {activePage === 'dashboard' && (
              <Dashboard setActivePage={setActivePage} onOpenReport={handleOpenReport} />
            )}
            {activePage === 'text-verify' && (
              <TextVerification onOpenReport={handleOpenReport} />
            )}
            {activePage === 'image-verify' && (
              <ImageVerification onOpenReport={handleOpenReport} />
            )}
            {activePage === 'video-verify' && (
              <VideoVerification onOpenReport={handleOpenReport} />
            )}
            {activePage === 'evidence' && (
              <EvidenceExplorer />
            )}
            {activePage === 'history' && (
              <HistoryPage onOpenReport={handleOpenReport} />
            )}
            {activePage === 'reports' && (
              <ReportsPage onOpenReport={handleOpenReport} />
            )}
            {activePage === 'settings' && (
              <SettingsPage />
            )}
          </main>
        </div>
      ) : (
        <main className="flex-1">
          <LandingPage setActivePage={setActivePage} />
        </main>
      )}

      {/* Global Footer */}
      <Footer setActivePage={setActivePage} />

      {/* Global Modals */}
      <AuthModal />
      <ReportModal
        report={activeReport}
        isOpen={isReportOpen}
        onClose={handleCloseReport}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
