import React from 'react';
import { useApp } from '../context/AppContext';
import PGImage from './PGImage';
import { Sparkles, MapPin, Utensils, MessageSquare, Info, BedDouble, Star } from 'lucide-react';

export default function PGCard({ pg, onSelect, onBook, onReview }) {
  const { setSelectedPg, setShowXaiModal, setActiveChatPg } = useApp();

  const xai = pg.xai_breakdown || {};
  const matchPct = pg.match_percentage || 85.0;

  const handleOpenXai = (e) => {
    e.stopPropagation();
    setSelectedPg(pg);
    setShowXaiModal(true);
  };

  const handleOpenChat = (e) => {
    e.stopPropagation();
    setActiveChatPg(pg);
  };

  return (
    <div 
      onClick={() => onSelect && onSelect(pg)}
      className="glass-card rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between group border border-slate-800 hover:border-amber-500/40"
    >
      <div>
        {/* PG Image using PGImage robust handler */}
        <div className="relative h-52 w-full overflow-hidden bg-slate-900">
          <PGImage 
            src={pg.images?.[0]} 
            alt={pg.name}
            pg={pg}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-black/30 pointer-events-none" />

          {/* AI Match Score Badge */}
          <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/40 text-xs font-extrabold text-white flex items-center gap-1.5 shadow-lg shadow-indigo-950/50">
            <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            <span className="bg-gradient-to-r from-amber-300 to-cyan-300 bg-clip-text text-transparent">{matchPct}% Match</span>
          </div>

          {/* Gender Policy Badge */}
          <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-700 text-[11px] font-semibold text-slate-200">
            {pg.gender_policy === 'Girls' && <span className="text-pink-400">Girls Only</span>}
            {pg.gender_policy === 'Boys' && <span className="text-cyan-400">Boys Only</span>}
            {pg.gender_policy === 'Unisex' && <span className="text-amber-300">Co-Living</span>}
          </div>

          {/* Monthly Price Tag */}
          <div className="absolute bottom-3 left-3 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white tracking-tight">₹{pg.price_monthly?.toLocaleString()}</span>
            <span className="text-xs text-slate-300 font-medium">/ month</span>
          </div>

          {/* Available Beds Count */}
          <div className="absolute bottom-3 right-3 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            {pg.available_beds || 3} beds left
          </div>
        </div>

        {/* Content Details */}
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-base text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                {pg.name}
              </h3>
              <div className="flex items-center gap-1 text-slate-400 text-xs mt-0.5">
                <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{pg.locality}, {pg.city}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-300 font-medium">{pg.distance_km} km</span>
              </div>
            </div>
            
            <div className="text-right shrink-0">
              <span className="flex items-center gap-1 text-amber-400 font-bold text-xs">
                <Star className="h-3.5 w-3.5 fill-amber-400" /> {pg.safety_rating || 4.8}
              </span>
            </div>
          </div>

          {/* Key Amenities Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {pg.food_included && (
              <span className="px-2 py-0.5 rounded-md bg-slate-800 text-[11px] text-slate-300 flex items-center gap-1 border border-slate-700">
                <Utensils className="h-3 w-3 text-emerald-400" /> Food Included
              </span>
            )}
            {pg.amenities?.slice(0, 3).map((am, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md bg-slate-800/80 text-[11px] text-slate-300 border border-slate-700/60">
                {am}
              </span>
            ))}
          </div>

          {/* Explainable AI Highlight Snippet */}
          <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800 text-xs space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-amber-300 flex items-center gap-1">
                <Info className="h-3 w-3 text-cyan-400" /> Why Recommended?
              </span>
              <button 
                onClick={handleOpenXai}
                className="text-[10px] text-cyan-400 hover:text-cyan-300 underline font-bold"
              >
                Inspect AI Breakdown
              </button>
            </div>
            <p className="text-slate-300 text-[11px] line-clamp-2 leading-relaxed italic">
              "{xai.why_recommended || 'High match score based on budget, distance, and sentiment analysis.'}"
            </p>
          </div>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="p-4 pt-0 space-y-2">
        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenChat}
            className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5 text-cyan-400" /> Chat Owner
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); onReview && onReview(pg); }}
            className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
          >
            <Star className="h-3.5 w-3.5 text-amber-400" /> Review
          </button>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); onBook && onBook(pg); }}
          className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-amber-600/30 transition-all cursor-pointer"
        >
          <BedDouble className="h-4 w-4" /> Book Room Now
        </button>
      </div>

    </div>
  );
}
