import React from 'react';
import { useApp } from '../context/AppContext';
import { Radio, Zap, TrendingUp, TrendingDown, Bell, Eye } from 'lucide-react';

export default function StreamTicker() {
  const { streamTicks } = useApp();

  if (!streamTicks || streamTicks.length === 0) {
    return (
      <div className="w-full bg-slate-950/80 border-b border-slate-800/60 px-4 py-2 text-xs text-slate-400 flex items-center gap-2">
        <Radio className="h-3.5 w-3.5 text-cyan-400 animate-spin" />
        <span>Connecting to Real-Time Data Streaming Engine (WebSocket Socket.io Event Loop)...</span>
      </div>
    );
  }

  const latest = streamTicks[0];

  return (
    <div className="w-full bg-slate-950/90 border-b border-slate-800/80 backdrop-blur-sm px-4 py-2 overflow-hidden shadow-inner">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs">
        
        {/* Left Pulse Tag */}
        <div className="flex items-center gap-2 shrink-0 bg-indigo-950/60 text-cyan-300 px-2.5 py-1 rounded-md border border-cyan-500/30 font-semibold tracking-wide">
          <Zap className="h-3.5 w-3.5 text-cyan-400 animate-bounce" />
          <span>REAL-TIME STREAM TICK</span>
          <span className="text-[10px] text-slate-400 border-l border-slate-700 pl-2">#{latest.tick_id || 101}</span>
        </div>

        {/* Dynamic Message Ticker */}
        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-3 animate-fade-in font-medium text-slate-200">
            {latest.event_type === 'PRICE_SURGE' && <TrendingUp className="h-4 w-4 text-amber-400 shrink-0" />}
            {latest.event_type === 'PRICE_DISCOUNT' && <TrendingDown className="h-4 w-4 text-emerald-400 shrink-0" />}
            {latest.event_type === 'BED_BOOKED' && <Bell className="h-4 w-4 text-indigo-400 shrink-0" />}
            {latest.event_type === 'CLICKSTREAM_BURST' && <Eye className="h-4 w-4 text-cyan-400 shrink-0" />}
            
            <span className="truncate">
              {latest.message || `Live Activity: User session active on ${latest.pg_name}`}
            </span>
          </div>
        </div>

        {/* Timestamp */}
        <div className="shrink-0 text-slate-500 font-mono text-[11px]">
          {latest.timestamp || 'Just now'}
        </div>

      </div>
    </div>
  );
}
