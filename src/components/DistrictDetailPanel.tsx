import React, { useState } from 'react';
import { CalculatedDistrictScore, ElNinoScenario, RankingMode } from '../types/risk';
import { DistrictWeatherLive } from '../services/weatherService';
import { LiveWeatherCard } from './LiveWeatherCard';
import { getRiskColorClass, WEIGHTS } from '../utils/calculator';
import { downloadDistrictActionBriefPdf } from '../utils/pdfGenerator';
import {
  getGroupIcon,
  Flame,
  Building,
  HeartPulse,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Scale,
  Sparkles,
  CheckCircle2,
  X,
  Download,
  RefreshCw,
  FileText,
} from './Icons';

interface DistrictDetailPanelProps {
  scoreData: CalculatedDistrictScore;
  scenario: ElNinoScenario;
  rankingMode: RankingMode;
  onOpenCompare: (districtId: string) => void;
  onClose?: () => void;
  onGenerateBrief: (districtId: string) => void;
  liveWeather?: DistrictWeatherLive | null;
  isWeatherLoading?: boolean;
  onRefreshWeather?: () => void;
  dataSourceMode?: 'live_weather' | 'scenario_simulation';
  onOpenWeatherSettings?: () => void;
  providerName?: string;
}

export const DistrictDetailPanel: React.FC<DistrictDetailPanelProps> = ({
  scoreData,
  scenario,
  rankingMode,
  onOpenCompare,
  onClose,
  onGenerateBrief,
  liveWeather,
  isWeatherLoading,
  onRefreshWeather,
  dataSourceMode = 'live_weather',
  onOpenWeatherSettings,
  providerName = 'weatherapi',
}) => {
  const [whyExpanded, setWhyExpanded] = useState(true);
  const [isDownloadingBrief, setIsDownloadingBrief] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const {
    district,
    hazardScore,
    exposureScore,
    vulnerabilityScore,
    equityRiskScore,
    hazardOnlyScore,
    riskCategory,
  } = scoreData;
  const colorClass = getRiskColorClass(riskCategory);

  const hazardContrib = Math.round(hazardScore * WEIGHTS.hazard);
  const exposureContrib = Math.round(exposureScore * WEIGHTS.exposure);
  const vulnContrib = Math.round(vulnerabilityScore * WEIGHTS.vulnerability);

  const handleDownloadDirectPdf = async () => {
    setIsDownloadingBrief(true);
    setDownloadSuccess(false);
    try {
      await downloadDistrictActionBriefPdf({
        scoreData,
        scenario,
        rankingMode,
        liveWeather,
        weatherProvider: providerName,
      });
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Error generating PDF:', err);
      onGenerateBrief(district.id);
    } finally {
      setIsDownloadingBrief(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden shadow-xs">
      {/* Header Bar */}
      <div className="p-4 sm:p-5 border-b border-[#DCE5DF] bg-[#F4F7F5] flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap mb-1">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#143326] tracking-tight">
              {district.name}
            </h2>
            <span className="text-sm font-medium text-[#64748B]">
              ({district.tamilName})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#475569]">
            <span className="font-semibold text-[#143326]">{district.geographicType}</span>
            <span>·</span>
            <span>Pop: {district.population}</span>
            <span>·</span>
            <span>Area: {district.areaKm2}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onOpenCompare(district.id)}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#EDF3EF] text-[#143326] border border-[#DCE5DF] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[38px]"
          >
            <Scale className="w-3.5 h-3.5 text-[#143326]" />
            <span>Compare</span>
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#475569] hover:text-[#143326] bg-white border border-[#DCE5DF] transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
              aria-label="Close detail panel"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
        {/* Risk Score Summary */}
        <div className={`p-5 rounded-xl border ${colorClass.border} ${colorClass.bg}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#143326] flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-[#1F513B] shrink-0" />
                <span>
                  {rankingMode === 'equity' ? 'Equity-Adjusted Index' : 'Raw Hazard Score'}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-4xl font-extrabold text-[#143326] leading-none">
                  {rankingMode === 'equity' ? equityRiskScore : hazardOnlyScore}
                </span>
                <span className="text-[#475569] text-sm font-semibold">/ 100</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className={`px-2 py-0.5 rounded-md text-xs font-bold border ${colorClass.badgeBg}`}>
                  {riskCategory} Priority
                </span>
                <span className="text-xs text-[#475569]">
                  Primary: <strong className="text-[#1E293B]">{district.primaryHazardType}</strong>
                </span>
              </div>
            </div>

            {/* Lens Comparison */}
            <dl className="bg-white p-3.5 rounded-xl border border-[#DCE5DF] text-xs space-y-1.5 sm:min-w-[185px]">
              <div className="text-[#143326] font-bold uppercase tracking-wider pb-1 border-b border-[#DCE5DF]">
                Lens Comparison
              </div>
              <div className="flex justify-between items-center text-[#475569]">
                <dt>Hazard-only</dt>
                <dd className="font-mono font-bold text-[#B7791F] tabular-nums">{hazardOnlyScore}</dd>
              </div>
              <div className="flex justify-between items-center text-[#475569]">
                <dt>Equity-adjusted</dt>
                <dd className="font-mono font-bold text-[#143326] tabular-nums">{equityRiskScore}</dd>
              </div>
              <div className="pt-1.5 border-t border-[#DCE5DF] flex justify-between font-semibold">
                <dt className="text-[#475569]">Equity Delta</dt>
                <dd
                  className={`font-mono font-bold tabular-nums ${
                    equityRiskScore >= hazardOnlyScore ? 'text-rose-700' : 'text-[#1F513B]'
                  }`}
                >
                  {equityRiskScore >= hazardOnlyScore
                    ? `+${equityRiskScore - hazardOnlyScore} pts`
                    : `${equityRiskScore - hazardOnlyScore} pts`}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Administrative Context */}
        <div className="p-4 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] text-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold uppercase tracking-wider text-[#143326] flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-[#1F513B] shrink-0" />
              <span>Administrative Context & Water Assets</span>
            </span>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-white border border-[#DCE5DF] text-[#1F513B] font-semibold">
              {district.seocCode}
            </span>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <dt className="text-[#475569]">Agro-Climatic Zone</dt>
              <dd className="font-semibold text-[#1E293B]">{district.agroClimaticZone}</dd>
            </div>
            <div>
              <dt className="text-[#475569]">BPL Households</dt>
              <dd className="font-mono font-bold text-[#B7791F] tabular-nums">
                {district.bplHouseholdsCount}
              </dd>
            </div>
            <div>
              <dt className="text-[#475569]">Water Table Depth</dt>
              <dd className="font-mono font-semibold text-[#1E293B] tabular-nums">
                {district.groundwaterDepthFeet} ft below ground
              </dd>
            </div>
            <div>
              <dt className="text-[#475569]">Key Water Bodies</dt>
              <dd className="text-[#1E293B] font-semibold truncate">
                {district.keyWaterBodies.slice(0, 2).join(', ')}
              </dd>
            </div>
          </dl>
          <div className="pt-2.5 border-t border-[#DCE5DF]">
            <span className="text-[#475569]">Priority Taluks: </span>
            <span className="text-[#1E293B] font-semibold">{district.taluks.join(', ')}</span>
          </div>
        </div>

        {/* Live Weather Telemetry */}
        <LiveWeatherCard
          weather={liveWeather ?? null}
          isLoading={!!isWeatherLoading}
          onRefresh={onRefreshWeather || (() => {})}
          onOpenWeatherSettings={onOpenWeatherSettings}
          providerName={providerName}
        />

        {/* Tri-Pillar Weights */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-[#143326]">
              Tri-Pillar Weighted Contribution
            </span>
            <span className="text-[#475569] font-mono">H (50%) + E (20%) + V (30%)</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-white border border-amber-200">
              <span className="font-bold text-amber-800 text-xs flex items-center gap-1 mb-1">
                <Flame className="w-3.5 h-3.5 text-[#B7791F] shrink-0" />
                <span>Hazard</span>
              </span>
              <div className="text-xl font-extrabold font-mono text-[#1E293B] tabular-nums">
                {hazardScore}
              </div>
              <div className="text-xs text-[#475569] font-mono tabular-nums">
                +{hazardContrib} pts
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-sky-200">
              <span className="font-bold text-sky-800 text-xs flex items-center gap-1 mb-1">
                <Building className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                <span>Exposure</span>
              </span>
              <div className="text-xl font-extrabold font-mono text-[#1E293B] tabular-nums">
                {exposureScore}
              </div>
              <div className="text-xs text-[#475569] font-mono tabular-nums">
                +{exposureContrib} pts
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-rose-200">
              <span className="font-bold text-rose-800 text-xs flex items-center gap-1 mb-1">
                <HeartPulse className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                <span>Vulnerability</span>
              </span>
              <div className="text-xl font-extrabold font-mono text-[#1E293B] tabular-nums">
                {vulnerabilityScore}
              </div>
              <div className="text-xs text-[#475569] font-mono tabular-nums">
                +{vulnContrib} pts
              </div>
            </div>
          </div>
        </div>

        {/* Explainability Accordion */}
        <div className="border border-[#DCE5DF] rounded-xl bg-[#F4F7F5] overflow-hidden">
          <button
            onClick={() => setWhyExpanded(!whyExpanded)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-[#E7EFEA] transition-colors cursor-pointer min-h-[46px]"
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-white border border-[#DCE5DF] text-[#143326] flex items-center justify-center font-bold text-xs">
                ?
              </span>
              <span className="font-bold text-[#143326] text-sm">
                Why this score? Explanation & Indicators
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-[#475569] shrink-0">
              <span>{whyExpanded ? 'Collapse' : 'Expand'}</span>
              {whyExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </button>

          {whyExpanded && (
            <div className="p-4 pt-3 border-t border-[#DCE5DF] space-y-3.5 text-xs">
              <div className="p-3.5 rounded-xl bg-white border border-[#DCE5DF] text-[#334155] leading-relaxed">
                <strong className="text-[#143326] block mb-1">
                  Synthesized Assessment ({dataSourceMode === 'live_weather' ? 'Live Telemetry' : `${scenario.toUpperCase()} Simulation`}):
                </strong>
                {dataSourceMode === 'live_weather'
                  ? `Today's observed weather in ${district.name} is moderate (${
                      liveWeather
                        ? `${liveWeather.temperature.toFixed(1)}°C, feels like ${liveWeather.apparentTemperature.toFixed(1)}°C, ${liveWeather.weatherCondition.toLowerCase()}`
                        : 'calm conditions'
                    }). Real-time meteorological hazard is evaluated at ${hazardScore}/100. Combining this with baseline exposure (${exposureScore}/100) and vulnerability (${vulnerabilityScore}/100), the equity-adjusted risk is ${equityRiskScore}/100.`
                  : district.whyExplanation[scenario]}
              </div>

              {/* Indicators Table Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="p-2.5 rounded-lg bg-white border border-[#DCE5DF]">
                  <span className="text-[11px] text-[#475569] block">Rain Deficit</span>
                  <span className="text-sm font-bold font-mono text-amber-800 tabular-nums">
                    {dataSourceMode === 'live_weather' && liveWeather
                      ? `${liveWeather.rainfallAnomalyPercent}%`
                      : `${district.indicators.rainfallAnomalyPercent}%`}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-[#DCE5DF]">
                  <span className="text-[11px] text-[#475569] block">Poverty (% BPL)</span>
                  <span className="text-sm font-bold font-mono text-[#1E293B] tabular-nums">
                    {district.indicators.povertyRatePercent}%
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-[#DCE5DF]">
                  <span className="text-[11px] text-[#475569] block">Health Score</span>
                  <span className="text-sm font-bold font-mono text-[#1E293B] tabular-nums">
                    {district.indicators.healthcareAccessScore}/100
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-[#DCE5DF]">
                  <span className="text-[11px] text-[#475569] block">Agrarian Share</span>
                  <span className="text-sm font-bold font-mono text-[#1E293B] tabular-nums">
                    {district.indicators.agriculturalDependencePercent}%
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Priority Vulnerable Groups */}
        <div className="space-y-2.5">
          <h3 className="font-display text-sm font-bold text-[#143326] flex items-center gap-1.5">
            <HeartPulse className="w-4 h-4 text-rose-700 shrink-0" />
            <span>Vulnerable Community Groups in {district.name}</span>
          </h3>
          <div className="divide-y divide-[#DCE5DF] border border-[#DCE5DF] rounded-xl bg-white">
            {district.vulnerableGroups.map((group) => (
              <div key={group.id} className="p-3.5 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-[#F4F7F5] border border-[#DCE5DF] flex items-center justify-center shrink-0">
                      {getGroupIcon(group.icon)}
                    </div>
                    <strong className="text-[#1E293B]">{group.title}</strong>
                  </div>
                  <span className="font-mono text-[#1F513B] font-bold tabular-nums shrink-0">
                    {group.percentage}
                  </span>
                </div>
                <p className="text-[#475569] leading-relaxed">{group.description}</p>
                <p className="text-rose-800 font-semibold">Critical issue: {group.primaryRisk}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Actions */}
        <div className="space-y-2.5">
          <h3 className="font-display text-sm font-bold text-[#143326] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#1F513B] shrink-0" />
            <span>Recommended Decision-Support Actions</span>
          </h3>
          <div className="divide-y divide-[#DCE5DF] border border-[#DCE5DF] rounded-xl bg-white">
            {district.recommendations.map((rec, i) => (
              <div key={rec.id} className="p-3.5 space-y-1.5 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-[#EDF3EF] text-[#143326] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <strong className="text-[#1E293B]">{rec.title}</strong>
                  </div>
                  <span className="font-mono text-[11px] text-[#475569] shrink-0">
                    {rec.timeline}
                  </span>
                </div>
                <p className="text-[#475569] pl-7 leading-relaxed">{rec.description}</p>
                <div className="pl-7 text-[11px] text-[#475569] flex flex-wrap gap-3">
                  <span>
                    Agency: <strong className="text-[#1E293B]">{rec.leadAgency}</strong>
                  </span>
                  <span>
                    Target: <strong className="text-[#1F513B]">{rec.targetAudience}</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Brief Export CTA */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            onClick={handleDownloadDirectPdf}
            disabled={isDownloadingBrief}
            className={`w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px] ${
              downloadSuccess
                ? 'bg-emerald-700 text-white'
                : 'bg-[#143326] hover:bg-[#1F513B] text-white'
            }`}
          >
            {isDownloadingBrief ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating PDF...</span>
              </>
            ) : downloadSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Downloaded PDF</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Official PDF</span>
              </>
            )}
          </button>
          <button
            onClick={() => onGenerateBrief(district.id)}
            className="w-full bg-[#F4F7F5] hover:bg-[#E7EFEA] text-[#143326] border border-[#DCE5DF] rounded-xl py-3 px-4 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
          >
            <FileText className="w-4 h-4 text-[#143326]" />
            <span>View Full Action Brief</span>
          </button>
        </div>
      </div>
    </div>
  );
};
