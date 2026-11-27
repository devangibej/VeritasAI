import React, { useState } from 'react';
import {
  Image as ImageIcon, Upload, FileText, AlertTriangle, ShieldCheck,
  Layers, Info, Sparkles, Activity, CheckCircle2, Camera, Cpu, Eye
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import ConfidenceGauge from '../components/ConfidenceGauge';
import ElaViewer from '../components/ElaViewer';
import { api } from '../services/api';

export default function ImageVerification({ onOpenReport }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [progressStage, setProgressStage] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // Handle local file selection
  const handleFileChange = (file) => {
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Unsupported file type. Please upload JPG, PNG, or WEBP.');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError('File exceeds 50MB limit.');
      return;
    }

    setError('');
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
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
      setError('Please choose or drag-and-drop an image to verify.');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    const stages = [
      'Extracting and parsing EXIF telemetry...',
      'Computing DCT quantization & Error Level Analysis (ELA)...',
      'Running Laplacian local noise & splice consistency analysis...',
      'Evaluating frequency domain (FFT) synthetic patterns...',
      'Executing OCR scanner for embedded text...'
    ];

    let stageIdx = 0;
    setProgressStage(stages[0]);
    const interval = setInterval(() => {
      stageIdx++;
      if (stageIdx < stages.length) {
        setProgressStage(stages[stageIdx]);
      }
    }, 450);

    try {
      const data = await api.analyzeImage(selectedFile, notes);
      clearInterval(interval);
      setResult(data);
    } catch (err) {
      clearInterval(interval);
      setError(err.message || 'Image forensic analysis failed.');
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
          <ImageIcon className="w-6 h-6 text-cyan-accent" />
          <span>Image Forensics & Error Level Analysis Lab</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Detect digital image splicing, re-compression anomalies, EXIF software traces, and AI-generation artifacts.
        </p>
      </div>

      {/* Upload Zone & Controls */}
      <div className="glass-panel p-6 rounded-2xl border border-surface-border space-y-5">
        
        {/* Drag and Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
            isDragging
              ? 'border-cyan-400 bg-cyan-500/10 shadow-glow-cyan'
              : 'border-slate-700/80 hover:border-cyan-500/40 bg-surface/40'
          }`}
          onClick={() => document.getElementById('imageFileInput').click()}
        >
          <input
            id="imageFileInput"
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files[0])}
          />

          <div className="flex flex-col items-center justify-center">
            {previewUrl ? (
              <div className="space-y-3">
                <img
                  src={previewUrl}
                  alt="Upload preview"
                  className="max-h-48 rounded-xl border border-slate-700 object-contain shadow-lg mx-auto"
                />
                <div className="text-xs text-slate-300 font-mono">
                  {selectedFile?.name} ({(selectedFile?.size / 1024).toFixed(1)} KB)
                </div>
                <span className="text-[11px] text-cyan-400 underline">
                  Click or drop to replace image
                </span>
              </div>
            ) : (
              <>
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-accent mb-3 shadow-glow-cyan">
                  <Upload className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">
                  Drag & Drop Image or Click to Browse
                </h3>
                <p className="text-xs text-slate-400 max-w-sm mb-2">
                  Supports JPG, JPEG, PNG, and WEBP formats (up to 50MB)
                </p>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  Lossless Raw Forensic Ingestion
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
            Engine: DCT Quantization • ELA • Laplacian Gradient • EXIF Parsing
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={loading || !selectedFile}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all flex items-center gap-2 disabled:opacity-50 ml-auto"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Scanning Image...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Execute Forensic Scan</span>
              </>
            )}
          </button>
        </div>

        {/* Progress Pipeline Notification */}
        {loading && (
          <div className="p-4 rounded-xl bg-surface-light/40 border border-cyan-500/30 space-y-2 animate-pulse">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-accent animate-spin" />
                {progressStage}
              </span>
              <span>PROCESSING</span>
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

            {/* Quick Metadata summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 text-xs">
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Dimensions</span>
                <span className="text-white font-mono font-bold">{result.file_metadata?.dimensions || 'N/A'}</span>
              </div>
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Format</span>
                <span className="text-white font-mono font-bold">{result.file_metadata?.format || 'JPEG'}</span>
              </div>
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">Software Trace</span>
                <span className="text-cyan-300 font-mono font-bold truncate block">
                  {result.exif_analysis?.software_signature || 'None detected'}
                </span>
              </div>
              <div className="bg-surface-light/30 p-3 rounded-xl border border-surface-border">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">File Size</span>
                <span className="text-white font-mono font-bold">{result.file_metadata?.file_size_kb || 0} KB</span>
              </div>
            </div>
          </div>

          {/* Interactive ELA Heatmap Viewer Component */}
          <ElaViewer
            originalUrl={result.image_url}
            elaUrl={result.ela_analysis?.ela_image_url}
            elaData={result.ela_analysis}
          />

          {/* Forensic Telemetry & Indicators */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* EXIF Metadata Card */}
            <div className="glass-panel p-5 rounded-2xl border border-surface-border space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-surface-border">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Camera className="w-4 h-4 text-cyan-accent" />
                  <span>EXIF & Provenance Telemetry</span>
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  {result.exif_analysis?.has_exif ? 'EXIF Header Present' : 'Metadata Stripped'}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between p-2 rounded bg-surface/60 border border-surface-border">
                  <span className="text-slate-400">Camera Device:</span>
                  <span className="font-mono text-white">
                    {result.exif_analysis?.camera_make} {result.exif_analysis?.camera_model}
                  </span>
                </div>
                <div className="flex justify-between p-2 rounded bg-surface/60 border border-surface-border">
                  <span className="text-slate-400">Recorded Timestamp:</span>
                  <span className="font-mono text-white">{result.exif_analysis?.date_time_original}</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-surface/60 border border-surface-border">
                  <span className="text-slate-400">Editing Flag:</span>
                  <span className={`font-mono font-bold ${result.exif_analysis?.is_software_edited ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {result.exif_analysis?.is_software_edited ? 'Detected Post-Processing' : 'Clean Header'}
                  </span>
                </div>

                {result.exif_analysis?.flags && result.exif_analysis.flags.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 space-y-1">
                    <span className="font-bold block">Telemetry Warnings:</span>
                    {result.exif_analysis.flags.map((flag, idx) => (
                      <p key={idx}>• {flag}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Noise Gradient & Synthetic Texture Card */}
            <div className="glass-panel p-5 rounded-2xl border border-surface-border space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-surface-border">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>Laplacian Noise & Synthetic Analysis</span>
                </h3>
                <span className="text-[11px] font-mono text-cyan-300">OpenCV Vision</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between p-2 rounded bg-surface/60 border border-surface-border">
                  <span className="text-slate-400">Laplacian Sharpness Variance:</span>
                  <span className="font-mono text-white">{result.noise_analysis?.laplacian_variance}</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-surface/60 border border-surface-border">
                  <span className="text-slate-400">Quadrant Variance Consistency:</span>
                  <span className="font-mono text-white">Ratio {result.noise_analysis?.quadrant_variance_ratio}</span>
                </div>
                <div className="flex justify-between p-2 rounded bg-surface/60 border border-surface-border">
                  <span className="text-slate-400">AI Generation Synthetic Artifacts:</span>
                  <span className="font-semibold text-cyan-300">
                    {result.noise_analysis?.synthetic_texture_indicators || 'Low Likelihood'}
                  </span>
                </div>

                {result.ocr_analysis?.has_text && (
                  <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-slate-300 space-y-1">
                    <span className="font-bold text-cyan-400 block">OCR Extracted Text:</span>
                    <p className="font-sans italic">{result.ocr_analysis.extracted_text}</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Forensic Manipulation Indicators List */}
          {result.manipulation_indicators && result.manipulation_indicators.length > 0 && (
            <div className="glass-panel p-5 rounded-2xl border border-rose-900/30 space-y-3">
              <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>Detected Manipulation Indicators ({result.manipulation_indicators.length})</span>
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

          {/* Forensic Disclaimer */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs flex items-start gap-2.5 text-slate-400">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-300">Technical Note:</strong> ELA, compression heatmaps, and EXIF flags evaluate inconsistencies in file data. They represent investigative leads and cannot independently guarantee intentional malicious fabrication without secondary corroboration.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
