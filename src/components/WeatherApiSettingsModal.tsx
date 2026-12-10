import React, { useState, useEffect } from 'react';
import { CustomWeatherApiConfig, testWeatherApiKey } from '../services/weatherService';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sliders,
  Flame,
  Building,
  HeartPulse,
} from './Icons';

interface WeatherApiSettingsModalProps {
  onClose: () => void;
  dataSourceMode: 'live_weather' | 'scenario_simulation';
  onToggleDataSourceMode: (mode: 'live_weather' | 'scenario_simulation') => void;
  customConfig: CustomWeatherApiConfig;
  onSaveCustomConfig: (config: CustomWeatherApiConfig) => void;
  onRefreshTelemetry: () => void;
  isRefreshing: boolean;
}

export const WeatherApiSettingsModal: React.FC<WeatherApiSettingsModalProps> = ({
  onClose,
  dataSourceMode,
  onToggleDataSourceMode,
  customConfig,
  onSaveCustomConfig,
  onRefreshTelemetry,
  isRefreshing,
}) => {
  const [provider, setProvider] = useState<'open-meteo' | 'openweathermap' | 'weatherapi'>(
    customConfig.provider || 'weatherapi'
  );
  const [apiKey, setApiKey] = useState(customConfig.apiKey || '15646eadad4f47d69de95419260810');
  const [testStatus, setTestStatus] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  useEffect(() => {
    if (customConfig) {
      setProvider(customConfig.provider || 'weatherapi');
      setApiKey(customConfig.apiKey || '15646eadad4f47d69de95419260810');
    }
  }, [customConfig]);

  const handleSave = () => {
    onSaveCustomConfig({
      provider,
      apiKey,
      isKeyValid: provider === 'open-meteo' ? true : apiKey.trim().length > 8,
    });
    setTestStatus('Configuration saved and applied! Telemetry stream is now live.');
  };

  const handleTest = async () => {
    setIsTesting(true);
    setTestStatus('Testing telemetry connection with live station in Chennai...');
    try {
      const result = await testWeatherApiKey(provider, apiKey);
      if (result.success) {
        setTestStatus(result.message);
      } else {
        setTestStatus(`${result.message}`);
      }
    } catch (err: any) {
      setTestStatus(`Error connecting to ${provider}: ${err.message || 'Network error'}`);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="weather-settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E293B]/60 backdrop-blur-sm overflow-y-auto"
    >
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 bg-[#F8F9FA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-[#1B4332] shadow-xs">
              <Sliders className="w-6 h-6 text-[#1B4332]" />
            </div>
            <div>
              <h2 id="weather-settings-title" className="text-xl sm:text-2xl font-extrabold text-[#1B4332] tracking-tight">
                Weather API Integration & Real-World Datasets
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Calibrate live observed weather grounding vs. forward El Niño stress tests
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className="p-2.5 rounded-xl text-[#475569] hover:text-[#1B4332] hover:bg-white shadow-xs transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[#1E293B]">
          {/* Section 1: Grounding Mode Switch */}
          <div className="p-6 rounded-2xl bg-[#F8F9FA] space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332] block">
                  Grounding Mode: Real Weather vs. Simulated Stress
                </span>
                <p className="text-xs text-[#475569] mt-0.5">
                  Choose whether risk scores reflect today's observed weather or an El Niño stress test.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-white shadow-xs shrink-0">
                <button
                  onClick={() => onToggleDataSourceMode('live_weather')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 ease-in-out cursor-pointer ${
                    dataSourceMode === 'live_weather'
                      ? 'bg-[#1B4332] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#1B4332]'
                  }`}
                >
                  Live Observed Weather
                </button>
                <button
                  onClick={() => onToggleDataSourceMode('scenario_simulation')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 ease-in-out cursor-pointer ${
                    dataSourceMode === 'scenario_simulation'
                      ? 'bg-amber-700 text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#1B4332]'
                  }`}
                >
                  El Niño Stress-Test
                </button>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white text-xs text-[#1E293B] flex items-start gap-2.5 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
              <div>
                {dataSourceMode === 'live_weather' ? (
                  <span>
                    <strong className="text-[#1B4332]">Live Weather Grounding Active:</strong> Hazard scores are calculated directly from current Open-Meteo & WeatherAPI observations.
                  </span>
                ) : (
                  <span>
                    <strong className="text-amber-800">Forward Stress-Test Active:</strong> Simulates anomalous drought and heat stress under Pacific sea-surface warming.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Weather API Provider & Custom Key Configuration */}
          <div className="p-5 rounded-xl bg-white border border-[#D8E6D5] space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              Weather API Telemetry Stream Configuration
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                onClick={() => setProvider('weatherapi')}
                className={`p-5 rounded-2xl text-left cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-0.5 ${
                  provider === 'weatherapi'
                    ? 'bg-emerald-50/50 ring-2 ring-[#1B4332] shadow-md'
                    : 'bg-[#F8F9FA] hover:bg-white shadow-xs hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <strong className="block text-[#1B4332] text-xs font-bold">WeatherAPI.com</strong>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#1B4332] font-extrabold">Active Key</span>
                </div>
                <span className="text-xs block leading-relaxed text-[#1E293B]">
                  Real-time telemetry and 7-day daily forecasts across Tamil Nadu.
                </span>
                <span className="text-[11px] text-[#1B4332] font-mono font-bold mt-2.5 block">Key: 15646ead...</span>
              </button>

              <button
                onClick={() => setProvider('open-meteo')}
                className={`p-5 rounded-2xl text-left cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-0.5 ${
                  provider === 'open-meteo'
                    ? 'bg-emerald-50/50 ring-2 ring-[#1B4332] shadow-md'
                    : 'bg-[#F8F9FA] hover:bg-white shadow-xs hover:shadow-md'
                }`}
              >
                <strong className="block text-[#1B4332] text-xs font-bold mb-1.5">Open-Meteo (Open Source)</strong>
                <span className="text-xs block leading-relaxed text-[#1E293B]">
                  High-resolution ECMWF/GFS global model. Free backup feed with zero API key required.
                </span>
                <span className="text-[11px] text-[#1B4332] font-mono font-bold mt-2.5 block">Zero Key Needed</span>
              </button>

              <button
                onClick={() => setProvider('openweathermap')}
                className={`p-5 rounded-2xl text-left cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-0.5 ${
                  provider === 'openweathermap'
                    ? 'bg-emerald-50/50 ring-2 ring-[#1B4332] shadow-md'
                    : 'bg-[#F8F9FA] hover:bg-white shadow-xs hover:shadow-md'
                }`}
              >
                <strong className="block text-[#1B4332] text-xs font-bold mb-1.5">OpenWeatherMap API</strong>
                <span className="text-xs block leading-relaxed text-[#1E293B]">
                  Current weather and 5-day forecasts. Requires free 32-char key.
                </span>
                <span className="text-[11px] text-amber-800 font-mono font-bold mt-2.5 block">Custom Key</span>
              </button>
            </div>

            {provider !== 'open-meteo' && (
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-[#1B4332] block">
                  Paste your {provider === 'openweathermap' ? 'OpenWeatherMap' : 'WeatherAPI'} API Key:
                </label>
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder={`Enter ${provider} API Key...`}
                  className="w-full bg-[#F8F9FA] shadow-xs rounded-xl px-4 py-3 text-xs font-mono text-[#1E293B] placeholder-[#475569]/50 focus:outline-none focus:ring-2 focus:ring-[#1B4332]"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={handleSave}
                className="px-6 py-3 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold text-xs transition-all duration-300 ease-in-out hover:-translate-y-0.5 cursor-pointer min-h-[44px] shadow-sm hover:shadow-md"
              >
                Save & Apply Live Feed
              </button>
              <button
                onClick={handleTest}
                disabled={isTesting}
                className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#1B4332] font-bold text-xs shadow-xs hover:shadow-md transition-all duration-300 ease-in-out hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 disabled:opacity-60 min-h-[44px]"
              >
                {isTesting && <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#1B4332]" />}
                <span>{isTesting ? 'Verifying...' : 'Test Connection'}</span>
              </button>
              {testStatus && (
                <span className="text-xs text-[#1B4332] font-mono font-semibold">
                  {testStatus}
                </span>
              )}
            </div>
          </div>

          {/* Section 3: Datasets Blueprint */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              Authoritative Data Sources Architecture
            </h3>
            <p className="text-[#1E293B] text-xs leading-relaxed">
              EquiRisk integrates three complementary streams to calibrate public-interest decision-support:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
              <div className="p-5 rounded-2xl bg-[#F8F9FA] space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
                  <Flame className="w-4 h-4 text-amber-700" />
                  <span>1. Physical Hazard</span>
                </div>
                <p className="text-xs text-[#1E293B] leading-relaxed">
                  IMD gridded rainfall (0.25°), Open-Meteo global reanalysis, and WeatherAPI station observations.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-sky-800 font-bold text-xs">
                  <Building className="w-4 h-4 text-sky-700" />
                  <span>2. Population & Exposure</span>
                </div>
                <p className="text-xs text-[#1E293B] leading-relaxed">
                  Census ward density, agrarian acreage, coastal buffer zones, and Google Maps geospatial boundaries.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-rose-800 font-bold text-xs">
                  <HeartPulse className="w-4 h-4 text-rose-700" />
                  <span>3. Equity & Vulnerability</span>
                </div>
                <p className="text-xs text-[#1E293B] leading-relaxed">
                  NITI Aayog multidimensional poverty index, PWD water table depths, and informal housing rates.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-100 bg-[#F8F9FA] flex justify-end">
          <button
            onClick={onClose}
            className="px-7 py-3 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-all duration-300 ease-in-out hover:-translate-y-0.5 cursor-pointer min-h-[44px] shadow-sm hover:shadow-md"
          >
            Close Settings
          </button>
        </div>
      </div>
    </div>
  );
};
