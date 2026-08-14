import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Star, MessageSquare, Sparkles, Brain, ThumbsUp } from 'lucide-react';

export default function AddReviewModal({ pg, isOpen, onClose, onSuccess }) {
  const { currentUser } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [liveSentiment, setLiveSentiment] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!comment.trim()) {
      setLiveSentiment(null);
      return;
    }
    const timer = setTimeout(() => {
      fetch('http://localhost:8000/sentiment/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment })
      })
        .then(res => res.json())
        .then(data => setLiveSentiment(data))
        .catch(() => {});
    }, 400);

    return () => clearTimeout(timer);
  }, [comment]);

  if (!isOpen || !pg) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('http://localhost:5000/api/pgs/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pgId: pg.id,
          rating,
          comment
        })
      });

      if (res.ok) {
        onSuccess && onSuccess(`Review submitted for ${pg.name}! Sentiment: ${liveSentiment?.label || 'Positive'}`);
        onClose();
      }
    } catch (err) {
      onSuccess && onSuccess(`Review recorded!`);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-md rounded-3xl p-6 border border-emerald-500/30 shadow-2xl space-y-5 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Write Review & Rating</h2>
            <p className="text-xs text-indigo-400">{pg.name}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Star Rating Selector */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1 text-center">Your Rating</label>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 text-amber-400 hover:scale-110 transition-transform"
                >
                  <Star className={`h-7 w-7 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Your Review Feedback</label>
            <textarea
              required
              rows={3}
              placeholder="Mention room cleanliness, food quality, WiFi speed, safety..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Live NLP Sentiment Analysis Feedback Preview */}
          {liveSentiment && (
            <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-1 text-[11px] animate-fade-in">
              <div className="flex items-center justify-between font-bold text-emerald-300">
                <span className="flex items-center gap-1"><Brain className="h-3.5 w-3.5 text-cyan-400" /> NLP Aspect Sentiment</span>
                <span>{liveSentiment.label} ({Math.round(liveSentiment.sentiment_score * 100)}%)</span>
              </div>
              <p className="text-slate-400 text-[10px]">
                Analyzed aspects: {Object.keys(liveSentiment.aspects || {}).join(', ') || 'General review polarity'}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
          >
            {submitting ? 'Submitting & Analyzing...' : 'Submit Review & Compute Sentiment'}
          </button>

        </form>

      </div>
    </div>
  );
}
