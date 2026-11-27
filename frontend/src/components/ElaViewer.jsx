import React, { useState } from 'react';
import { Eye, Layers, Info, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function ElaViewer({ originalUrl, elaUrl, elaData = {} }) {
  const [viewMode, setViewMode] = useState('sideBySide'); // 'sideBySide' | 'original' | 'ela'
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="glass-panel rounded-xl p-5 border border-surface-border">
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-cyan-accent" />
          <h3 className="font-semibold text-white tracking-wide">
            Error Level Analysis (ELA) Inspector
          </h3>
        </div>

        {/* View Mode Toggle Buttons */}
        <div className="flex items-center bg-surface-border/60 p-1 rounded-lg border border-slate-700/60 text-xs">
          <button
            onClick={() => setViewMode('sideBySide')}
            className={`px-3 py-1.5 rounded-md font-medium transition-all ${
              viewMode === 'sideBySide'
                ? 'bg-cyan-500 text-black shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Side-by-Side
          </button>
          <button
            onClick={() => setViewMode('slider')}
            className={`px-3 py-1.5 rounded-md font-medium transition-all ${
              viewMode === 'slider'
                ? 'bg-cyan-500 text-black shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Split Overlay
          </button>
          <button
            onClick={() => setViewMode('original')}
            className={`px-3 py-1.5 rounded-md font-medium transition-all ${
              viewMode === 'original'
                ? 'bg-cyan-500 text-black shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Original
          </button>
          <button
            onClick={() => setViewMode('ela')}
            className={`px-3 py-1.5 rounded-md font-medium transition-all ${
              viewMode === 'ela'
                ? 'bg-cyan-500 text-black shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ELA Only
          </button>
        </div>
      </div>

      {/* Visual Display Container */}
      <div className="relative rounded-lg overflow-hidden bg-black/60 border border-slate-800 flex items-center justify-center min-h-[360px]">
        {viewMode === 'sideBySide' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full p-3">
            <div className="flex flex-col items-center">
              <span className="text-xs uppercase tracking-wider text-slate-400 mb-2 font-mono flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-cyan-400" /> Original Source Media
              </span>
              <div className="relative rounded-lg overflow-hidden border border-slate-700 w-full max-h-[340px] flex items-center justify-center bg-black/80">
                <img
                  src={originalUrl}
                  alt="Original"
                  className="max-h-[340px] w-auto object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-xs uppercase tracking-wider text-cyan-400 mb-2 font-mono flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400" /> ELA Compression Delta Map
              </span>
              <div className="relative rounded-lg overflow-hidden border border-cyan-500/30 w-full max-h-[340px] flex items-center justify-center bg-black/80">
                {elaUrl ? (
                  <img
                    src={elaUrl}
                    alt="ELA Heatmap"
                    className="max-h-[340px] w-auto object-contain"
                  />
                ) : (
                  <div className="p-8 text-center text-slate-500 text-sm">
                    ELA heatmap unavailable for this image stream.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {viewMode === 'slider' && (
          <div className="relative w-full max-h-[420px] overflow-hidden flex items-center justify-center select-none">
            <div className="relative max-h-[420px]">
              {/* Under image (Original) */}
              <img
                src={originalUrl}
                alt="Original"
                className="max-h-[420px] w-auto object-contain block"
              />
              {/* Over image (ELA) clipped by slider */}
              {elaUrl && (
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPos}%` }}
                >
                  <img
                    src={elaUrl}
                    alt="ELA Overlay"
                    className="max-h-[420px] w-auto object-contain block max-w-none"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
              )}

              {/* Slider bar */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-cyan-accent shadow-[0_0_12px_#00F0FF] cursor-ew-resize"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-cyan-400 border-2 border-black flex items-center justify-center shadow-lg">
                  <span className="text-[10px] text-black font-bold">↔</span>
                </div>
              </div>

              {/* Range input transparent overlay */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
              />
            </div>
          </div>
        )}

        {viewMode === 'original' && (
          <div className="p-4 flex items-center justify-center">
            <img
              src={originalUrl}
              alt="Original"
              className="max-h-[400px] w-auto object-contain rounded-lg border border-slate-700"
            />
          </div>
        )}

        {viewMode === 'ela' && (
          <div className="p-4 flex items-center justify-center">
            {elaUrl ? (
              <img
                src={elaUrl}
                alt="ELA"
                className="max-h-[400px] w-auto object-contain rounded-lg border border-cyan-500/40"
              />
            ) : (
              <div className="p-8 text-slate-400">ELA heatmap unavailable.</div>
            )}
          </div>
        )}
      </div>

      {/* Forensic interpretation and metrics footer */}
      <div className="mt-4 pt-3 border-t border-surface-border grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-surface/60 rounded-lg p-3 border border-surface-border">
          <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
            Suspicion Level
          </span>
          <div className="flex items-center gap-2">
            {elaData.anomaly_detected ? (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            )}
            <span
              className={`font-semibold text-sm ${
                elaData.anomaly_detected ? 'text-amber-400' : 'text-emerald-400'
              }`}
            >
              {elaData.suspicion_level || 'Normal'}
            </span>
          </div>
        </div>

        <div className="bg-surface/60 rounded-lg p-3 border border-surface-border">
          <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
            Standard Deviation
          </span>
          <span className="font-mono text-sm text-cyan-300 font-bold">
            {elaData.std_deviation ?? 'N/A'}
          </span>
          <span className="text-[10px] text-slate-400 ml-1.5">(Threshold: &gt; 12.0)</span>
        </div>

        <div className="bg-surface/60 rounded-lg p-3 border border-surface-border">
          <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
            Max Error Delta
          </span>
          <span className="font-mono text-sm text-purple-300 font-bold">
            {elaData.max_error ?? 'N/A'} / 255
          </span>
        </div>
      </div>

      {/* Forensic Disclaimer */}
      <div className="mt-3 text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 flex items-start gap-2">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-300">Forensic Notice:</strong> Error Level Analysis (ELA) identifies differences in JPEG compression ratios across regions. Spliced or modified areas often compress differently, appearing noticeably brighter or darker than the surrounding image. ELA provides investigative indicators, not absolute proof of forgery.
        </p>
      </div>
    </div>
  );
}
