import React, { useState, useEffect } from 'react';
import {
  Search, ShieldCheck, ExternalLink, Calendar, BookOpen,
  CheckCircle2, XCircle, AlertCircle, Sparkles, Filter, Globe
} from 'lucide-react';
import { api } from '../services/api';

export default function EvidenceExplorer() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [trustedSources, setTrustedSources] = useState([]);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'contradicting' | 'supporting' | 'sources'

  // Pre-set query suggestions
  const suggestions = [
    'COVID-19 vaccine microchips tracking 5G',
    'Apollo 11 moon landing staged in Hollywood studio',
    'Global surface temperatures recorded in 2023',
    'Frontier AI artificial intelligence consciousness evaluations'
  ];

  useEffect(() => {
    // Load directory of trusted sources
    api.getEvidenceSources().then(data => {
      setTrustedSources(data.sources || []);
    }).catch(e => console.error(e));

    // Initial search
    handleSearch(suggestions[0]);
  }, []);

  const handleSearch = async (searchQuery) => {
    const q = searchQuery !== undefined ? searchQuery : query;
    if (!q.trim()) return;

    setLoading(true);
    setError('');

    try {
      const data = await api.searchEvidence(q.trim(), 12);
      setResults(data);
      if (searchQuery !== undefined) setQuery(searchQuery);
    } catch (err) {
      setError('Failed to retrieve evidence records. Please try another query.');
    } finally {
      setLoading(false);
    }
  };

  const supportingCount = results?.supporting_evidence?.length || 0;
  const contradictingCount = results?.contradicting_evidence?.length || 0;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="pb-2 border-b border-surface-border">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Search className="w-6 h-6 text-cyan-accent" />
          <span>Evidentiary Intelligence & Source Explorer</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Query cross-referenced fact-checking archives, peer-reviewed journals, and official institutional statements. Zero synthetic fabrication.
        </p>
      </div>

      {/* Search Input Bar */}
      <div className="glass-panel p-5 rounded-2xl border border-surface-border space-y-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search claims, scientific topics, or rumors to inspect corroborated evidence..."
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold text-xs tracking-wider shadow-glow-cyan transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Search Evidence</span>
              </>
            )}
          </button>
        </form>

        {/* Quick query chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono text-slate-500">Suggested Topics:</span>
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSearch(s)}
              className="text-[11px] px-2.5 py-1 rounded-md bg-surface-light hover:bg-surface-border text-slate-400 hover:text-cyan-300 border border-surface-border transition-all"
            >
              {s.slice(0, 32)}...
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-surface-border pb-3">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'all'
              ? 'bg-cyan-500 text-black font-bold shadow-glow-cyan'
              : 'text-slate-400 hover:text-white bg-surface'
          }`}
        >
          All Retrieved Evidence ({supportingCount + contradictingCount})
        </button>
        <button
          onClick={() => setActiveTab('contradicting')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'contradicting'
              ? 'bg-rose-500 text-white font-bold shadow-[0_0_12px_rgba(239,68,68,0.3)]'
              : 'text-slate-400 hover:text-white bg-surface'
          }`}
        >
          Contradicting Records ({contradictingCount})
        </button>
        <button
          onClick={() => setActiveTab('supporting')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'supporting'
              ? 'bg-emerald-500 text-white font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)]'
              : 'text-slate-400 hover:text-white bg-surface'
          }`}
        >
          Supporting Records ({supportingCount})
        </button>
        <button
          onClick={() => setActiveTab('sources')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ml-auto ${
            activeTab === 'sources'
              ? 'bg-purple-600 text-white font-bold'
              : 'text-slate-400 hover:text-white bg-surface'
          }`}
        >
          Verified Sources Directory ({trustedSources.length})
        </button>
      </div>

      {/* Contradicting & Supporting Evidence Cards */}
      {activeTab !== 'sources' && results && (
        <div className="space-y-6">
          
          {/* Contradicting Section */}
          {(activeTab === 'all' || activeTab === 'contradicting') && results.contradicting_evidence?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <XCircle className="w-4 h-4" />
                <span>Refuting / Contradicting Evidence ({results.contradicting_evidence.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.contradicting_evidence.map((ev, idx) => (
                  <div
                    key={idx}
                    className="glass-panel p-5 rounded-xl border border-rose-900/40 hover:border-rose-700/60 transition-all space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-rose-300 text-xs">{ev.source_name}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                        {ev.credibility_score}% Credibility
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white leading-snug">{ev.title}</h4>

                    <p className="text-xs text-slate-300 leading-relaxed">{ev.snippet}</p>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500 font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {ev.publication_date || 'N/A'}
                      </span>
                      <a
                        href={ev.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cyan-400 hover:underline flex items-center gap-1 font-medium"
                      >
                        <span>Visit Citation</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Supporting Section */}
          {(activeTab === 'all' || activeTab === 'supporting') && results.supporting_evidence?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Corroborating / Supporting Evidence ({results.supporting_evidence.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.supporting_evidence.map((ev, idx) => (
                  <div
                    key={idx}
                    className="glass-panel p-5 rounded-xl border border-emerald-900/40 hover:border-emerald-700/60 transition-all space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-emerald-300 text-xs">{ev.source_name}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                        {ev.credibility_score}% Credibility
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white leading-snug">{ev.title}</h4>

                    <p className="text-xs text-slate-300 leading-relaxed">{ev.snippet}</p>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500 font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {ev.publication_date || 'N/A'}
                      </span>
                      <a
                        href={ev.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cyan-400 hover:underline flex items-center gap-1 font-medium"
                      >
                        <span>Visit Citation</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {results.supporting_evidence?.length === 0 && results.contradicting_evidence?.length === 0 && (
            <div className="text-center py-16 text-slate-400 text-sm">
              No evidence records matched your query. Try searching for verified scientific or historical topics.
            </div>
          )}

        </div>
      )}

      {/* Sources Directory Tab */}
      {activeTab === 'sources' && (
        <div className="space-y-4">
          <div className="text-xs text-slate-400 font-mono">
            Directory of indexed journalistic, governmental, and academic institutions compliant with the International Fact-Checking Network (IFCN) Code of Principles.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {trustedSources.map((source, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-surface/70 border border-surface-border flex items-center justify-between"
              >
                <div>
                  <h5 className="font-semibold text-white text-xs font-mono">{source.domain}</h5>
                  <span className="text-[10px] text-slate-400">{source.verification_tier}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold font-mono text-cyan-300">
                    {source.credibility_score}%
                  </span>
                  <span className="text-[9px] text-slate-500 block uppercase font-mono">Trust Rating</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
