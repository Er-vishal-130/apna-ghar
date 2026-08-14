import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, BedDouble, CheckCircle, XCircle, Clock, UserCheck, Phone, Plus, Star } from 'lucide-react';

export default function OwnerDashboard() {
  const { currentUser, pgs } = useApp();
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  const fetchBookings = () => {
    fetch('http://localhost:5000/api/bookings/owner', {
      headers: { 'Authorization': `Bearer fake_token` }
    })
      .then(res => res.json())
      .then(data => {
        setBookings(data.bookings || []);
        setLoadingBookings(false);
      })
      .catch(() => setLoadingBookings(false));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/bookings/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer fake_token` },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchBookings();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Dashboard Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-extrabold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
              PG Owner Portal
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2 mt-1">
            Property & Booking Management Hub <Building2 className="h-6 w-6 text-indigo-400" />
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">Welcome back, {currentUser.name}! Manage room availability and review tenant booking requests.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Active Properties</p>
            <p className="text-xl font-black text-white">{pgs.length}</p>
          </div>
          <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Bookings</p>
            <p className="text-xl font-black text-cyan-400">{bookings.length}</p>
          </div>
        </div>
      </div>

      {/* Section 1: Tenant Booking Requests */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BedDouble className="h-5 w-5 text-indigo-400" /> Incoming Tenant Booking Requests
          </h2>
          <span className="text-xs text-slate-400 font-medium">Real-Time Sync Active</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase font-semibold text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-3">Booking ID</th>
                <th className="p-3">PG Property</th>
                <th className="p-3">Tenant Name</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Rent / Mo</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-slate-500 italic">
                    No booking requests received yet.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-900/40">
                    <td className="p-3 font-mono text-indigo-300 font-bold">{b.id}</td>
                    <td className="p-3 font-bold text-white">{b.pg_name}</td>
                    <td className="p-3 font-medium text-slate-200">{b.user_name}</td>
                    <td className="p-3 text-slate-400 flex items-center gap-1">
                      <Phone className="h-3 w-3 text-slate-500" /> {b.user_phone}
                    </td>
                    <td className="p-3 font-bold text-emerald-400">₹{b.price_monthly}</td>
                    <td className="p-3">
                      {b.status === 'CONFIRMED' && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold text-[10px] flex items-center gap-1 w-fit">
                          <CheckCircle className="h-3 w-3" /> CONFIRMED
                        </span>
                      )}
                      {b.status === 'PENDING' && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-[10px] flex items-center gap-1 w-fit">
                          <Clock className="h-3 w-3" /> PENDING
                        </span>
                      )}
                      {b.status === 'REJECTED' && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold text-[10px] flex items-center gap-1 w-fit">
                          <XCircle className="h-3 w-3" /> REJECTED
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      {b.status === 'PENDING' ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'CONFIRMED')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow-sm"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'REJECTED')}
                            className="px-2.5 py-1 rounded-lg bg-rose-900/60 hover:bg-rose-800 text-rose-300 font-bold text-[11px]"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-500">Completed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 2: Manage Properties */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Building2 className="h-5 w-5 text-cyan-400" /> Your Listed PG Properties
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pgs.slice(0, 4).map((pg) => (
            <div key={pg.id} className="glass-card p-4 rounded-2xl border border-slate-800 space-y-3 flex justify-between items-start">
              <div>
                <h3 className="font-bold text-sm text-white">{pg.name}</h3>
                <p className="text-xs text-slate-400">{pg.locality}, {pg.city}</p>
                <div className="flex items-center gap-3 text-xs pt-2">
                  <span className="font-bold text-emerald-400">₹{pg.price_monthly} / mo</span>
                  <span className="text-slate-400">• {pg.available_beds} beds left</span>
                </div>
              </div>

              <div className="text-right">
                <span className="px-2 py-1 rounded-md bg-indigo-950 text-indigo-300 text-[11px] font-bold border border-indigo-500/30">
                  {pg.safety_rating} ★ Rating
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
