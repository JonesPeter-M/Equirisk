import React from 'react';
import { DistrictWeatherLive } from '../services/weatherService';
import {
  Sun,
  CloudRain,
  Droplets,
  Flame,
  Wind,
  Compass,
  RefreshCw,
  CheckCircle2,
  Calendar,
  Sliders,
} from './Icons';

interface LiveWeatherCardProps {
  weather: DistrictWeatherLive | null;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenWeatherSettings?: () => void;
  providerName?: string;
}

export const LiveWeatherCard: React.FC<LiveWeatherCardProps> = ({
  weather,
  isLoading,
  onRefresh,
  onOpenWeatherSettings,
  providerName = 'weatherapi',
}) => {
  const displayProvider =
    providerName === 'weatherapi'
      ? 'WeatherAPI.com'
      : providerName === 'openweathermap'
      ? 'OpenWeatherMap'
      : 'Open-Meteo';

  if (isLoading && !weather) {
    return (
      <div className="p-6 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] flex items-center justify-center gap-3 py-8">
        <div className="w-5 h-5 border-2 border-[#DCE5DF] border-t-[#143326] rounded-full animate-spin"></div>
        <span className="text-sm text-[#475569]">
          Loading meteorological telemetry from {displayProvider}...
        </span>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="p-5 rounded-xl bg-white border border-[#DCE5DF] space-y-4">
      {/* Top Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE5DF] pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#143326]">
          Observed Weather · {displayProvider}
        </span>
        <div className="flex items-center gap-2 text-xs text-[#475569]">
          <span className="font-mono">{weather.lastUpdated}</span>
          {onOpenWeatherSettings && (
            <button
              onClick={onOpenWeatherSettings}
              className="px-2.5 py-1 rounded-lg bg-[#F4F7F5] hover:bg-[#E7EFEA] text-[#143326] border border-[#DCE5DF] transition-colors cursor-pointer font-semibold flex items-center gap-1 min-h-[32px]"
              title="Configure Weather API key or switch provider"
            >
              <Sliders className="w-3.5 h-3.5 text-[#1F513B]" />
              <span>API Settings</span>
            </button>
          )}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="p-1.5 rounded-lg bg-[#F4F7F5] hover:bg-[#E7EFEA] text-[#143326] border border-[#DCE5DF] transition-colors cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
            title="Refresh Live Telemetry"
            aria-label="Refresh live weather observation"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-[#1F513B]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Temperature & Observation Display */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] flex items-center justify-center shrink-0">
            {weather.weatherCode >= 51 ? (
              <CloudRain className="w-6 h-6 text-sky-700" />
            ) : weather.temperature >= 35 ? (
              <Flame className="w-6 h-6 text-[#B7791F]" />
            ) : (
              <Sun className="w-6 h-6 text-[#B7791F]" />
            )}
          </div>
          <div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-3xl font-extrabold font-mono text-[#143326] tabular-nums tracking-tight">
                {weather.temperature.toFixed(1)}°C
              </span>
              <span className="text-xs sm:text-sm text-[#475569]">
                Feels like <strong className="text-[#1E293B]">{weather.apparentTemperature.toFixed(1)}°C</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5 text-xs sm:text-sm text-[#475569]">
              <span className="font-semibold text-[#1E293B]">
                {weather.weatherCondition}
              </span>
              <span>·</span>
              <span>Heat Index: {weather.heatStressLevel}</span>
            </div>
          </div>
        </div>

        {/* Anomaly Metrics */}
        <dl className="bg-[#F4F7F5] p-3 rounded-xl border border-[#DCE5DF] text-xs space-y-1.5 sm:min-w-[195px]">
          <div className="flex justify-between gap-3">
            <dt className="text-[#475569]">Temp Anomaly</dt>
            <dd className="font-mono font-bold text-[#143326] tabular-nums">
              {weather.tempAnomaly >= 0 ? `+${weather.tempAnomaly}°C` : `${weather.tempAnomaly}°C`}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[#475569]">7-Day Rain Deficit</dt>
            <dd className="font-mono font-bold text-[#1E293B] tabular-nums">
              {weather.rainfallAnomalyPercent}%
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[#475569]">Weekly Rain Sum</dt>
            <dd className="font-mono font-bold text-[#1F513B] tabular-nums">
              {weather.sevenDayRainSum} mm
            </dd>
          </div>
        </dl>
      </div>

      {/* Sensor Telemetry Readings */}
      <div className="grid grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF]">
          <span className="text-[#475569] flex items-center gap-1 font-medium mb-1">
            <Droplets className="w-3.5 h-3.5 text-sky-700 shrink-0" />
            <span>Humidity</span>
          </span>
          <span className="text-sm font-bold font-mono text-[#1E293B] tabular-nums">
            {weather.relativeHumidity}%
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF]">
          <span className="text-[#475569] flex items-center gap-1 font-medium mb-1">
            <Wind className="w-3.5 h-3.5 text-[#1F513B] shrink-0" />
            <span>Wind</span>
          </span>
          <span className="text-sm font-bold font-mono text-[#1E293B] tabular-nums">
            {weather.windSpeed.toFixed(1)} km/h
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF]">
          <span className="text-[#475569] flex items-center gap-1 font-medium mb-1">
            <Compass className="w-3.5 h-3.5 text-[#143326] shrink-0" />
            <span>Pressure</span>
          </span>
          <span className="text-sm font-bold font-mono text-[#1E293B] tabular-nums">
            {weather.surfacePressure.toFixed(0)} hPa
          </span>
        </div>
      </div>

      {/* 7-Day Meteorological Forecast */}
      {weather.dailyForecast.dates.length > 0 && (
        <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#143326] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#1F513B]" />
              <span>7-Day Meteorological Trajectory</span>
            </span>
            <span className="text-[#475569] font-mono">
              Max °C / Rain mm
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center font-mono">
            {weather.dailyForecast.dates.slice(0, 7).map((dStr, idx) => {
              const maxT = weather.dailyForecast.maxTemps[idx] ?? 32;
              const rain = weather.dailyForecast.precipitationSums[idx] ?? 0;
              const dayName = new Date(dStr).toLocaleDateString('en-US', { weekday: 'short' });
              return (
                <div
                  key={`day-${dStr}-${idx}`}
                  className="p-1.5 rounded-lg bg-white border border-[#DCE5DF] flex flex-col items-center gap-1"
                >
                  <span className="text-[11px] text-[#475569] font-sans font-semibold">
                    {dayName}
                  </span>
                  <span className="text-xs font-bold text-[#1E293B] tabular-nums">
                    {Math.round(maxT)}°
                  </span>
                  <div
                    className="w-full bg-[#DCE5DF] rounded-full h-1 overflow-hidden"
                    title={`Rain: ${rain} mm`}
                  >
                    <div
                      className="bg-sky-600 h-full rounded-full"
                      style={{ width: `${Math.min(100, Math.max(8, rain * 8))}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-[#475569] tabular-nums">
                    {rain > 0 ? `${rain}` : '0'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Narrative Synthesis */}
      <div className="pt-3 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#334155] leading-relaxed space-y-1">
        <div className="text-[#143326] flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#1F513B] shrink-0" />
          <span>Meteorological Assessment</span>
        </div>
        <p>{weather.liveAnalysisNarrative}</p>
      </div>
    </div>
  );
};
