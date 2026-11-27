import React from 'react';

export default function ConfidenceGauge({ score = 0, size = 120, label = 'AI Confidence' }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const normalizedScore = Math.min(100, Math.max(0, score));
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  let strokeColor = '#00F0FF';
  if (normalizedScore >= 80) strokeColor = '#10B981';
  else if (normalizedScore >= 60) strokeColor = '#00F0FF';
  else if (normalizedScore >= 40) strokeColor = '#F59E0B';
  else strokeColor = '#EF4444';

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background Track */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="8"
          />
          {/* Glowing Animated Progress Bar */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke={strokeColor}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 8px ${strokeColor}80)`
            }}
          />
        </svg>

        {/* Inner Readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold tracking-tight text-white font-mono">
            {Math.round(normalizedScore)}
            <span className="text-xs text-slate-400 font-sans ml-0.5">%</span>
          </span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">
            Score
          </span>
        </div>
      </div>
      {label && (
        <span className="mt-2 text-xs font-medium text-slate-300 tracking-wide uppercase">
          {label}
        </span>
      )}
    </div>
  );
}
