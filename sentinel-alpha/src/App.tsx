/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Insight } from './pages/Insight';
import { Watchlist } from './pages/Watchlist';
import { Compare } from './pages/Compare';
import { Settings } from './pages/Settings';
import { Billing } from './pages/Billing';
import { Sentinel360 } from './pages/Sentinel360';
import { LanguageProvider } from './contexts/LanguageContext';
import { ToastProvider } from './contexts/ToastContext';
import { UserProvider } from './contexts/UserContext';

function AppContent() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedStock, setSelectedStock] = useState<string | null>(null);

  const handleSelectStock = (id: string) => {
    setSelectedStock(id);
    setActivePage('insight');
  };

  const handleBackToDashboard = () => {
    setSelectedStock(null);
    setActivePage('dashboard');
  };

  return (
    <Layout 
      activePage={activePage} 
      setActivePage={(page) => {
        if (page === 'support') return; // Handled by event
        if (page !== 'insight') setSelectedStock(null);
        setActivePage(page);
      }}
    >
      {activePage === 'dashboard' && <Dashboard onSelectStock={handleSelectStock} />}
      {activePage === 'insight' && selectedStock && <Insight stockId={selectedStock} onBack={handleBackToDashboard} />}
      {activePage === 'insight' && !selectedStock && (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <div className="text-slate-400 mb-4">Please select a stock from the dashboard to view insights.</div>
          <button 
            onClick={() => setActivePage('dashboard')}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      )}
      {activePage === 'watchlist' && <Watchlist />}
      {activePage === 'compare' && <Compare />}
      {activePage === 'sentinel360' && <Sentinel360 />}
      {activePage === 'settings' && <Settings onNavigate={setActivePage} />}
      {activePage === 'billing' && <Billing />}
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <UserProvider>
          <AppContent />
        </UserProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
