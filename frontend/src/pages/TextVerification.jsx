import React, { useState } from 'react';
import {
  FileText, Link, Sparkles, AlertCircle, CheckCircle2,
  ExternalLink, Layers, Activity, Download, Share2, Copy, Check, Info, ShieldAlert
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import ConfidenceGauge from '../components/ConfidenceGauge';
import { api } from '../services/api';

export default function TextVerification({ onOpenReport }) {
  const [content, setContent] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progressStage, setProgressStage] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Pre-configured test presets for demonstrational and evaluation ease
  const presets = [
    {
      label: 'COVID-19 Microchip Claim (Contradicted)',
      text: 'Leaked laboratory documents confirm that COVID-19 mRNA vaccines contain microscopic tracking devices designed to emit 5G signals into recipients.',
      url: 'https://social-misinfo-archive.org/posts/covid-chip'
    },
    {
      label: 'Apollo Moon Landing Staging (Contradicted)',
      text: 'Stanley Kubrick directed the fake Apollo 11 Moon landing in a Hollywood studio in 1969 to win the Space Race against the Soviet Union.',
      url: 'https://conspiracy-forum-sample.com/apollo'
    },
    {
      label: 'NASA Global Surface Temperature (Supported)',
      text: 'Global surface temperature observational records confirm that the past decade has recorded the highest global average temperatures since modern instrumental tracking began.',
      url: 'https://earthobservatory.nasa.gov/world-of-change/decadaltemp.php'
    }
  ];

  const handleRunAnalysis = async (e) => {
    e.preventDefault();
    if (!content.trim() && !sourceUrl.trim()) {
      setError('Please provide a claim statement, news article, or article URL.');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    // Multi-stage simulated forensic pipeline progress steps for UX
    const stages = [
      'Ingesting content and extracting core assertions...',
      'Running NLP sensationalism and subjectivity audit...',
      'Tagging named entities and quantitative claims...',
      'Retrieving corroborating evidence from verified archives...',
      'Synthesizing final explainable decision verdict...'
    ];

    let stageIdx = 0;
    setProgressStage(stages[0]);
    const interval = setInterval(() => {
      stageIdx++;
      if (stageIdx < stages.length) {
        setProgressStage(stages[stageIdx]);
      }
    }, 400);

    try {
      const data = await api.analyzeText({
        content: content.trim() || 'URL Ingestion analysis',
        source_url: sourceUrl.trim() || undefined
      });
      clearInterval(interval);
      setResult(data);
    } catch (err) {
      clearInterval(interval);
      setError(err.message || 'Text verification failed. Please try again.');
    } finally {
      setLoading(false);
      setProgressStage('');
    }
  };

  const handleCopySummary = () => {
    if (!result) return;
    const txt = `
VERITAS AI VERIFICATION:
Status: ${result.status} (${result.confidence_score}% Confidence)
Claim: ${result.title}
Findings: ${result.decision_explanation}
`.trim();
    navigator.clipboard.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="pb-2 border-b border-surface-border">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <FileText className="w-6 h-6 text-cyan-accent" />
          <span>NLP Text & Claim Verification Engine</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Deconstruct articles, assertions, and headlines. Identifies misleading phrasing and corroborates against trusted fact-check repositories.
        </p>
      </div>

      {/* Input Console */}
      <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-4">
        
        {/* Presets Bar */}
        <div>
          <span className="text-xs font-mono uppercase text-slate-400 tracking-wider block mb-2">
            Select Evaluation Preset:
          </span>
          <div className="flex flex-wrap gap-2">
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setContent(p.text);
                  setSourceUrl(p.url);
                  setError('');
                }}
                className="px-3 py-1.5 rounded-lg bg-surface-light border border-surface-border hover:border-cyan-500/40 text-xs text-slate-300 hover:text-white transition-all text-left"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleRunAnalysis} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
              <span>Textual Claim, Headline, or Article Paragraphs</span>
              <span className="text-[11px] text-slate-500 font-mono">{content.length} characters</span>
            </label>
            <textarea
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste article text, rumor, viral social media claim, or headline here..."
              className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Link className="w-3.5 h-3.5 text-cyan-400" />
              <span>Reference Source URL (Optional)</span>
            </label>
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://news-outlet.org/article/headline"
              className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-400 hidden sm:block">
              Analyzes stance: <strong className="text-emerald-400">Supported</strong> • <strong className="text-rose-400">Contradicted</strong> • <strong className="text-amber-400">Mixed</strong> • <strong className="text-slate-400">Insufficient</strong>
            </span>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all flex items-center gap-2 disabled:opacity-50 ml-auto"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Execute Verification</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Progress Pipeline Animation */}
        {loading && (
          <div className="p-4 rounded-xl bg-surface-light/40 border border-cyan-500/30 space-y-2 animate-pulse">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-accent animate-spin" />
                {progressStage}
              </span>
              <span>IN PROGRESS</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-accent animate-pulse w-3/4 rounded-full" />
            </div>
          </div>
        )}

      </div>

      {/* ANALYSIS RESULTS SECTION */}
      {result && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Executive Verdict Banner */}
          <div className="glass-panel p-6 rounded-2xl border border-surface-border">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-surface-border">
              
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={result.status} size="lg" />
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                    ID: {result.verification_id}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white leading-snug">
                  {result.title}
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {result.decision_explanation}
                </p>
              </div>

              {/* Confidence Gauge & Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-6 shrink-0">
                <ConfidenceGauge score={result.confidence_score} size={120} label="AI Confidence" />

                <div className="flex flex-col gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => onOpenReport(result)}
                    className="px-4 py-2 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500 hover:text-black font-semibold text-xs transition-all shadow-glow-cyan text-center"
                  >
                    Open Full Dossier
                  </button>
                  <button
                    onClick={handleCopySummary}
                    className="px-4 py-2 rounded-lg bg-surface border border-surface-border text-slate-300 hover:text-white text-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Linguistic Forensics Telemetry Sub-grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5">
              
              <div className="bg-surface-light/30 p-3.5 rounded-xl border border-surface-border">
                <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
                  Sensationalism Index
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold font-mono text-cyan-300">
                    {result.sensationalism_index ?? 0}%
                  </span>
                  <span className="text-xs text-slate-400">
                    {result.sensationalism_category || 'Neutral'}
                  </span>
                </div>
              </div>

              <div className="bg-surface-light/30 p-3.5 rounded-xl border border-surface-border">
                <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
                  Objectivity Score
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold font-mono text-purple-300">
                    {result.objectivity_score ?? 85}%
                  </span>
                  <span className="text-xs text-slate-400">Factual framing</span>
                </div>
              </div>

              <div className="bg-surface-light/30 p-3.5 rounded-xl border border-surface-border">
                <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
                  Sentiment Tone
                </span>
                <span className="text-sm font-semibold text-emerald-300">
                  {result.sentiment || 'Analytical'}
                </span>
              </div>

            </div>
          </div>

          {/* Extracted Factual Claims Table */}
          {result.extracted_claims && result.extracted_claims.length > 0 && (
            <div className="glass-panel p-5 rounded-2xl border border-surface-border space-y-3">
              <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-accent" />
                <span>Extracted Propositional Claims ({result.extracted_claims.length})</span>
              </h3>

              <div className="space-y-2">
                {result.extracted_claims.map((claim, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-surface/70 border border-surface-border flex flex-col md:flex-row md:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 max-w-3xl">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-cyan-400">Claim #{idx + 1}</span>
                        {claim.subject && (
                          <span className="text-[10px] text-slate-400 font-mono">
                            Subject: {claim.subject}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-white font-medium">{claim.text}</p>
                      <p className="text-xs text-slate-400 italic">{claim.reasoning}</p>
                    </div>

                    <div className="shrink-0 flex items-center gap-3">
                      <StatusBadge status={claim.status} size="sm" />
                      <span className="text-xs font-mono text-slate-400">{claim.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evidence Grid: Supporting vs Contradicting */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Contradicting Evidence */}
            <div className="glass-panel p-5 rounded-2xl border border-rose-900/30 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-rose-950/40">
                <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#EF4444]" />
                  <span>Contradicting Evidence ({result.contradicting_evidence?.length || 0})</span>
                </h3>
              </div>

              <div className="space-y-3">
                {result.contradicting_evidence && result.contradicting_evidence.length > 0 ? (
                  result.contradicting_evidence.map((ev, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-900/40 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-rose-200">{ev.source_name}</span>
                        <span className="font-mono text-rose-400 font-semibold">{ev.credibility_score}% Credibility</span>
                      </div>
                      <h5 className="font-semibold text-white">{ev.title}</h5>
                      <p className="text-slate-300 leading-relaxed">{ev.snippet}</p>
                      <a
                        href={ev.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 hover:underline pt-1"
                      >
                        <span>Inspect Primary Reference</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 italic p-4 text-center">
                    No verified contradicting evidence retrieved.
                  </p>
                )}
              </div>
            </div>

            {/* Supporting Evidence */}
            <div className="glass-panel p-5 rounded-2xl border border-emerald-900/30 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-emerald-950/40">
                <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
                  <span>Supporting Evidence ({result.supporting_evidence?.length || 0})</span>
                </h3>
              </div>

              <div className="space-y-3">
                {result.supporting_evidence && result.supporting_evidence.length > 0 ? (
                  result.supporting_evidence.map((ev, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/40 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-emerald-200">{ev.source_name}</span>
                        <span className="font-mono text-emerald-400 font-semibold">{ev.credibility_score}% Credibility</span>
                      </div>
                      <h5 className="font-semibold text-white">{ev.title}</h5>
                      <p className="text-slate-300 leading-relaxed">{ev.snippet}</p>
                      <a
                        href={ev.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 hover:underline pt-1"
                      >
                        <span>Inspect Primary Reference</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 italic p-4 text-center">
                    No verified supporting citations retrieved.
                  </p>
                )}
              </div>
            </div>

          </div>

          {/* Limitations and Disclaimer */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs flex items-start gap-2.5 text-slate-400">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-300">Decision Disclaimers:</strong> Low confidence represents informational sparsity or insufficient primary reporting rather than a declaration of falsity. The VeritasAI model refrains from asserting definitive debunking without authoritative refutation records.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
