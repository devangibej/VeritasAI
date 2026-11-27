import React, { useState, useEffect } from 'react';
import {
  Settings, Database, Cpu, ShieldCheck, Key,
  CheckCircle2, AlertTriangle, Code, ExternalLink, Server
} from 'lucide-react';
import { api } from '../services/api';

export default function SettingsPage() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getHealth().then(data => {
      setHealth(data);
      setLoading(false);
    }).catch(e => {
      console.error(e);
      setLoading(false);
    });
  }, []);

  const endpoints = [
    { method: 'POST', path: '/api/analyze/text', desc: 'NLP semantic extraction, sensationalism index & claim corroboration' },
    { method: 'POST', path: '/api/analyze/image', desc: 'Raw image Error Level Analysis (ELA), EXIF header parsing & OCR' },
    { method: 'POST', path: '/api/analyze/video', desc: 'OpenCV keyframe extraction & facial temporal continuity analysis' },
    { method: 'POST', path: '/api/evidence/search', desc: 'Evidence retrieval from verified public fact-checking repositories' },
    { method: 'GET', path: '/api/history', desc: 'Audit history query with content type and stance verdict filtering' },
    { method: 'GET', path: '/api/reports/{id}', desc: 'Full explainable verification report data' },
    { method: 'GET', path: '/api/reports/{id}/download-pdf', desc: 'Render and stream official cyber-forensic PDF dossier' },
    { method: 'POST', path: '/api/auth/register', desc: 'Register analyst account with bcrypt cryptographic hashing' },
    { method: 'POST', path: '/api/auth/login', desc: 'Authenticate analyst credentials and issue JWT bearer token' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="pb-2 border-b border-surface-border">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-cyan-accent" />
          <span>Platform Architecture & System Settings</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Inspect microservice status, active AI inference engines, database persistence tier, and REST API interfaces.
        </p>
      </div>

      {/* System Health Telemetry Card */}
      <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Server className="w-4 h-4 text-cyan-accent" />
            <span>Backend Runtime Telemetry</span>
          </div>
          <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
            HEALTH STATUS: ONLINE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          
          <div className="p-3.5 rounded-xl bg-surface/60 border border-surface-border">
            <span className="text-slate-400 block font-mono text-[10px] uppercase mb-1">
              Database Persistence Tier
            </span>
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span className="text-white font-semibold">
                {health?.database?.engine || 'MongoDB 7.x / Resilient Store'}
              </span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              {health?.database?.connected_to_mongodb ? 'Connected to local MongoDB service' : 'Operating with local persistent fallback file'}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-surface/60 border border-surface-border">
            <span className="text-slate-400 block font-mono text-[10px] uppercase mb-1">
              Forensic Image Engine
            </span>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              <span className="text-white font-semibold">PIL & OpenCV ELA</span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Discrete Cosine Transform (DCT) Error Analysis
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-surface/60 border border-surface-border">
            <span className="text-slate-400 block font-mono text-[10px] uppercase mb-1">
              Video Biometrics Engine
            </span>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span className="text-white font-semibold">Haar Cascades + Optical Flow</span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Temporal SSIM and facial edge gradients
            </span>
          </div>

        </div>
      </div>

      {/* REST API Endpoints Specification Card */}
      <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Code className="w-4 h-4 text-cyan-accent" />
            <span>Documented REST API Endpoints</span>
          </div>
          <a
            href="http://127.0.0.1:8000/api/docs"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-mono"
          >
            <span>Swagger UI Documentation</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="space-y-2">
          {endpoints.map((ep, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-2.5 font-mono">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    ep.method === 'POST'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : ep.method === 'DELETE'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}
                >
                  {ep.method}
                </span>
                <span className="font-semibold text-white">{ep.path}</span>
              </div>
              <span className="text-slate-400 text-[11px] font-sans">
                {ep.desc}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Disclosures & Project Context */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400 space-y-2">
        <h4 className="text-white font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan-accent" />
          <span>Academic Project & Research Standards Disclosure</span>
        </h4>
        <p className="leading-relaxed">
          VeritasAI is engineered as an innovative college project representing a production-grade multimodal fact-checking and media manipulation verification system. The platform strictly adheres to ethical verification principles: it avoids fabricating sources, clearly demarcates uncertain or low-confidence results, and provides transparent explanations and Error Level Analysis visualizations for forensic auditing.
        </p>
      </div>

    </div>
  );
}
