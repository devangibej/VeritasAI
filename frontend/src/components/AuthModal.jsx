import React, { useState } from 'react';
import { X, Lock, Mail, User, Building, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function AuthModal() {
  const { authModalOpen, authModalTab, setAuthModalTab, closeAuth, login, register } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [role, setRole] = useState('Forensic Analyst');

  // Forgot password states
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [demoCodeNotice, setDemoCodeNotice] = useState(null);
  const [stepForgot, setStepForgot] = useState(1); // 1: send email, 2: enter code & new pwd

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (authModalTab === 'login') {
        await login(email, password);
      } else if (authModalTab === 'register') {
        await register({
          full_name: fullName,
          email,
          password,
          organization: organization || 'Independent Researcher',
          role
        });
      } else if (authModalTab === 'forgot') {
        if (stepForgot === 1) {
          const res = await api.forgotPassword(email);
          setDemoCodeNotice(res.demonstration_reset_code);
          setStepForgot(2);
          setSuccessMsg('Reset code generated. Enter the code below to set a new password.');
        } else {
          await api.resetPassword({
            email,
            reset_code: resetCode,
            new_password: newPassword
          });
          setSuccessMsg('Password reset successful! You may now log in.');
          setAuthModalTab('login');
          setStepForgot(1);
          setDemoCodeNotice(null);
        }
      }
    } catch (err) {
      setError(err.message || 'Operation failed. Please verify your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-surface border border-surface-border rounded-2xl shadow-2xl overflow-hidden p-6 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={closeAuth}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-surface-border transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header & Tabs */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2 text-cyan-accent">
            <ShieldCheck className="w-6 h-6" />
            <span className="font-bold tracking-wider font-mono text-sm uppercase">Veritas Security Clearance</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {authModalTab === 'login' && 'Analyst Portal Sign In'}
            {authModalTab === 'register' && 'Register Research Clearance'}
            {authModalTab === 'forgot' && 'Credential Recovery'}
          </h2>
        </div>

        {/* Navigation Tabs */}
        <div className="flex rounded-lg bg-surface-border/50 p-1 mb-6 border border-slate-700/50">
          <button
            onClick={() => { setAuthModalTab('login'); setError(''); }}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
              authModalTab === 'login'
                ? 'bg-cyan-500 text-black shadow-glow-cyan font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setAuthModalTab('register'); setError(''); }}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
              authModalTab === 'register'
                ? 'bg-cyan-500 text-black shadow-glow-cyan font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Register
          </button>
          <button
            onClick={() => { setAuthModalTab('forgot'); setError(''); }}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
              authModalTab === 'forgot'
                ? 'bg-cyan-500 text-black shadow-glow-cyan font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Recovery
          </button>
        </div>

        {/* Notification alerts */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs">
            {successMsg}
          </div>
        )}
        {demoCodeNotice && (
          <div className="mb-4 p-3 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs flex items-center justify-between">
            <span>Demo Reset Code: <strong className="font-mono">{demoCodeNotice}</strong></span>
            <button
              type="button"
              onClick={() => setResetCode(demoCodeNotice)}
              className="px-2 py-0.5 rounded bg-cyan-500 text-black text-[10px] font-bold"
            >
              Auto-fill
            </button>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {authModalTab === 'register' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Legal / Alias Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Jane Vance"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Affiliated Organization / University</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. MIT Forensics Lab / Independent"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="analyst@veritas.ai"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
          </div>

          {authModalTab !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-medium text-slate-300">Access Key / Password</label>
                {authModalTab === 'login' && (
                  <button
                    type="button"
                    onClick={() => setAuthModalTab('forgot')}
                    className="text-[11px] text-cyan-400 hover:underline"
                  >
                    Forgot Key?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>
          )}

          {authModalTab === 'forgot' && stepForgot === 2 && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Verification Code</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="VERITAS-XXXXXX"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">New Access Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New password (min 6 chars)"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold text-sm transition-all shadow-glow-cyan flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>
                  {authModalTab === 'login' && 'Authorize Analyst Access'}
                  {authModalTab === 'register' && 'Create Intelligence Clearance'}
                  {authModalTab === 'forgot' && (stepForgot === 1 ? 'Dispatch Recovery Code' : 'Save New Password')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Demo Fast Login Preset for Judges & Reviewers */}
        {authModalTab === 'login' && (
          <div className="mt-4 pt-3 border-t border-slate-800 text-center">
            <span className="text-[11px] text-slate-400 block mb-1">College Project Demo Quick Fill:</span>
            <button
              type="button"
              onClick={() => {
                setEmail('analyst@veritas.ai');
                setPassword('veritas2026');
              }}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-mono underline"
            >
              Fill demo analyst credentials
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
