import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Building2, MapPin, DollarSign, Plus, Check } from 'lucide-react';

export default function AddPropertyModal({ isOpen, onClose, onSuccess }) {
  const { currentUser, filters, setFilters, fetchRecommendations } = useApp();
  const [name, setName] = useState('');
  const [locality, setLocality] = useState('');
  const [city, setCity] = useState('Bangalore');
  const [priceMonthly, setPriceMonthly] = useState(8000);
  const [sharingType, setSharingType] = useState('Double');
  const [genderPolicy, setGenderPolicy] = useState('Unisex');
  const [foodIncluded, setFoodIncluded] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const rentNum = Number(priceMonthly);

    const payload = {
      name,
      locality,
      city,
      price_monthly: rentNum,
      sharing_type: sharingType,
      gender_policy: genderPolicy,
      food_included: foodIncluded,
      distance_km: 0.8,
      owner_name: currentUser.name || 'PG Owner',
      owner_phone: currentUser.phone || '+91 98765 43210',
      amenities: ["WiFi", "Power Backup", "CCTV", foodIncluded ? "Food" : "Kitchenette"]
    };

    // Dynamically expand budget filter if rent exceeds current budget
    const newBudget = Math.max(filters.budget || 25000, rentNum + 2000);
    const updatedFilters = { ...filters, budget: newBudget, city };
    setFilters(updatedFilters);

    try {
      const res = await fetch('http://localhost:8000/pgs/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        onSuccess && onSuccess(`New Property Listed: ${name} (₹${rentNum}/mo) in ${locality}, ${city}!`);
        fetchRecommendations(updatedFilters);
        onClose();
      }
    } catch (err) {
      onSuccess && onSuccess(`Property ${name} listed!`);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-cyan-500/30 shadow-2xl space-y-5 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 text-cyan-400">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">List New PG Property</h2>
            <p className="text-xs text-slate-400">Owner Dashboard Property Ingestion Portal</p>
          </div>
        </div>

        {/* Property Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          
          <div>
            <label className="block font-semibold text-slate-300 mb-1">PG Property Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Royal Co-Living Residency"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="Faridabad">Faridabad</option>
                <option value="Palwal">Palwal</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Dera Gopipur">Dera Gopipur</option>
                <option value="Gurgaon">Gurgaon</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Kota">Kota</option>
                <option value="Dehradun">Dehradun</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Locality</label>
              <input
                type="text"
                required
                placeholder="e.g. Sector 15"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Monthly Rent (₹)</label>
              <input
                type="number"
                required
                min="3000"
                max="35000"
                value={priceMonthly}
                onChange={(e) => setPriceMonthly(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 font-bold text-amber-400"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Gender Policy</label>
              <select
                value={genderPolicy}
                onChange={(e) => setGenderPolicy(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="Unisex">Co-Living (Unisex)</option>
                <option value="Girls">Girls Only</option>
                <option value="Boys">Boys Only</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="font-semibold text-slate-300">Food & Meals Included?</span>
            <input
              type="checkbox"
              checked={foodIncluded}
              onChange={(e) => setFoodIncluded(e.target.checked)}
              className="h-4 w-4 rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-0 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/30 transition-all cursor-pointer"
          >
            {submitting ? 'Publishing Listing...' : 'Publish PG Property Listing'}
          </button>

        </form>

      </div>
    </div>
  );
}
