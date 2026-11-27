import React from 'react';
import { ShieldCheck, LogIn, User, Sparkles, LogOut, LayoutDashboard, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ activePage, setActivePage }) {
  const { user, openAuth, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface-border bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div
          onClick={() => setActivePage('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-[1px] shadow-glow-cyan transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-cyan-accent" />
            </div>
            {/* Pulsing beacon dot */}
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-accent"></span>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-wider text-white font-mono">
                VERITAS<span className="text-cyan-accent">AI</span>
              </span>
              <span className="px-1.5 py-0.2 rounded bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-mono text-cyan-400 font-semibold">
                v2.4
              </span>
            </div>
            <p className="text-[10px] text-slate-400 tracking-wider hidden sm:block">
              Multimodal Verification Platform
            </p>
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <button
            onClick={() => setActivePage('landing')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activePage === 'landing'
                ? 'text-cyan-accent bg-cyan-500/10'
                : 'text-slate-300 hover:text-white hover:bg-surface-light/40'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => {
              setActivePage('landing');
              setTimeout(() => {
                const el = document.getElementById('features');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg text-slate-300 hover:text-white hover:bg-surface-light/40 transition-all"
          >
            Features
          </button>
          <button
            onClick={() => {
              setActivePage('landing');
              setTimeout(() => {
                const el = document.getElementById('how-it-works');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg text-slate-300 hover:text-white hover:bg-surface-light/40 transition-all"
          >
            How It Works
          </button>
          <button
            onClick={() => setActivePage('evidence')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activePage === 'evidence'
                ? 'text-cyan-accent bg-cyan-500/10'
                : 'text-slate-300 hover:text-white hover:bg-surface-light/40'
            }`}
          >
            Evidence Explorer
          </button>
          <button
            onClick={() => setActivePage('dashboard')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activePage === 'dashboard'
                ? 'text-cyan-accent bg-cyan-500/10'
                : 'text-slate-300 hover:text-white hover:bg-surface-light/40'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>
        </nav>

        {/* Right CTA / Auth Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActivePage('text-verify')}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black shadow-glow-cyan transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start Verification</span>
          </button>

          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-surface-border">
              <div className="text-right hidden sm:block">
                <span className="text-xs font-semibold text-white block leading-tight">
                  {user.full_name}
                </span>
                <span className="text-[10px] text-cyan-400 font-mono">
                  {user.role || 'Analyst'}
                </span>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => openAuth('login')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-surface-light border border-surface-border hover:border-cyan-500/40 hover:text-cyan-accent transition-all"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
