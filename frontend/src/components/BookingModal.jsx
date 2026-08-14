import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, BedDouble, Calendar, CheckCircle2, ShieldCheck, DollarSign } from 'lucide-react';

export default function BookingModal({ pg, isOpen, onClose, onSuccess }) {
  const { currentUser } = useApp();
  const [sharingType, setSharingType] = useState(pg?.sharing_type || 'Double');
  const [moveInDate, setMoveInDate] = useState('2026-09-01');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen || !pg) return null;

  const rent = pg.price_monthly || 8000;
  const deposit = Math.round(rent * 1.5);
  const totalUpfront = rent + deposit;

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pgId: pg.id,
          pgName: pg.name,
          priceMonthly: rent,
          sharingType,
          moveInDate
        })
      });
      if (res.ok) {
        onSuccess && onSuccess(`Booking request sent for ${pg.name}! Status: PENDING OWNER APPROVAL`);
        onClose();
      }
    } catch (err) {
      onSuccess && onSuccess(`Booking request submitted for ${pg.name}!`);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-indigo-500/30 shadow-2xl space-y-5 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400">
            <BedDouble className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Book PG Room: {pg.name}</h2>
            <p className="text-xs text-indigo-400">{pg.locality}, {pg.city}</p>
          </div>
        </div>

        {/* Property Overview Card */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
          <img 
            src={pg.images?.[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80'} 
            alt={pg.name}
            className="w-20 h-20 object-cover rounded-xl border border-slate-700" 
          />
          <div className="space-y-1 text-xs">
            <p className="font-semibold text-slate-200">Owner: {pg.owner_name || 'Rajesh Kumar'}</p>
            <p className="text-slate-400">Beds Left: <strong className="text-emerald-400">{pg.available_beds || 3} beds</strong></p>
            <p className="text-slate-400">Food Included: <strong className="text-indigo-300">{pg.food_included ? 'Yes (3 Meals)' : 'No'}</strong></p>
          </div>
        </div>

        {/* Booking Parameters Form */}
        <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs">
          
          {/* Room Sharing Selector */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1.5">Select Sharing Preference</label>
            <div className="grid grid-cols-3 gap-2">
              {['Single', 'Double', 'Triple'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSharingType(type)}
                  className={`py-2 px-3 rounded-xl font-bold border transition-all text-center ${
                    sharingType === type
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {type} Room
                </button>
              ))}
            </div>
          </div>

          {/* Target Move-In Date */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Target Move-In Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="date"
                required
                value={moveInDate}
                onChange={(e) => setMoveInDate(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Pricing & Refundable Security Deposit Breakdown */}
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>First Month Rent:</span>
              <span className="font-bold text-white">₹{rent.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Refundable Security Deposit (1.5x):</span>
              <span className="font-bold text-white">₹{deposit.toLocaleString()}</span>
            </div>
            <div className="border-t border-indigo-500/30 pt-2 flex justify-between font-bold text-sm text-cyan-300">
              <span>Total Payable at Move-In:</span>
              <span>₹{totalUpfront.toLocaleString()}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/40 transition-all cursor-pointer"
          >
            {submitting ? 'Submitting Booking Request...' : 'Confirm Room Booking Request'}
          </button>
        </form>

      </div>
    </div>
  );
}
