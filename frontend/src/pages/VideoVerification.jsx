import React, { useState } from 'react';
import {
  Video, Upload, Sparkles, AlertTriangle, ShieldCheck,
  Activity, Film, Layers, Play, Info
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import ConfidenceGauge from '../components/ConfidenceGauge';
import VideoFrameInspector from '../components/VideoFrameInspector';
import { api } from '../services/api';

export default function VideoVerification({ onOpenReport }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progressStage, setProgressStage] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (file) => {
    if (!file) return;
    const validTypes = ['video/mp4', 'video/quicktime', 'video/webm'];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(mp4|mov|webm)$/i)) {
      setError('Unsupported video format. Please upload MP4, MOV, or WEBM.');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError('File exceeds 50MB limit.');
      return;
    }

    setError('');
    setSelectedFile(file);
    const objUrl = URL.createObjectURL(file);
    setVideoPreviewUrl(objUrl);
    setResult(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleRunAnalysis = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please choose or drag-and-drop a video file.');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    const stages = [
      'Extracting frame sequences via OpenCV stream pipeline...',
      'Running Haar Cascade face detection and landmark isolation...',
      'Analyzing inter-frame optical flow and temporal flicker...',
      'Inspecting facial boundary blending and color warp anomalies...',
      'Synthesizing deepfake risk timeline and keyframe dossier...'
    ];

    let stageIdx = 0;
    setProgressStage(stages[0]);
    const interval = setInterval(() => {
      stageIdx++;
      if (stageIdx < stages.length) {
        setProgressStage(stages[stageIdx]);
      }
    }, 550);

    try {
      const data = await api.analyzeVideo(selectedFile);
      clearInterval(interval);
      setResult(data);
    } catch (err) {
      clearInterval(interval);
      setError(err.message || 'Video deepfake analysis failed.');
    } finally {
      setLoading(false);
      setProgressStage('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="pb-2 border-b border-surface-border">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Video className="w-6 h-6 text-cyan-accent" />
          <span>Deepfake Video & Temporal Consistency Suite</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Detect face swaps, AI synthetic lip-sync, and frame-to-frame temporal jitter across video sequences.
        </p>
      </div>

      {/* Upload & Inspection Panel */}
      <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-5">
        
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
            isDragging
              ? 'border-cyan-400 bg-cyan-500/10 shadow-glow-cyan'
              : 'border-slate-700/80 hover:border-cyan-500/40 bg-surface/40'
          }`}
          onClick={() => document.getElementById('videoFileInput').click()}
        >
          <input
            id="videoFileInput"
            type="file"
            accept=".mp4,.mov,.webm"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files[0])}
          />

          <div className="flex flex-col items-center justify-center">
            {videoPreviewUrl ? (
              <div className="space-y-3">
                <video
                  src={videoPreviewUrl}
                  controls
                  className="max-h-56 rounded-xl border border-slate-700 object-contain shadow-lg mx-auto"
                />
                <div className="text-xs text-slate-300 font-mono">
                  {selectedFile?.name} ({(selectedFile?.size / (1024 * 1024)).toFixed(2)} MB)
                </div>
                <span className="text-[11px] text-cyan-400 underline">
                  Click or drop to replace video
                </span>
              </div>
            ) : (
              <>
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-accent mb-3 shadow-glow-cyan">
                  <Video className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">
                  Drag & Drop Video Clip or Click to Browse
                </h3>
                <p className="text-xs text-slate-400 max-w-sm mb-2">
                  Supports MP4, MOV, and WEBM formats (up to 50MB)
                </p>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  OpenCV Keyframe Sampling Engine
                </span>
              </>
            )}
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-xs text-slate-400 font-mono hidden sm:block">
            Pipeline: Keyframe Extraction • Facial ROI • Optical Flow Delta • Anomaly Map
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={loading || !selectedFile}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all flex items-center gap-2 disabled:opacity-50 ml-auto"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Scanning Video Stream...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Execute Deepfake Inspection</span>
              </>
            )}
          </button>
        </div>

        {/* Progress Pipeline Animation */}
        {loading && (
          <div className="p-4 rounded-xl bg-surface-light/40 border border-cyan-500/30 space-y-2 animate-pulse">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-accent animate-spin" />
                {progressStage}
              </span>
              <span>COMPUTING</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-accent animate-pulse w-4/5 rounded-full" />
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
                  {result.overall_assessment || result.title}
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {result.decision_explanation}
                </p>
              </div>

              {/* Confidence Gauge & Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-6 shrink-0">
                <ConfidenceGauge score={result.confidence_score} size={120} label="Authenticity Score" />

                <div className="flex flex-col gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => onOpenReport(result)}
                    className="px-4 py-2 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500 hover:text-black font-semibold text-xs transition-all shadow-glow-cyan text-center"
                  >
                    Open Full Dossier
                  </button>
                </div>
              </div>

            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 text-xs">
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Deepfake Risk</span>
                <span className={`font-mono font-bold ${result.deepfake_probability > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {result.deepfake_probability}%
                </span>
              </div>
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Temporal Consistency</span>
                <span className="text-cyan-300 font-mono font-bold">{result.temporal_consistency_score}%</span>
              </div>
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Duration & FPS</span>
                <span className="text-white font-mono font-bold">
                  {result.video_metadata?.duration_seconds}s @ {result.video_metadata?.fps} fps
                </span>
              </div>
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Frames Sampled</span>
                <span className="text-white font-mono font-bold">
                  {result.keyframes?.length || 0} Keyframes
                </span>
              </div>
            </div>
          </div>

          {/* Keyframe Inspector & Frame Clicker Component */}
          <VideoFrameInspector
            keyframes={result.keyframes}
            timeline={result.timeline}
            metadata={result.video_metadata}
          />

          {/* Manipulation Indicators */}
          {result.manipulation_indicators && result.manipulation_indicators.length > 0 && (
            <div className="glass-panel p-5 rounded-2xl border border-rose-900/30 space-y-3">
              <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>Detected Biometric & Temporal Anomalies ({result.manipulation_indicators.length})</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.manipulation_indicators.map((ind, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-900/40 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-rose-200">{ind.type}</span>
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px]">
                        {ind.severity}
                      </span>
                    </div>
                    <p className="text-slate-300">{ind.description}</p>
                    {ind.technical_detail && (
                      <p className="font-mono text-[10px] text-slate-400">
                        {ind.technical_detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs flex items-start gap-2.5 text-slate-400">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-300">Biometric Notice:</strong> Optical flow variance and Haar cascade boundary metrics assist in detecting video manipulations. Video compression codecs (e.g. H.264/HEVC) and camera motion naturally introduce artifacts that must be cross-verified.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
