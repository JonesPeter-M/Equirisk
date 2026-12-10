import React, { useState, useEffect } from 'react';
import { AppLogo } from './AppLogo';
import { ArrowRight } from './Icons';
import { RollingHillsFooter } from './NatureScenery';

interface LaunchLoadingScreenProps {
  onComplete: () => void;
  customLogoUrl?: string | null;
}

export const LaunchLoadingScreen: React.FC<LaunchLoadingScreenProps> = ({
  onComplete,
  customLogoUrl,
}) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const totalDuration = 3000; // Exactly 3 seconds
    const intervalMs = 30;
    const step = 100 / (totalDuration / intervalMs);
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalMs);

    const stage1Timer = setTimeout(() => setStage(1), 1000);
    const stage2Timer = setTimeout(() => setStage(2), 2000);
    const completeTimer = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        onComplete();
      }, 350);
    }, totalDuration);

    return () => {
      clearInterval(timer);
      clearTimeout(stage1Timer);
      clearTimeout(stage2Timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const stages = [
    {
      label: 'Initializing EquiRisk Core & Tamil Nadu District Geometries...',
      tag: 'System Boot',
    },
    {
      label: 'Connecting to Live WeatherAPI Telemetry & IMD Baseline Models...',
      tag: 'Station Telemetry',
    },
    {
      label: 'Calibrating Equity-Adjusted Composite Vulnerability Matrices...',
      tag: 'Risk Analytics',
    },
  ];

  const currentStageInfo = stages[stage] || stages[2];
  const remainingSeconds = Math.max(0, Math.ceil((3000 - (progress / 100) * 3000) / 1000));

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF8F1] text-[#24332B] transition-opacity duration-300 overflow-hidden ${
        isFadingOut ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg px-6 w-full mb-12">
        {/* Logo Container */}
        <div className="relative mb-6">
          <AppLogo size="hero" customLogoUrl={customLogoUrl} className="relative z-10" />
        </div>

        {/* Branding Titles */}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1B4332] mb-2 flex items-center gap-2 justify-center">
          <span>EquiRisk</span>
        </h1>
        <p className="text-base text-[#53635A] font-medium mb-8">
          Tamil Nadu Climate Equity Decision Support System
        </p>

        {/* 3-Second Smooth Progress Bar Card */}
        <div className="w-full bg-white border border-[#D8E6D5] rounded-2xl p-6 shadow-sm mb-4">
          <div className="flex items-center justify-between text-xs mb-3">
            <span className="font-semibold text-[#2D6A4F] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-ping" />
              <span>{currentStageInfo.tag}</span>
            </span>
            <span className="font-mono text-[#1B4332] font-bold text-sm">
              {Math.min(100, Math.round(progress))}%
            </span>
          </div>

          {/* Bar track */}
          <div className="w-full h-3 bg-[#D8E6D5]/40 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-[#2D6A4F] rounded-full transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 text-left">
            <p className="text-xs text-[#53635A] truncate">
              {currentStageInfo.label}
            </p>
          </div>
        </div>

        {/* Countdown & Skip */}
        <div className="flex items-center justify-between w-full px-2 text-xs text-[#53635A]">
          <span className="font-medium">
            {remainingSeconds > 0 ? `Loading in ${remainingSeconds}s...` : 'Ready!'}
          </span>
          <button
            onClick={() => {
              setIsFadingOut(true);
              setTimeout(onComplete, 150);
            }}
            className="hover:text-[#1B4332] text-[#2D6A4F] font-semibold flex items-center gap-1 cursor-pointer min-h-[44px] px-2"
          >
            <span>Skip into platform</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Layered Rolling Green Hills Graphic at Base */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none z-0">
        <RollingHillsFooter className="w-full h-24 sm:h-32 opacity-80" />
      </div>
    </div>
  );
};
