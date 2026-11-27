import React, { useState, useEffect } from 'react';
import { FileCheck2, Download, Eye, ExternalLink, ShieldAlert, Sparkles, RefreshCw } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { api } from '../services/api';

export default function ReportsPage({ onOpenReport }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadReports = async () => {
    setLoading(true);
    try {
      const data = await api.getHistory({ limit: 50 });
      setReports(data.verifications || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="pb-2 border-b border-surface-border flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <FileCheck2 className="w-6 h-6 text-cyan-accent" />
            <span>Official Forensic Reports & Dossiers</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Downloadable PDF dossiers formatted with executive summaries, XAI explainability, and primary citations.
          </p>
        </div>

        <button
          onClick={loadReports}
          className="p-2 rounded-lg bg-surface border border-surface-border text-slate-400 hover:text-white transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
        </button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reports.map((rep, idx) => (
          <div
            key={idx}
            className="glass-panel-interactive p-5 rounded-2xl border border-surface-border flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan-300">
                  {rep.verification_id}
                </span>
                <StatusBadge status={rep.status} size="sm" />
              </div>

              <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug">
                {rep.title}
              </h3>

              <p className="text-xs text-slate-400 line-clamp-2">
                {rep.decision_explanation}
              </p>
            </div>

            <div className="pt-3 border-t border-surface-border flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-500">
                Confidence: <strong className="text-cyan-400">{rep.confidence_score}%</strong>
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenReport(rep)}
                  className="p-2 rounded-lg bg-surface hover:bg-surface-border text-slate-300 hover:text-white transition-all"
                  title="View Dossier"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => window.open(api.getPdfDownloadUrl(rep.verification_id), '_blank')}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500 hover:text-black text-xs font-medium transition-all flex items-center gap-1.5 shadow-glow-cyan"
                  title="Download PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
