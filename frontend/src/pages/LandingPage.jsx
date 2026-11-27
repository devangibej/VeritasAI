import React from 'react';
import {
  ShieldCheck, FileText, Image as ImageIcon, Video, Search,
  CheckCircle2, ArrowRight, Sparkles, Layers, Cpu, Eye,
  BarChart3, FileSpreadsheet, Lock, Activity, Database, AlertTriangle
} from 'lucide-react';

export default function LandingPage({ setActivePage }) {
  const stats = [
    { label: 'Multimodal Accuracy Benchmark', value: '94.2%', sub: 'Synthesized multimodal evaluation' },
    { label: 'Corroborated Knowledge Records', value: '250K+', sub: 'Indexed fact-checked repository' },
    { label: 'Average Processing Speed', value: '1.4s', sub: 'Optimized inference latency' },
    { label: 'Digital Forensics Signals', value: '28+', sub: 'ELA, EXIF, Biometrics & NLP metrics' },
  ];

  const features = [
    {
      icon: FileText,
      title: 'AI-Powered Text Verification',
      desc: 'Performs semantic claim decomposition, sensationalism scoring, subjectivity ratio assessment, and cross-checks statements against verified news archives.',
      tag: 'NLP Forensics',
      action: 'text-verify'
    },
    {
      icon: ImageIcon,
      title: 'Image Manipulation Detection',
      desc: 'Executes genuine Error Level Analysis (ELA), EXIF software metadata audit, frequency spectrum Laplacian analysis, and OCR meme text extraction.',
      tag: 'Computer Vision',
      action: 'image-verify'
    },
    {
      icon: Video,
      title: 'Deepfake Video Analysis',
      desc: 'Extracts temporal keyframes, tracks biometric facial boundary blending, evaluates inter-frame optical flow consistency, and flags synthetic face swaps.',
      tag: 'Temporal Biometrics',
      action: 'video-verify'
    },
    {
      icon: Search,
      title: 'Evidence-Based Fact Checking',
      desc: 'Retrieves corroborating citations from high-credibility global institutions, separating supporting evidence from contradicting debunks with transparency.',
      tag: 'Real-Time Retrieval',
      action: 'evidence'
    },
    {
      icon: Layers,
      title: 'Explainable AI Reports',
      desc: 'Transparent reasoning dossiers providing confidence breakdown, highlighted claims, forensic artifacts, decision rationale, and exportable PDF dossiers.',
      tag: 'XAI Architecture',
      action: 'dashboard'
    },
    {
      icon: Lock,
      title: 'Secure Forensic Architecture',
      desc: 'Role-based analyst authentication, tamper-evident history records, MongoDB storage with resilient offline fallback, and privacy-preserving analysis.',
      tag: 'Enterprise Security',
      action: 'settings'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Upload or Submit Content',
      desc: 'Paste a news headline, article excerpt, URL, high-resolution photograph, or video clip directly into the analysis suite.'
    },
    {
      step: '02',
      title: 'AI Forensic Analysis',
      desc: 'Deep learning models deconstruct text for sensationalism, generate ELA compression heatmaps, and analyze video temporal continuity.'
    },
    {
      step: '03',
      title: 'Evidence Retrieval',
      desc: 'The engine cross-references extracted claims against international fact-checking organizations and academic journals.'
    },
    {
      step: '04',
      title: 'Verification Dossier Generated',
      desc: 'The system renders an explainable report detailing confidence scores, manipulation severity, supporting evidence, and downloadable PDFs.'
    }
  ];

  return (
    <div className="relative overflow-hidden cyber-grid">
      
      {/* Background Lighting Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[550px] radial-glow-cyan pointer-events-none" />
      <div className="absolute top-40 right-10 w-[450px] h-[450px] radial-glow-purple pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
        
        {/* Top Intelligence Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-accent mb-6 shadow-glow-cyan animate-pulse-slow">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="font-mono font-medium tracking-wide">Next-Generation Multimodal Forensics Suite</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6">
          Truth Deserves <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Verification.</span>
        </h1>

        {/* Subheading */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-10">
          An intelligent multimodal AI platform that analyzes text, images, and videos to uncover misinformation, detect media manipulation, and provide evidence-backed verification.
        </p>

        {/* Hero Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => setActivePage('text-verify')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-sm tracking-wide shadow-glow-cyan transition-all flex items-center justify-center gap-2 group"
          >
            <ShieldCheck className="w-5 h-5 text-black" />
            <span>Start Verification</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          
          <button
            onClick={() => {
              const el = document.getElementById('features');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-surface-light border border-surface-border hover:border-cyan-500/40 text-slate-200 hover:text-white font-semibold text-sm transition-all"
          >
            Explore Technology
          </button>
        </div>

        {/* Animated Visual: Interactive Multimodal AI Core Representation */}
        <div className="relative max-w-4xl mx-auto rounded-2xl glass-panel-glow p-6 sm:p-8 border border-cyan-500/30 overflow-hidden shadow-2xl">
          <div className="scanner-line pointer-events-none"></div>

          {/* Top Panel Controls */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-surface-border text-xs font-mono">
            <div className="flex items-center gap-2 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-accent animate-ping"></span>
              <span>NEURAL PIPELINE ACTIVE: MULTIMODAL INGESTION</span>
            </div>
            <span className="text-slate-400 hidden sm:inline">SHA-256 PROVENANCE VERIFIED</span>
          </div>

          {/* Three Modality Ingestion Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            
            {/* Text Node */}
            <div
              onClick={() => setActivePage('text-verify')}
              className="p-4 rounded-xl bg-surface/80 border border-surface-border hover:border-cyan-500/50 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:text-cyan-accent">
                  <FileText className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  96% Confidence
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1 group-hover:text-cyan-accent transition-colors">
                Textual Claims
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                Decomposing assertions, named entities, and clickbait sensationalism scores.
              </p>
              <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1">
                <span>Inspect Engine</span> <ArrowRight className="w-3 h-3" />
              </div>
            </div>

            {/* Image Node */}
            <div
              onClick={() => setActivePage('image-verify')}
              className="p-4 rounded-xl bg-surface/80 border border-surface-border hover:border-cyan-500/50 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:text-cyan-accent">
                  <ImageIcon className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  ELA Scan
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1 group-hover:text-cyan-accent transition-colors">
                Image Forensics
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                Pixel-level Error Level Analysis, EXIF metadata inspection & noise gradients.
              </p>
              <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1">
                <span>View Heatmap</span> <ArrowRight className="w-3 h-3" />
              </div>
            </div>

            {/* Video Node */}
            <div
              onClick={() => setActivePage('video-verify')}
              className="p-4 rounded-xl bg-surface/80 border border-surface-border hover:border-cyan-500/50 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-lg bg-purple-500/10 text-purple-400 group-hover:text-cyan-accent">
                  <Video className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Biometrics
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1 group-hover:text-cyan-accent transition-colors">
                Deepfake Videos
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                Inter-frame optical flow consistency and facial boundary warping evaluation.
              </p>
              <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1">
                <span>Analyze Frames</span> <ArrowRight className="w-3 h-3" />
              </div>
            </div>

          </div>

          {/* Live System Pipeline Terminal Log */}
          <div className="mt-5 p-3 rounded-xl bg-black/60 border border-slate-800 text-left font-mono text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>Pipeline: Evidence Cross-Referenced against IFCN / Reuters / CDC Repositories</span>
            </div>
            <span className="text-[11px] text-cyan-300 font-mono">Status: Ready</span>
          </div>

        </div>

      </section>

      {/* STATS SECTION */}
      <section className="border-y border-surface-border bg-surface/40 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((s, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-surface-light/30 border border-surface-border">
                <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-blue-400 font-mono block mb-1">
                  {s.value}
                </span>
                <span className="text-xs font-semibold text-white block mb-0.5">
                  {s.label}
                </span>
                <span className="text-[11px] text-slate-400">
                  {s.sub}
                </span>
              </div>
            ))}
          </div>

          {/* Academic Transparency Label */}
          <div className="mt-6 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400/80" />
            <span>Note: Statistics shown above represent illustrative demonstration benchmarks for research presentation.</span>
          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-cyan-accent font-semibold block mb-2">
            Comprehensive Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Advanced Verification Architecture
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Engineered to overcome the vulnerabilities of single-modality fact-checkers through deep cross-modal reasoning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                onClick={() => setActivePage(feat.action)}
                className="glass-panel-interactive rounded-2xl p-6 border border-surface-border cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-accent group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-cyan-accent transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-surface-border/60 flex items-center justify-between text-xs font-mono text-cyan-400">
                  <span>Launch Tool</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="border-t border-surface-border bg-slate-950/60 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-accent font-semibold block mb-2">
              Forensic Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              How VeritasAI Verifies Digital Media
            </h2>
            <p className="text-slate-400 text-sm mt-3">
              Four structured stages ensuring zero hallucinations, multi-source corroboration, and complete explainability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-surface/60 border border-surface-border relative overflow-hidden"
              >
                <div className="text-4xl font-extrabold font-mono text-cyan-500/20 mb-3">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Call to Action */}
          <div className="mt-16 text-center">
            <button
              onClick={() => setActivePage('dashboard')}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-sm tracking-wide shadow-glow-cyan transition-all inline-flex items-center gap-2"
            >
              <span>Access Main Intelligence Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
