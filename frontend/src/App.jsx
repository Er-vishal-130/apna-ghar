import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import StreamTicker from './components/StreamTicker';
import DiscoveryPage from './pages/DiscoveryPage';
import AnalyticsPage from './pages/AnalyticsPage';
import OwnerDashboard from './pages/OwnerDashboard';
import { Home, Phone, Mail, User } from 'lucide-react';

function AppContent() {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#090d16] text-slate-100">
      
      <div>
        {/* Top Navbar */}
        <Navbar />

        {/* Real-Time Telemetry Stream Ticker */}
        <StreamTicker />

        {/* Dynamic Page Container */}
        <main className="pb-12">
          {activeTab === 'discovery' && <DiscoveryPage />}
          {activeTab === 'analytics' && <AnalyticsPage />}
          {activeTab === 'owner' && <OwnerDashboard />}
        </main>
      </div>

      {/* Clean Footer with Direct Contact Details */}
      <footer className="glass-panel border-t border-slate-800/80 py-6 px-4 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Brand Name */}
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Home className="h-4 w-4" />
            </div>
            <span className="font-extrabold text-base text-white tracking-wide">Apna Ghar</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400 text-xs font-medium">AI PG & Hostel Recommendation Engine</span>
          </div>

          {/* User Requested Contact Info */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-200 font-semibold bg-slate-900/90 px-4 py-2 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-amber-400" />
              <span>Name: <strong className="text-white">Vishal</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              <span>Phone No: <strong className="text-white">+91 9306651919</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-cyan-400" />
              <span>E-mail: <strong className="text-white">vishaltanwar572@gmail.com</strong></span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
