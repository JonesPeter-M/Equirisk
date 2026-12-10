import React, { useState } from 'react';
import { ElNinoScenario } from '../types/risk';
import { SCENARIO_MULTIPLIERS } from '../utils/calculator';
import { Sliders, CheckCircle2, Sun, Scale } from './Icons';

interface ScenarioControlBarProps {
  scenario: ElNinoScenario;
  onScenarioChange: (scenario: ElNinoScenario) => void;
  dataSourceMode: 'live_weather' | 'scenario_simulation';
  onToggleDataSourceMode: (mode: 'live_weather' | 'scenario_simulation') => void;
  onOpenWeatherSettings?: () => void;
  onOpenCompare?: () => void;
}

export const ScenarioControlBar: React.FC<ScenarioControlBarProps> = ({
  scenario,
  onScenarioChange,
  dataSourceMode,
  onToggleDataSourceMode,
  onOpenWeatherSettings,
  onOpenCompare,
}) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const activeDetails = SCENARIO_MULTIPLIERS[scenario];

  const handleSelectScenario = (newScenario: ElNinoScenario) => {
    onScenarioChange(newScenario);
    setToastMessage(
      `${SCENARIO_MULTIPLIERS[newScenario].label} applied (${SCENARIO_MULTIPLIERS[newScenario].hazardMult}x multiplier). Planning simulation.`
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSwitchMode = (mode: 'live_weather' | 'scenario_simulation') => {
    onToggleDataSourceMode(mode);
    if (mode === 'live_weather') {
      setToastMessage(
        'Live Observed Weather Grounding active: Values derived from observed Tamil Nadu meteorological telemetry.'
      );
    } else {
      setToastMessage(
        'El Niño Disaster Simulation mode active: Simulating acute regional drought & heat stress.'
      );
    }
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="bg-white border border-[#DCE5DF] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
      {/* Top Operating Mode Selector */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-[#DCE5DF]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#143326]">
            Telemetry Mode:
          </span>
          <div className="inline-flex p-1 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF]">
            <button
              onClick={() => handleSwitchMode('live_weather')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 min-h-[36px] ${
                dataSourceMode === 'live_weather'
                  ? 'bg-[#143326] text-white font-bold'
                  : 'text-[#475569] hover:text-[#143326]'
              }`}
            >
              <Sun className="w-3.5 h-3.5 shrink-0" />
              <span>Live Observed Telemetry</span>
            </button>
            <button
              onClick={() => handleSwitchMode('scenario_simulation')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 min-h-[36px] ${
                dataSourceMode === 'scenario_simulation'
                  ? 'bg-[#B7791F] text-white font-bold'
                  : 'text-[#475569] hover:text-[#143326]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 shrink-0" />
              <span>El Niño Simulation</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenCompare && (
            <button
              onClick={onOpenCompare}
              className="text-xs text-[#143326] hover:bg-[#E7EFEA] font-bold flex items-center gap-1.5 cursor-pointer transition-colors px-3.5 py-2 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] min-h-[38px]"
            >
              <Scale className="w-3.5 h-3.5 shrink-0" />
              <span>Compare Matrix</span>
            </button>
          )}
          {onOpenWeatherSettings && (
            <button
              onClick={onOpenWeatherSettings}
              className="text-xs text-[#143326] hover:bg-[#E7EFEA] font-bold flex items-center gap-1.5 cursor-pointer transition-colors px-3.5 py-2 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] min-h-[38px]"
            >
              <Sliders className="w-3.5 h-3.5 shrink-0" />
              <span>Weather API & Datasets</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode Controls */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {dataSourceMode === 'live_weather' ? (
          <>
            <div className="space-y-1 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display font-bold text-[#143326] text-sm">
                  Real-Time Meteorological Grounding
                </span>
                <span className="text-xs text-[#94A3B8]">·</span>
                <span className="text-xs text-[#1F513B] font-semibold">
                  Stable Seasonal Baseline (Moderate)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Risk indices are calibrated against observed Tamil Nadu station telemetry. Moderate rainfall deficits and seasonal temperatures reflect grounded operational conditions.
              </p>
            </div>
            <div className="text-xs font-mono text-[#143326] px-3.5 py-2 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] font-semibold shrink-0">
              Ground State: <strong>Moderate Hazard (32-42/100)</strong>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-1 max-w-md">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display font-bold text-[#143326] text-sm">
                  El Niño Hazard Intensity Simulator
                </span>
                <span className="text-xs text-[#94A3B8]">·</span>
                <span className="text-xs text-[#B7791F] font-semibold">
                  Stress-Testing Model
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {activeDetails.desc}
              </p>
            </div>

            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="bg-[#F4F7F5] p-1 rounded-xl border border-[#DCE5DF] flex items-center justify-between">
                <button
                  onClick={() => handleSelectScenario('weak')}
                  className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                    scenario === 'weak'
                      ? 'bg-white text-[#143326] border border-[#DCE5DF] font-bold shadow-xs'
                      : 'text-[#475569] hover:text-[#143326]'
                  }`}
                >
                  Weak (0.85×)
                </button>
                <button
                  onClick={() => handleSelectScenario('moderate')}
                  className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                    scenario === 'moderate'
                      ? 'bg-amber-50 text-[#B7791F] border border-amber-300 font-bold shadow-xs'
                      : 'text-[#475569] hover:text-[#143326]'
                  }`}
                >
                  Moderate (1.0×)
                </button>
                <button
                  onClick={() => handleSelectScenario('strong')}
                  className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                    scenario === 'strong'
                      ? 'bg-rose-50 text-rose-800 border border-rose-300 font-bold shadow-xs'
                      : 'text-[#475569] hover:text-rose-700'
                  }`}
                >
                  Strong (1.25×)
                </button>
              </div>
              <div className="text-xs font-mono text-[#475569] px-3.5 py-2 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] text-center">
                Multiplier: <strong className="text-[#143326]">{activeDetails.hazardMult}× Hazard</strong>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Floating Status Notification */}
      {toastMessage && (
        <div className="p-3 rounded-xl bg-[#EDF3EF] border border-[#DCE5DF] text-xs sm:text-sm text-[#143326] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1F513B] shrink-0" />
            <span className="font-medium">{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-[#475569] hover:text-[#143326] font-bold text-xs cursor-pointer p-1"
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};
