import React from 'react';
import {
  LayoutDashboard, FileText, Image as ImageIcon, Video,
  Search, History, FileCheck2, Settings, ShieldCheck, ChevronRight
} from 'lucide-react';

export default function Sidebar({ activePage, setActivePage, isMobileOpen, setIsMobileOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'text-verify', label: 'Text Verification', icon: FileText, badge: 'Core' },
    { id: 'image-verify', label: 'Image Analysis', icon: ImageIcon, badge: 'ELA' },
    { id: 'video-verify', label: 'Video Deepfake', icon: Video, badge: 'Temporal' },
    { id: 'evidence', label: 'Evidence Explorer', icon: Search, badge: null },
    { id: 'history', label: 'Verification History', icon: History, badge: null },
    { id: 'reports', label: 'Dossiers & Reports', icon: FileCheck2, badge: 'PDF' },
    { id: 'settings', label: 'Settings & Architecture', icon: Settings, badge: null },
  ];

  const handleSelect = (id) => {
    setActivePage(id);
    if (setIsMobileOpen) setIsMobileOpen(false);
  };

  return (
    <aside
      className={`fixed lg:sticky top-16 z-30 h-[calc(100vh-4rem)] w-64 bg-surface/95 lg:bg-surface/60 backdrop-blur-xl border-r border-surface-border flex flex-col justify-between transition-transform duration-300 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Navigation Links */}
      <div className="p-4 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
          Forensic Operations Console
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/15 to-blue-500/10 text-cyan-accent border border-cyan-500/30 shadow-[0_0_15px_rgba(0,240,255,0.1)]'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-surface-light/50 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-cyan-accent' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span className="tracking-wide">{item.label}</span>
              </div>

              <div className="flex items-center gap-1.5">
                {item.badge && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-slate-800 text-slate-400 group-hover:text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    isActive ? 'opacity-100 translate-x-0.5 text-cyan-400' : 'opacity-0 -translate-x-1 group-hover:opacity-60'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Forensic Telemetry Status Card */}
      <div className="p-4 border-t border-surface-border">
        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-400 font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Inference Engine
            </span>
            <span className="text-emerald-400 font-mono text-[10px] font-bold">ONLINE</span>
          </div>

          <div className="text-[10px] text-slate-400 space-y-0.5 font-mono">
            <div>NLP: Transformer (Hybrid)</div>
            <div>CV: ELA + Haar + SSIM</div>
            <div>Status: Ready for Verification</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
