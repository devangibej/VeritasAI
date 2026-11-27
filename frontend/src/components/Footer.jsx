import React from 'react';
import { ShieldCheck, ExternalLink, BookOpen, Cpu } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer className="w-full border-t border-surface-border bg-slate-950 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-black">
                <ShieldCheck className="w-4 h-4 text-black" />
              </div>
              <span className="text-base font-extrabold text-white font-mono">
                VERITAS<span className="text-cyan-accent">AI</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              VeritasAI is an advanced multimodal artificial intelligence and media forensics platform engineered for real-time verification of textual claims, manipulated photographs, and synthetic deepfake videos. Built with modular explainable AI architectures.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>College Innovation Capstone • Deep Learning & Digital Forensics</span>
            </div>
          </div>

          {/* Quick Modules Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-white tracking-wider font-semibold">
              Verification Modules
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setActivePage('text-verify')}
                  className="hover:text-cyan-accent transition-colors"
                >
                  NLP Text & Headline Verification
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('image-verify')}
                  className="hover:text-cyan-accent transition-colors"
                >
                  Image Forensics & Error Level Analysis
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('video-verify')}
                  className="hover:text-cyan-accent transition-colors"
                >
                  Deepfake Video Temporal Inspection
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('evidence')}
                  className="hover:text-cyan-accent transition-colors"
                >
                  Live Evidence Retrieval Engine
                </button>
              </li>
            </ul>
          </div>

          {/* Research & Standards */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-white tracking-wider font-semibold">
              Standards & Integrity
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>IFCN Verification Guidelines</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Non-Partisan Corroboration</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Open-Source Digital Forensics</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Explainable AI (XAI) Transparency</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© 2026 VeritasAI Verification Systems. Developed for Academic Research and Media Verification.</p>
          <div className="text-slate-400 font-mono">
            Platform Engine: Python 3.12 / FastAPI / OpenCV / React / Tailwind
          </div>
        </div>
      </div>
    </footer>
  );
}
