import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import WorkflowEditor from './components/WorkflowEditor';
import { useAppStore } from './store/appStore';

function App() {
  const { currentView, user } = useAppStore();

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
      case 'dashboard':
        return <Dashboard />;
      case 'editor':
        return <WorkflowEditor />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderCurrentView()}
    </div>
  );
}

export default App;