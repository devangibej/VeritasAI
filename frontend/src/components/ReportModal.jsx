import React, { useState } from 'react';
import {
  X, Download, Share2, Copy, Check, FileText, AlertCircle,
  ExternalLink, ShieldCheck, Clock, Layers, Sparkles
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import ConfidenceGauge from './ConfidenceGauge';
import { api } from '../services/api';

export default function ReportModal({ report, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  if (!isOpen || !report) return null;

  const handleCopy = () => {
    const summary = `
VERITAS AI VERIFICATION DOSSIER
ID: ${report.verification_id}
Status: ${report.status}
Confidence: ${report.confidence_score}%
Title: ${report.title}
Findings: ${report.decision_explanation}
Verified at: ${report.created_at || new Date().toISOString()}
`.trim();

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/?report=${report.verification_id}`;
    navigator.clipboard.writeText(shareUrl);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    const url = api.getPdfDownloadUrl(report.verification_id);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-surface border border-surface-border rounded-2xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-surface-light/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-accent">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white tracking-wide">
                  Verification Dossier
                </h2>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                  {report.verification_id}
                </span>
              </div>
              <span className="text-xs text-slate-400">
                Type: {String(report.submission_type || 'Text').toUpperCase()} • Timestamp: {report.created_at || 'Just Now'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPdf}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500 hover:text-black transition-all shadow-glow-cyan"
              title="Download PDF Dossier"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-surface-border/50 hover:bg-surface-border transition-all"
              title="Copy Summary"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-surface-border/50 hover:bg-surface-border transition-all"
              title="Share Link"
            >
              {shareCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-rose-500/20 hover:text-rose-400 transition-all ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Executive Verdict Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5 rounded-xl bg-surface-light/30 border border-surface-border">
            <div className="md:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={report.status} size="lg" />
                <span className="text-xs text-slate-400 font-mono">
                  Final Assessment Grade
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {report.title || 'Digital Content Verification'}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {report.decision_explanation}
              </p>
            </div>

            <div className="flex items-center justify-center border-t md:border-t-0 md:border-l border-surface-border pt-4 md:pt-0">
              <ConfidenceGauge score={report.confidence_score} size={110} label="AI Reliability" />
            </div>
          </div>

          {/* Original Submitted Content / Preview */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
              Original Submitted Input
            </h4>
            <div className="p-4 rounded-lg bg-black/40 border border-slate-800 text-sm text-slate-300 font-sans leading-relaxed break-words">
              {report.original_content}
              {report.source_url && (
                <div className="mt-2 pt-2 border-t border-slate-800 flex items-center gap-1.5 text-xs text-cyan-400">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <a href={report.source_url} target="_blank" rel="noreferrer" className="hover:underline">
                    {report.source_url}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Extracted Factual Claims */}
          {report.extracted_claims && report.extracted_claims.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                Extracted Factual Claims ({report.extracted_claims.length})
              </h4>
              <div className="space-y-2">
                {report.extracted_claims.map((claim, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-surface/80 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-mono text-cyan-400 block">Claim #{idx + 1}</span>
                      <p className="text-sm text-white font-medium">{claim.text}</p>
                      <p className="text-xs text-slate-400 italic">{claim.reasoning}</p>
                    </div>
                    <div className="shrink-0 flex items-center gap-2">
                      <StatusBadge status={claim.status} size="sm" />
                      <span className="font-mono text-xs text-slate-400">{claim.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Forensic Manipulation Indicators */}
          {report.manipulation_indicators && report.manipulation_indicators.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                Forensic Manipulation Indicators ({report.manipulation_indicators.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {report.manipulation_indicators.map((ind, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-rose-300">{ind.type}</span>
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono">
                        {ind.severity}
                      </span>
                    </div>
                    <p className="text-slate-300">{ind.description}</p>
                    {ind.technical_detail && (
                      <p className="font-mono text-[11px] text-slate-400">
                        Detail: {ind.technical_detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evidence Breakdown: Supporting vs Contradicting */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Contradicting Evidence */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono uppercase text-rose-400 tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span> Contradicting Evidence ({report.contradicting_evidence?.length || 0})
                </h4>
              </div>
              <div className="space-y-2">
                {report.contradicting_evidence && report.contradicting_evidence.length > 0 ? (
                  report.contradicting_evidence.map((ev, i) => (
                    <div key={i} className="p-3 rounded-lg bg-rose-950/20 border border-rose-900/40 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-rose-200">{ev.source_name}</span>
                        <span className="font-mono text-[11px] text-rose-400">{ev.credibility_score}% Trust</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{ev.snippet}</p>
                      <a href={ev.source_url} target="_blank" rel="noreferrer" className="text-rose-400 hover:underline flex items-center gap-1 pt-1">
                        <span>Read Source Citation</span> <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 italic p-3 bg-surface/30 rounded border border-surface-border">
                    No contradicting records retrieved for this inquiry.
                  </p>
                )}
              </div>
            </div>

            {/* Supporting Evidence */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Supporting Evidence ({report.supporting_evidence?.length || 0})
                </h4>
              </div>
              <div className="space-y-2">
                {report.supporting_evidence && report.supporting_evidence.length > 0 ? (
                  report.supporting_evidence.map((ev, i) => (
                    <div key={i} className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/40 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-200">{ev.source_name}</span>
                        <span className="font-mono text-[11px] text-emerald-400">{ev.credibility_score}% Trust</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{ev.snippet}</p>
                      <a href={ev.source_url} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline flex items-center gap-1 pt-1">
                        <span>Read Source Citation</span> <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 italic p-3 bg-surface/30 rounded border border-surface-border">
                    No direct supporting citations retrieved.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Analysis Limitations & Disclaimer */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold">
              <AlertCircle className="w-4 h-4" />
              <span>Limitations of Automated AI Verification</span>
            </div>
            <ul className="list-disc list-inside text-slate-400 space-y-1">
              {(report.limitations || [
                "Linguistic and algorithmic models identify patterns, not absolute metaphysical truth.",
                "Evidence matching queries curated public repositories; newly evolving events may carry delayed coverage.",
                "Low confidence indicates data sparsity rather than definitive deceit."
              ]).map((lim, i) => (
                <li key={i}>{lim}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* Modal Action Footer */}
        <div className="px-6 py-4 border-t border-surface-border bg-surface-light/40 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            VeritasAI Modular Fact-Checking Engine • Powered by Open-Source Forensics & NLP
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-surface-border/50 hover:bg-surface-border transition-all"
            >
              Close Dossier
            </button>
            <button
              onClick={handleDownloadPdf}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-accent text-black hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-glow-cyan"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Official PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
