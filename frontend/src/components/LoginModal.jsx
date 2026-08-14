import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, Mail, User, Shield, Sparkles, Building2, UserCheck, Eye, EyeOff } from 'lucide-react';

export default function LoginModal({ isOpen, onClose }) {
  const { setCurrentUser } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState('tenant');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const endpoint = isRegister ? 'register' : 'login';
    try {
      const res = await fetch(`http://localhost:5000/api/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name, role })
      });

      const data = await res.json();
      if (res.ok) {
        setCurrentUser(data.user);
        localStorage.setItem('smartstays_token', data.token);
        localStorage.setItem('smartstays_user', JSON.stringify(data.user));
        onClose();
      } else {
        setErrorMsg(data.error || 'Authentication failed');
      }
    } catch (err) {
      // Fallback auth
      const fallbackUser = {
        id: `usr_${Date.now()}`,
        name: name || (role === 'tenant' ? 'Alex Johnson' : role === 'owner' ? 'Rajesh Kumar (Owner)' : 'System Admin'),
        email: email || `${role}@smartstays.ai`,
        role
      };
      setCurrentUser(fallbackUser);
      localStorage.setItem('smartstays_user', JSON.stringify(fallbackUser));
      onClose();
    }
  };

  const handleQuickDemoLogin = (demoRole) => {
    let demoUser = {
      id: 'usr_tenant_1',
      name: 'Alex Johnson',
      email: 'tenant@smartstays.ai',
      role: 'tenant',
      phone: '+91 98765 11111'
    };

    if (demoRole === 'owner') {
      demoUser = {
        id: 'usr_owner_1',
        name: 'Rajesh Kumar (PG Owner)',
        email: 'owner@smartstays.ai',
        role: 'owner',
        phone: '+91 98765 43210'
      };
    } else if (demoRole === 'admin') {
      demoUser = {
        id: 'usr_admin_1',
        name: 'Dr. Vikram Sharma (Data Scientist)',
        email: 'admin@smartstays.ai',
        role: 'admin',
        phone: '+91 99999 00000'
      };
    }

    setCurrentUser(demoUser);
    localStorage.setItem('smartstays_user', JSON.stringify(demoUser));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-md rounded-3xl p-6 border border-indigo-500/30 shadow-2xl space-y-5 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 mx-auto shadow-lg shadow-indigo-500/30 flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-white animate-pulse" />
          </div>
          <h2 className="text-xl font-black text-white tracking-tight">
            {isRegister ? 'Create SmartStays Account' : 'Welcome Back to SmartStays'}
          </h2>
          <p className="text-xs text-slate-400">Multi-Role Portal: Tenant Students, PG Owners & Admins</p>
        </div>

        {/* Quick Demo Login Presets */}
        <div className="p-3 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase text-center tracking-wider">⚡ Quick Demo One-Click Login</p>
          <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
            <button
              onClick={() => handleQuickDemoLogin('tenant')}
              className="py-1.5 px-2 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-200 hover:text-white transition-all text-[11px]"
            >
              🎓 Student
            </button>
            <button
              onClick={() => handleQuickDemoLogin('owner')}
              className="py-1.5 px-2 rounded-xl bg-cyan-600/30 hover:bg-cyan-600 border border-cyan-500/40 text-cyan-200 hover:text-white transition-all text-[11px]"
            >
              🏢 PG Owner
            </button>
            <button
              onClick={() => handleQuickDemoLogin('admin')}
              className="py-1.5 px-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600 border border-emerald-500/40 text-emerald-200 hover:text-white transition-all text-[11px]"
            >
              🧠 Admin
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs text-center">
            {errorMsg}
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-3 text-xs">
          
          {/* Role Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Select User Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="tenant">Tenant / Student / Professional</option>
              <option value="owner">PG Owner / Property Landlord</option>
              <option value="admin">System Admin / Data Scientist</option>
            </select>
          </div>

          {isRegister && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Johnson"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                placeholder="tenant@smartstays.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-9 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all cursor-pointer mt-2"
          >
            {isRegister ? 'Register & Save Profile' : 'Sign In to Account'}
          </button>
        </form>

        {/* Toggle Login / Register */}
        <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          <span>{isRegister ? 'Already have an account?' : "Don't have an account yet?"} </span>
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-cyan-400 font-bold hover:underline"
          >
            {isRegister ? 'Sign In' : 'Register Now'}
          </button>
        </div>

      </div>
    </div>
  );
}
