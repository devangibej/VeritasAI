import React, { useState, useEffect } from 'react';
import {
  History, Search, Filter, Trash2, Eye, Download,
  FileText, Image as ImageIcon, Video, RefreshCw, AlertCircle
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { api } from '../services/api';

export default function HistoryPage({ onOpenReport }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [contentType, setContentType] = useState('all');
  const [status, setStatus] = useState('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await api.getHistory({
        contentType,
        status,
        search
      });
      setHistory(data.verifications || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [contentType, status]);

  const handleDelete = async (verificationId) => {
    try {
      await api.deleteRecord(verificationId);
      setHistory(prev => prev.filter(item => item.verification_id !== verificationId));
      setDeleteConfirmId(null);
    } catch (e) {
      alert(e.message || 'Failed to delete record.');
    }
  };

  const getIcon = (type) => {
    if (type === 'image') return <ImageIcon className="w-4 h-4 text-cyan-400" />;
    if (type === 'video') return <Video className="w-4 h-4 text-purple-400" />;
    return <FileText className="w-4 h-4 text-blue-400" />;
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="pb-2 border-b border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <History className="w-6 h-6 text-cyan-accent" />
            <span>Verification Audit History</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Archived digital media dossiers, extracted claims, and forensic assessments.
          </p>
        </div>

        <button
          onClick={fetchHistory}
          className="p-2 rounded-lg bg-surface border border-surface-border text-slate-400 hover:text-white transition-all self-start sm:self-auto"
          title="Refresh History"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-xl border border-surface-border grid grid-cols-1 sm:grid-cols-3 gap-3">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchHistory()}
            placeholder="Search keywords or IDs..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
          />
        </div>

        {/* Content Type Filter */}
        <select
          value={contentType}
          onChange={(e) => setContentType(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-400 transition-colors"
        >
          <option value="all">All Modalities (Text, Image, Video)</option>
          <option value="text">Textual Claims</option>
          <option value="image">Image Forensics</option>
          <option value="video">Video Deepfakes</option>
        </select>

        {/* Status Filter */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-400 transition-colors"
        >
          <option value="all">All Verdicts</option>
          <option value="Supported">Supported</option>
          <option value="Contradicted">Contradicted</option>
          <option value="Mixed Evidence">Mixed Evidence</option>
          <option value="Insufficient Evidence">Insufficient Evidence</option>
        </select>

      </div>

      {/* History Items List */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-16 text-slate-400 text-xs flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
            <span>Loading audit log...</span>
          </div>
        ) : history.length > 0 ? (
          history.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel-interactive p-4 rounded-xl border border-surface-border flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-surface-border/50 shrink-0">
                  {getIcon(item.submission_type)}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-300">
                      {item.verification_id}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {item.created_at || 'Recent'}
                    </span>
                    <StatusBadge status={item.status} size="sm" />
                  </div>

                  <h3 className="text-sm font-semibold text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-1">
                    {item.decision_explanation}
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <button
                  onClick={() => onOpenReport(item)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500 hover:text-black transition-all flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Dossier</span>
                </button>

                <button
                  onClick={() => window.open(api.getPdfDownloadUrl(item.verification_id), '_blank')}
                  className="p-2 rounded-lg bg-surface border border-surface-border text-slate-400 hover:text-white transition-all"
                  title="Download PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>

                {deleteConfirmId === item.verification_id ? (
                  <div className="flex items-center gap-1 bg-rose-950/80 p-1 rounded-lg border border-rose-800">
                    <button
                      onClick={() => handleDelete(item.verification_id)}
                      className="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-1.5 py-1 text-slate-400 hover:text-white text-[10px]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirmId(item.verification_id)}
                    className="p-2 rounded-lg bg-surface border border-surface-border text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                    title="Delete Record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 text-slate-400 text-xs">
            No verification records found matching your filters.
          </div>
        )}
      </div>

    </div>
  );
}
