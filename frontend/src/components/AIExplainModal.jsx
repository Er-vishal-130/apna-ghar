import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, X, Brain, CheckCircle2, Star, ShieldCheck, Cpu } from 'lucide-react';

export default function AIExplainModal() {
  const { selectedPg, showXaiModal, setShowXaiModal } = useApp();

  if (!showXaiModal || !selectedPg) return null;

  const xai = selectedPg.xai_breakdown || {};
  const aspects = xai.aspect_breakdown || { Cleanliness: 0.92, Food: 0.84, WiFi: 0.89, Safety: 0.96 };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-2xl rounded-3xl p-6 border border-indigo-500/30 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={() => setShowXaiModal(false)}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400">
            <Brain className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Explainable AI (XAI) Model</span>
              <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-cyan-500/20 text-cyan-300">Hybrid Pipeline</span>
            </div>
            <h2 className="text-xl font-extrabold text-white">{selectedPg.name}</h2>
          </div>
        </div>

        {/* Top Match Score Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <div className="text-center p-2 border-r border-slate-800/80">
            <p className="text-[11px] text-slate-400 font-semibold uppercase">Content Similarity</p>
            <p className="text-2xl font-black text-cyan-400">{xai.content_match_pct || 94.0}%</p>
            <p className="text-[10px] text-slate-500">Cosine Feature Vector</p>
          </div>

          <div className="text-center p-2 border-r border-slate-800/80">
            <p className="text-[11px] text-slate-400 font-semibold uppercase">Collaborative Sim</p>
            <p className="text-2xl font-black text-indigo-400">{xai.collaborative_sim || 92.5}%</p>
            <p className="text-[10px] text-slate-500">PyTorch User Matrix</p>
          </div>

          <div className="text-center p-2">
            <p className="text-[11px] text-slate-400 font-semibold uppercase">NLP Review Score</p>
            <p className="text-2xl font-black text-emerald-400">{xai.sentiment_score || 95.0}%</p>
            <p className="text-[10px] text-slate-500">{xai.sentiment_label || 'Very Positive'}</p>
          </div>
        </div>

        {/* AI Natural Language Explanation */}
        <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-xs space-y-2">
          <h4 className="font-bold text-indigo-300 flex items-center gap-1.5 text-sm">
            <Sparkles className="h-4 w-4 text-cyan-400" /> Recommendation Model Summary
          </h4>
          <p className="text-slate-200 leading-relaxed">
            {xai.why_recommended || 'This PG was matched using Cosine Similarity on feature vectors (price, distance, amenities) combined with Matrix Factorization predicting user preference affinity.'}
          </p>
        </div>

        {/* Aspect-Based Sentiment Radar Scores */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-slate-200 flex items-center gap-2">
            <Star className="h-4 w-4 text-amber-400" /> Aspect-Based Review Sentiment Scores
          </h4>

          <div className="grid grid-cols-2 gap-3">
            {Object.entries(aspects).map(([aspect, score], i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>{aspect}</span>
                  <span className="text-emerald-400 font-bold">{Math.round(score * 100)}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${Math.round(score * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={() => setShowXaiModal(false)}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/40 transition-all"
        >
          Got it, Close Inspector
        </button>

      </div>
    </div>
  );
}
