import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import LoginModal from './LoginModal';
import AddPropertyModal from './AddPropertyModal';
import { Home, MapPin, BarChart3, Building2, Radio, UserCheck, LogIn, Plus, Sparkles } from 'lucide-react';

export default function Navbar() {
  const { activeTab, setActiveTab, currentUser } = useApp();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Apna Ghar Logo */}
            <div 
              onClick={() => setActiveTab('discovery')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
                <div className="h-full w-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                  <Home className="h-5 w-5 text-amber-400 animate-pulse" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-amber-100 to-indigo-300 bg-clip-text text-transparent">
                    Apna Ghar<span className="text-amber-400">.ai</span>
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-widest">
                    Smart Stays
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Real-Time AI PG Discovery & Dual-Stream Analytics</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('discovery')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'discovery'
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <MapPin className="h-4 w-4" />
                AI Discovery & Map
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'analytics'
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                Real-Time & Historical Data
              </button>

              <button
                onClick={() => setActiveTab('owner')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'owner'
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Building2 className="h-4 w-4" />
                PG Owner Portal
              </button>
            </nav>

            {/* Actions & User Profile */}
            <div className="flex items-center gap-3">
              
              {/* Add Property Button for Owner */}
              {currentUser.role === 'owner' && (
                <button
                  onClick={() => setShowAddPropertyModal(true)}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md shadow-cyan-600/30 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add PG Listing
                </button>
              )}

              {/* User Profile & Auth Modal Trigger */}
              <div 
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-800 cursor-pointer transition-colors"
              >
                <UserCheck className="h-4 w-4 text-amber-400" />
                <div className="text-left hidden sm:block">
                  <p className="text-[11px] font-bold text-slate-200 leading-tight">{currentUser.name || 'Alex Johnson'}</p>
                  <p className="text-[9px] text-amber-400 uppercase font-extrabold tracking-wider">{currentUser.role || 'tenant'}</p>
                </div>
                <LogIn className="h-3.5 w-3.5 text-slate-400 ml-1" />
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* Auth Modal */}
      <LoginModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      
      {/* Add Property Modal */}
      <AddPropertyModal 
        isOpen={showAddPropertyModal} 
        onClose={() => setShowAddPropertyModal(false)} 
      />
    </>
  );
}
