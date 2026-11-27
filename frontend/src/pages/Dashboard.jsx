import React, { useState, useEffect } from 'react';
import {
  Activity, ShieldCheck, AlertTriangle, Layers, FileText,
  Image as ImageIcon, Video, ArrowUpRight, Clock, Plus, RefreshCw, Eye
} from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import StatusBadge from '../components/StatusBadge';
import { api } from '../services/api';

export default function Dashboard({ setActivePage, onOpenReport }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const data = await api.getDashboardStats();
      setStats(data);
    } catch (e) {
      console.error('Failed to load dashboard statistics', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const categoryDistribution = stats?.category_distribution || [
    { name: 'Supported', value: 58, color: '#10B981' },
    { name: 'Contradicted', value: 49, color: '#EF4444' },
    { name: 'Mixed Evidence', value: 23, color: '#F59E0B' },
    { name: 'Insufficient', value: 12, color: '#6B7280' },
  ];

  const weeklyTrend = stats?.weekly_trend || [
    { day: 'Mon', text: 8, image: 6, video: 3, total: 17 },
    { day: 'Tue', text: 12, image: 9, video: 4, total: 25 },
    { day: 'Wed', text: 9, image: 11, video: 6, total: 26 },
    { day: 'Thu', text: 15, image: 8, video: 5, total: 28 },
    { day: 'Fri', text: 18, image: 14, video: 7, total: 39 },
    { day: 'Sat', text: 10, image: 7, video: 4, total: 21 },
    { day: 'Sun', text: 14, image: 9, video: 6, total: 29 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Welcome & Quick Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-surface-border">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Forensics Intelligence Operations Center</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time multimodal fact-checking, synthetic artifact detection, and evidentiary audit.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchStats}
            className="p-2 rounded-lg bg-surface border border-surface-border text-slate-400 hover:text-white transition-all"
            title="Refresh Dashboard"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
          </button>
          
          <button
            onClick={() => setActivePage('text-verify')}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black text-xs font-semibold shadow-glow-cyan flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Ingestion</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Verifications */}
        <div className="glass-panel p-4 rounded-xl border border-surface-border">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase font-mono">Total Verifications</span>
            <Activity className="w-4 h-4 text-cyan-accent" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-white">
              {stats?.total_verifications || 142}
            </span>
            <span className="text-[11px] text-emerald-400 font-mono flex items-center">
              +14% this week
            </span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">
            Across text, image & video modalities
          </span>
        </div>

        {/* Verified Claims */}
        <div className="glass-panel p-4 rounded-xl border border-surface-border">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase font-mono">Supported Claims</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-emerald-400">
              {stats?.supported_claims || 58}
            </span>
            <span className="text-[11px] text-slate-400">Corroborated</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">
            High institutional consensus
          </span>
        </div>

        {/* Misleading / Manipulated Claims */}
        <div className="glass-panel p-4 rounded-xl border border-surface-border">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase font-mono">Potentially Misleading</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-rose-400">
              {stats?.potentially_misleading || 72}
            </span>
            <span className="text-[11px] text-rose-400 font-mono">Refuted / Mixed</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">
            Identified manipulation or deception
          </span>
        </div>

        {/* Media Analyzed */}
        <div className="glass-panel p-4 rounded-xl border border-surface-border">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase font-mono">Media Analyzed</span>
            <Layers className="w-4 h-4 text-purple-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-purple-300">
              {stats?.media_analyzed || 84}
            </span>
            <span className="text-[11px] text-slate-400 font-mono">Images & Clips</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">
            ELA forensics and keyframe inspection
          </span>
        </div>

      </div>

      {/* Data Visualization Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weekly Verification Activity (AreaChart) */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-xl border border-surface-border">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-surface-border">
            <h3 className="font-semibold text-white text-sm tracking-wide">
              Weekly Multi-Modality Ingestion Trends
            </h3>
            <span className="text-xs text-slate-400 font-mono">Activity Units</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrend}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorText" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D4A" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0D1527',
                    borderColor: '#1E2D4A',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="total" stroke="#00F0FF" fillOpacity={1} fill="url(#colorTotal)" name="Total Ingested" />
                <Area type="monotone" dataKey="text" stroke="#3B82F6" fillOpacity={1} fill="url(#colorText)" name="Text Claims" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Stance Distribution (Donut Chart) */}
        <div className="glass-panel p-5 rounded-xl border border-surface-border flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-surface-border">
              <h3 className="font-semibold text-white text-sm tracking-wide">
                Verification Grade Distribution
              </h3>
              <span className="text-xs text-slate-400 font-mono">Consensus</span>
            </div>

            <div className="h-48 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0D1527',
                      borderColor: '#1E2D4A',
                      borderRadius: '8px',
                      fontSize: '11px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Legend Items */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-surface-border">
            {categoryDistribution.map((cat, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }}></span>
                <span className="text-slate-300 truncate">{cat.name}:</span>
                <span className="font-mono font-bold text-white ml-auto">{cat.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Quick Launch Suite Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div
          onClick={() => setActivePage('text-verify')}
          className="glass-panel-interactive p-4 rounded-xl border border-surface-border cursor-pointer flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-blue-500/15 text-blue-400 border border-blue-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Text Verification</h4>
              <p className="text-[11px] text-slate-400">Headline, article & URL claims</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-cyan-400" />
        </div>

        <div
          onClick={() => setActivePage('image-verify')}
          className="glass-panel-interactive p-4 rounded-xl border border-surface-border cursor-pointer flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Image Forensics</h4>
              <p className="text-[11px] text-slate-400">ELA, EXIF & splice analysis</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-cyan-400" />
        </div>

        <div
          onClick={() => setActivePage('video-verify')}
          className="glass-panel-interactive p-4 rounded-xl border border-surface-border cursor-pointer flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-purple-500/15 text-purple-400 border border-purple-500/30">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Video Deepfake</h4>
              <p className="text-[11px] text-slate-400">Keyframe temporal biometrics</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-cyan-400" />
        </div>

      </div>

      {/* Recent Verification Activity Feed */}
      <div className="glass-panel rounded-xl p-5 border border-surface-border">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-accent" />
            <h3 className="font-semibold text-white text-sm tracking-wide">
              Recent Verification Audits
            </h3>
          </div>
          <button
            onClick={() => setActivePage('history')}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-mono hover:underline"
          >
            View Complete History →
          </button>
        </div>

        <div className="space-y-2">
          {stats?.recent_verifications && stats.recent_verifications.length > 0 ? (
            stats.recent_verifications.map((item, idx) => (
              <div
                key={idx}
                onClick={() => onOpenReport(item)}
                className="p-3.5 rounded-lg bg-surface/60 hover:bg-surface-light border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-all"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {item.submission_type?.toUpperCase()}
                  </span>
                  <div>
                    <h5 className="text-xs font-semibold text-white hover:text-cyan-300 transition-colors line-clamp-1">
                      {item.title}
                    </h5>
                    <span className="text-[10px] text-slate-400 font-mono">
                      ID: {item.verification_id} • {item.created_at || 'Recently'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={item.status} size="sm" />
                  <span className="text-xs font-mono text-cyan-300 font-bold">
                    {item.confidence_score}%
                  </span>
                  <Eye className="w-4 h-4 text-slate-400 hover:text-white" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-xs text-slate-400">
              No recent verifications yet. Launch an analysis module above.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
