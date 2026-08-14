import React, { useState } from 'react';
import { BedDouble, Wifi, ShieldCheck, Sparkles } from 'lucide-react';

export default function PGImage({ src, alt, className, pg }) {
  const [error, setError] = useState(false);

  if (!src || error) {
    // Ultra-realistic stylized room preview fallback card
    return (
      <div className={`w-full h-full bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 relative flex flex-col justify-between p-4 overflow-hidden border border-slate-800 ${className || ''}`}>
        
        {/* Animated Room Mesh Graphic Pattern */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:12px_12px]" />

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1">
            <BedDouble className="h-3 w-3" /> {pg?.sharing_type || 'Double'} Sharing Room
          </span>

          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
            Verified Stays
          </span>
        </div>

        {/* Center Room Illustration */}
        <div className="relative z-10 text-center py-2 space-y-1">
          <div className="h-12 w-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 mx-auto flex items-center justify-center text-cyan-400 shadow-lg shadow-indigo-950/50">
            <BedDouble className="h-6 w-6" />
          </div>
          <p className="font-bold text-xs text-slate-200 line-clamp-1">{alt || pg?.name || 'Executive PG Room'}</p>
          <p className="text-[10px] text-slate-400">{pg?.locality || 'Prime Location'}, {pg?.city || 'City'}</p>
        </div>

        {/* Bottom Feature Pill Bar */}
        <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-300 pt-1 border-t border-slate-800/80">
          <span className="flex items-center gap-1 text-cyan-400 font-semibold"><Wifi className="h-3 w-3" /> 300Mbps WiFi</span>
          <span className="flex items-center gap-1 text-emerald-400 font-semibold"><ShieldCheck className="h-3 w-3" /> 24/7 Security</span>
        </div>

      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || 'PG Room'}
      onError={() => setError(true)}
      className={className || 'w-full h-full object-cover'}
    />
  );
}
