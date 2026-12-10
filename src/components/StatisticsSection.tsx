import React from 'react';
import { CalculatedDistrictScore, RankingMode, ElNinoScenario } from '../types/risk';
import { ArrowRight } from './Icons';

interface StatisticsSectionProps {
  selectedDistrictScore: CalculatedDistrictScore;
  rankingMode: RankingMode;
  dataSourceMode: 'live_weather' | 'scenario_simulation';
  scenario: ElNinoScenario;
  onExploreDistrict: (districtId: string) => void;
}

export const StatisticsSection: React.FC<StatisticsSectionProps> = ({
  selectedDistrictScore,
  rankingMode,
  dataSourceMode,
  scenario,
  onExploreDistrict,
}) => {
  return (
    <section id="statistics" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7F5]/85 border-y border-[#DCE5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-left space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
            Risk Insights & System Statistics
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
            Transparent Decision-Support Metrics
          </h2>
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            All values reflect live model computations and verified regional parameters. Numbers represent pilot prioritization indicators, not speculative claims.
          </p>
        </div>

        {/* 4 Equal-Height Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stat 1 */}
          <div className="h-full p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#1F513B] block font-bold">
                Pilot Representation
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#143326] tabular-nums leading-none py-1">
                4 / 38
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                4 active pilot districts representing Coastal, Metropolitan, Inland Semi-Arid, and Agro-Industrial zones. 34 scheduled for Phase II.
              </p>
            </div>
            <div className="pt-3.5 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#475569] flex items-center justify-between">
              <span>Coverage</span>
              <strong className="text-[#143326]">Tamil Nadu Pilot</strong>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="h-full p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#1F513B] block font-bold">
                Active District Score
              </span>
              <div className="flex items-baseline gap-1.5 py-1">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#143326] tabular-nums leading-none">
                  {rankingMode === 'equity'
                    ? selectedDistrictScore.equityRiskScore
                    : selectedDistrictScore.hazardOnlyScore}
                </span>
                <span className="text-sm font-bold text-[#64748B] font-mono">/ 100</span>
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                <strong>{selectedDistrictScore.district.name}</strong> ({selectedDistrictScore.riskCategory} Tier) under{' '}
                {rankingMode === 'equity' ? 'Equity-Adjusted' : 'Hazard-Only'} lens.
              </p>
            </div>
            <div className="pt-3.5 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#475569] flex items-center justify-between gap-2">
              <span>
                Rank{' '}
                <strong className="text-[#143326] font-mono">
                  #{rankingMode === 'equity' ? selectedDistrictScore.equityRank : selectedDistrictScore.hazardRank}
                </strong>{' '}
                of 4
              </span>
              <button
                onClick={() => onExploreDistrict(selectedDistrictScore.district.id)}
                className="text-xs font-bold text-[#143326] hover:text-[#1F513B] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Inspect</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="h-full p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#1F513B] block font-bold">
                Prioritization Lens
              </span>
              <div className="font-display text-2xl font-extrabold text-[#143326] leading-tight py-1">
                {rankingMode === 'equity' ? 'Equity-Adjusted' : 'Hazard-Only'}
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                {rankingMode === 'equity'
                  ? 'Incorporates poverty, informal housing, and healthcare access to elevate frontline urgency.'
                  : 'Ranks districts strictly by physical meteorological hazard intensity.'}
              </p>
            </div>
            <div className="pt-3.5 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#475569] flex items-center justify-between">
              <span>Weighting</span>
              <strong className="text-[#143326] font-mono">50H · 20E · 30V</strong>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="h-full p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#1F513B] block font-bold">
                Operating Telemetry
              </span>
              <div className="font-display text-2xl font-extrabold text-[#143326] leading-tight py-1">
                {dataSourceMode === 'live_weather'
                  ? 'Live Weather'
                  : `${scenario.toUpperCase()} Simulation`}
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                {dataSourceMode === 'live_weather'
                  ? 'Observed station feeds via WeatherAPI and Open-Meteo under seasonal conditions.'
                  : `Stress-test modeling ${scenario} El Niño anomalous drying and thermal impacts.`}
              </p>
            </div>
            <div className="pt-3.5 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#475569] flex items-center justify-between">
              <span>Pipeline</span>
              <strong className="text-[#143326]">Live API Grounded</strong>
            </div>
          </div>
        </div>

        {/* Bottom Footnote */}
        <div className="mt-8 pt-5 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#475569] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span>
            Model calculations update dynamically across modes for public-interest planning and prioritization.
          </span>
          <span className="font-mono text-xs text-[#143326] font-semibold">
            Tamil Nadu Disaster Management Framework
          </span>
        </div>
      </div>
    </section>
  );
};
