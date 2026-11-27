import React, { useState } from 'react';
import { Film, User, AlertCircle, ShieldAlert, Sparkles, Activity } from 'lucide-react';

export default function VideoFrameInspector({ keyframes = [], timeline = [], metadata = {} }) {
  const [selectedFrameIndex, setSelectedFrameIndex] = useState(0);
  const activeFrame = keyframes[selectedFrameIndex] || keyframes[0];

  if (!keyframes || keyframes.length === 0) {
    return (
      <div className="glass-panel p-6 rounded-xl border border-surface-border text-center text-slate-400">
        <Film className="w-8 h-8 text-slate-600 mx-auto mb-2" />
        No keyframes extracted yet.
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-xl p-5 border border-surface-border">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2.5">
          <Film className="w-5 h-5 text-cyan-accent" />
          <div>
            <h3 className="font-semibold text-white tracking-wide">
              Keyframe Deepfake & Temporal Inspector
            </h3>
            <span className="text-xs text-slate-400">
              Sampled {keyframes.length} keyframes across {metadata.duration_seconds || 0}s duration ({metadata.fps || 30} fps)
            </span>
          </div>
        </div>

        {/* Temporal Risk Legend */}
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]"></span> Natural
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#EF4444]"></span> Suspicious Anomaly
          </span>
        </div>
      </div>

      {/* Main Selected Frame Spotlight & Inspector */}
      {activeFrame && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
          {/* Keyframe Viewport with Face Bounding Box Overlay */}
          <div className="lg:col-span-2 relative bg-black/80 rounded-xl overflow-hidden border border-slate-700/80 flex items-center justify-center min-h-[300px] max-h-[380px]">
            <img
              src={activeFrame.image_url}
              alt={`Frame ${activeFrame.frame_index}`}
              className="max-h-[380px] w-auto object-contain"
            />

            {/* Suspicious frame badge */}
            <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 flex items-center gap-2 text-xs font-mono text-cyan-300">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>Timestamp: {activeFrame.timestamp_sec}s</span>
              <span className="text-slate-500">|</span>
              <span>Frame #{activeFrame.frame_index}</span>
            </div>

            {activeFrame.is_suspicious && (
              <div className="absolute top-3 right-3 bg-rose-500/90 text-white font-semibold px-3 py-1 rounded-full text-xs flex items-center gap-1.5 shadow-[0_0_12px_rgba(239,68,68,0.5)]">
                <ShieldAlert className="w-3.5 h-3.5" /> High Manipulation Risk
              </div>
            )}
          </div>

          {/* Frame Metrics Detail Card */}
          <div className="bg-surface/70 rounded-xl p-4 border border-surface-border flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-3">
                Biometric & Temporal Telemetry
              </h4>

              <div className="space-y-3">
                <div className="bg-surface-light/40 p-2.5 rounded-lg border border-slate-800">
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="text-slate-400">Manipulation Risk:</span>
                    <span
                      className={`font-mono font-bold ${
                        activeFrame.manipulation_risk > 50 ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      {activeFrame.manipulation_risk}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        activeFrame.manipulation_risk > 50 ? 'bg-rose-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${activeFrame.manipulation_risk}%` }}
                    />
                  </div>
                </div>

                <div className="bg-surface-light/40 p-2.5 rounded-lg border border-slate-800">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Faces Detected:</span>
                    <span className="font-mono text-cyan-300 font-semibold flex items-center gap-1">
                      <User className="w-3.5 h-3.5" /> {activeFrame.faces_count || 0}
                    </span>
                  </div>
                </div>

                <div className="bg-surface-light/40 p-2.5 rounded-lg border border-slate-800">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Temporal Motion Delta:</span>
                    <span className="font-mono text-purple-300 font-semibold">
                      {activeFrame.temporal_delta ?? 0}
                    </span>
                  </div>
                </div>

                {activeFrame.faces_data && activeFrame.faces_data.length > 0 && (
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80 text-[11px] text-slate-300 space-y-1">
                    <span className="text-cyan-400 font-medium block">Facial ROI Metrics:</span>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Laplacian Sharpness:</span>
                      <span className="font-mono">{activeFrame.faces_data[0].laplacian_sharpness}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Boundary Blend Ratio:</span>
                      <span className="font-mono">{activeFrame.faces_data[0].boundary_ratio}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className="text-[11px] text-slate-500 italic mt-3 pt-2 border-t border-slate-800">
              Click any frame thumbnail below to inspect its individual optical flow profile.
            </p>
          </div>
        </div>
      )}

      {/* Frame Carousel / Thumbnail Filmstrip */}
      <div>
        <span className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 block">
          Keyframe Timeline Filmstrip
        </span>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 overflow-x-auto pb-2">
          {keyframes.map((kf, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedFrameIndex(idx)}
              className={`relative rounded-lg overflow-hidden border-2 transition-all group flex flex-col items-center bg-black/60 ${
                selectedFrameIndex === idx
                  ? 'border-cyan-400 shadow-glow-cyan scale-105 z-10'
                  : kf.is_suspicious
                  ? 'border-rose-500/80 hover:border-rose-400'
                  : 'border-slate-800 hover:border-slate-600'
              }`}
            >
              <img
                src={kf.image_url}
                alt={`Keyframe ${idx}`}
                className="w-full h-14 object-cover"
              />
              <div className="w-full bg-slate-950/90 py-0.5 text-center text-[10px] font-mono text-slate-400 flex items-center justify-between px-1">
                <span>{kf.timestamp_sec}s</span>
                {kf.is_suspicious && (
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
