import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import PGCard from '../components/PGCard';
import MapView from '../components/MapView';
import AIExplainModal from '../components/AIExplainModal';
import ChatWidget from '../components/ChatWidget';
import PaymentBookingModal from '../components/PaymentBookingModal';
import AddReviewModal from '../components/AddReviewModal';
import { Search, Map, Grid, Sparkles, RefreshCw, CheckCircle } from 'lucide-react';

export default function DiscoveryPage() {
  const { filters, setFilters, pgs, loadingPgs, fetchRecommendations, setSelectedPg, setShowXaiModal } = useApp();
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('match');
  const [bookingPg, setBookingPg] = useState(null);
  const [reviewPg, setReviewPg] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    fetchRecommendations();
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    const updated = { ...filters, sort_by: newSort };
    setFilters(updated);
    fetchRecommendations(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold text-sm flex items-center justify-between animate-bounce shadow-lg">
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4" /> {toastMsg}</span>
          <button onClick={() => setToastMsg(null)} className="text-xs text-emerald-400 font-bold underline">Dismiss</button>
        </div>
      )}

      {/* Hero AI Search Bar & Quick Filters */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              AI-Powered PG & Hostel Finder <Sparkles className="h-6 w-6 text-amber-400 animate-pulse" />
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Search across Faridabad, Palwal, Dera Gopipur, Bangalore & 10+ Student/Tech Hubs.
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'grid' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Grid className="h-4 w-4" /> Grid View
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'map' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Map className="h-4 w-4" /> Mapbox / Map View
            </button>
          </div>
        </div>

        {/* Filter Input Grid */}
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-2">
          
          {/* Keyword Search */}
          <div className="lg:col-span-2 relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search 'Faridabad YMCA under 7000' or 'Palwal'..."
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* City Selection */}
          <div>
            <select
              value={filters.city}
              onChange={(e) => {
                const updated = { ...filters, city: e.target.value };
                setFilters(updated);
                fetchRecommendations(updated);
              }}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer font-medium"
            >
              <option value="All Cities">📍 All Cities (10+ Hubs)</option>
              <option value="Faridabad">Faridabad (YMCA / MRIIRS)</option>
              <option value="Palwal">Palwal (MVN Corridor)</option>
              <option value="Dera Gopipur">Dera Gopipur (CU Campus)</option>
              <option value="Bangalore">Bangalore (Tech Hub)</option>
              <option value="Gurgaon">Gurgaon (DLF CyberHub)</option>
              <option value="Hyderabad">Hyderabad (Gachibowli)</option>
              <option value="Pune">Pune (Hinjewadi IT)</option>
              <option value="Mumbai">Mumbai (Powai Co-Living)</option>
              <option value="Kota">Kota (Coaching Hub)</option>
              <option value="Dehradun">Dehradun (UPES Campus)</option>
              <option value="Noida">Noida (Sector 62 IT)</option>
            </select>
          </div>

          {/* Sorting Dropdown */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-300 focus:outline-none focus:border-amber-500 cursor-pointer font-semibold"
            >
              <option value="match">⚡ Sort: Best AI Match %</option>
              <option value="price_asc">💰 Sort: Price (Low to High)</option>
              <option value="price_desc">💎 Sort: Price (High to Low)</option>
              <option value="rating">⭐ Sort: Top Safety Rating</option>
              <option value="distance">📍 Sort: Closest Distance</option>
            </select>
          </div>

          {/* Max Monthly Budget Slider */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs flex flex-col justify-center">
            <div className="flex justify-between font-semibold text-slate-300 text-[11px]">
              <span>Max Rent Budget</span>
              <span className="text-amber-400 font-bold">₹{(filters.budget || 25000).toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="4000"
              max="35000"
              step="500"
              value={filters.budget || 25000}
              onChange={(e) => {
                const updated = { ...filters, budget: Number(e.target.value) };
                setFilters(updated);
                fetchRecommendations(updated);
              }}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Submit Search Button */}
          <button
            type="submit"
            disabled={loadingPgs}
            className="w-full bg-gradient-to-r from-amber-600 to-indigo-600 hover:from-amber-500 hover:to-indigo-500 text-white font-bold text-xs py-2 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-600/30 transition-all cursor-pointer"
          >
            {loadingPgs ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>Run AI Matcher</span>
          </button>

        </form>

        {/* Gender Policy */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          <span className="text-slate-500 font-bold uppercase text-[10px] tracking-wider">Gender Policy:</span>
          
          {['Any', 'Girls', 'Boys', 'Unisex'].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                const updated = { ...filters, genderPolicy: g };
                setFilters(updated);
                fetchRecommendations(updated);
              }}
              className={`px-3 py-1 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                filters.genderPolicy === g
                  ? 'bg-amber-600 border-amber-400 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              {g === 'Any' ? 'All Policies' : g}
            </button>
          ))}
        </div>

      </div>

      {/* Main Content Area */}
      {viewMode === 'map' ? (
        <div className="h-[600px] w-full">
          <MapView pgs={pgs} onSelectPg={setSelectedPg} onBookPg={(selected) => setBookingPg(selected)} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Showing <strong className="text-white">{pgs.length}</strong> AI-Ranked PGs in {filters.city}</span>
            <span className="text-amber-400 font-semibold">Sorted by {sortBy.toUpperCase()}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pgs.map((pg) => (
              <PGCard 
                key={pg.id} 
                pg={pg} 
                onSelect={(selected) => { setSelectedPg(selected); setShowXaiModal(true); }}
                onBook={(selected) => setBookingPg(selected)}
                onReview={(selected) => setReviewPg(selected)} 
              />
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      <AIExplainModal />
      <ChatWidget />
      
      {/* Full Customer Personal Details & UPI QR Code / Card Payment Gateway Modal */}
      <PaymentBookingModal 
        pg={bookingPg} 
        isOpen={Boolean(bookingPg)} 
        onClose={() => setBookingPg(null)}
        onSuccess={(msg) => setToastMsg(msg)}
      />

      <AddReviewModal 
        pg={reviewPg} 
        isOpen={Boolean(reviewPg)} 
        onClose={() => setReviewPg(null)}
        onSuccess={(msg) => setToastMsg(msg)}
      />

    </div>
  );
}
