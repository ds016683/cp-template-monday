import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthPage } from './components/auth/AuthPage';
import { AppDrawer, type AppView } from './components/navigation/AppDrawer';
import { ProjectPlanView } from './components/views/ProjectPlanView';
import { GanttView } from './components/views/GanttView';
import { BaseballCardsView } from './components/views/BaseballCardsView';
import { CallLogView } from './components/views/CallLogView';
import { CLIENT_CONFIG } from './config/CLIENT_CONFIG';

const STORAGE_KEY = 'cp-active-view';

function AppContent() {
  const { user, loading } = useAuth();
  const [activeView, setActiveViewRaw] = useState<AppView>(() => {
    const v = localStorage.getItem(STORAGE_KEY) as AppView | null;
    return v && ['project-plan', 'gantt', 'baseball-cards', 'call-log'].includes(v)
      ? v
      : 'project-plan';
  });
  const setActiveView = (v: AppView) => {
    setActiveViewRaw(v);
    localStorage.setItem(STORAGE_KEY, v);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-app-bg">
        <div className="text-sm text-app-muted">Loading…</div>
      </div>
    );
  }

  // Demo mode bypasses auth gate so previewing the dashboard is one-click.
  if (!user && !CLIENT_CONFIG.demoMode) {
    return <AuthPage />;
  }

  return (
    <div className="flex min-h-screen bg-app-bg">
      <AppDrawer activeView={activeView} onViewChange={setActiveView} />
      <main className="min-h-screen flex-1">
        {activeView === 'project-plan'   && <ProjectPlanView />}
        {activeView === 'gantt'          && <GanttView />}
        {activeView === 'baseball-cards' && <BaseballCardsView />}
        {activeView === 'call-log'       && <CallLogView />}
      </main>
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
