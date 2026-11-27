import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle, HelpCircle } from 'lucide-react';

export default function StatusBadge({ status, size = 'md' }) {
  const s = status || 'Insufficient Evidence';

  const configs = {
    'Supported': {
      bg: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400',
      glow: 'shadow-[0_0_15px_rgba(16,185,129,0.25)]',
      icon: CheckCircle2,
      label: 'Supported'
    },
    'Contradicted': {
      bg: 'bg-rose-500/15 border-rose-500/40 text-rose-400',
      glow: 'shadow-[0_0_15px_rgba(244,63,94,0.25)]',
      icon: XCircle,
      label: 'Contradicted'
    },
    'Mixed Evidence': {
      bg: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
      glow: 'shadow-[0_0_15px_rgba(245,158,11,0.2)]',
      icon: AlertTriangle,
      label: 'Mixed Evidence'
    },
    'Insufficient Evidence': {
      bg: 'bg-slate-700/30 border-slate-600/50 text-slate-300',
      glow: '',
      icon: HelpCircle,
      label: 'Insufficient Evidence'
    }
  };

  const config = configs[s] || configs['Insufficient Evidence'];
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-0.5 gap-1.5',
    md: 'text-sm px-3.5 py-1 gap-2',
    lg: 'text-base px-5 py-1.5 gap-2.5 font-semibold'
  };

  return (
    <span className={`inline-flex items-center rounded-full border font-medium transition-all ${config.bg} ${config.glow} ${sizeClasses[size] || sizeClasses.md}`}>
      <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />
      <span>{config.label}</span>
    </span>
  );
}
