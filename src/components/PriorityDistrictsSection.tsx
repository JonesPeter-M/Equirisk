import React from 'react';
import { CalculatedDistrictScore, RankingMode } from '../types/risk';
import { getRiskColorClass } from '../utils/calculator';
import coastalWeatherImg from '../assets/images/equirisk_coastal_weather_1791478940551.jpg';
import { ArrowRight, FileText } from './Icons';

interface PriorityDistrictsSectionProps {
  districtScores: CalculatedDistrictScore[];
  selectedDistrictId: string;
  onSelectDistrict: (id: string) => void;
  onGenerateBrief: (id: string) => void;
  onOpenMap: () => void;
  rankingMode: RankingMode;
}

export const PriorityDistrictsSection: React.FC<PriorityDistrictsSectionProps> = ({
  districtScores,
  selectedDistrictId,
  onSelectDistrict,
  onGenerateBrief,
  onOpenMap,
  rankingMode,
}) => {
  const sortedDistricts = [...districtScores].sort((a, b) => {
    if (rankingMode === 'equity') {
      return b.equityRiskScore - a.equityRiskScore;
    }
    return b.hazardOnlyScore - a.hazardOnlyScore;
  });

  return (
    <section id="priority-districts" className="py-16 sm:py-20 lg:py-24 bg-white/80 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-left space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
            Priority Districts Gallery
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
            Tamil Nadu Demonstration Districts
          </h2>
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            Examine the 4 pilot districts evaluated under the Tamil Nadu Climate Equity Framework. A high priority ranking is a decision-support signal for early intervention, not a confirmed forecast of disaster destruction.
          </p>
        </div>

        {/* Equal-Height Priority District Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {sortedDistricts.map((item, index) => {
            const isSelected = item.district.id === selectedDistrictId;
            const score = rankingMode === 'equity' ? item.equityRiskScore : item.hazardOnlyScore;
            const colorClass = getRiskColorClass(item.riskCategory);
            const rank = index + 1;

            return (
              <div
                key={item.district.id}
                className={`h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all ${
                  isSelected
                    ? 'bg-white border-2 border-[#143326] shadow-md'
                    : 'bg-white border border-[#DCE5DF] shadow-xs hover:shadow-md'
                }`}
              >
                <div className="space-y-5">
                  {/* Top Row: Rank Metadata + Title Left, Tabular Score Right */}
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE5DF]">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1F513B]">
                        <span>PRIORITY #{rank}</span>
                        <span className="text-[#94A3B8]">·</span>
                        <span className="font-sans font-semibold text-[#475569]">
                          {item.district.geographicType}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-extrabold text-[#143326] leading-tight">
                        {item.district.name}{' '}
                        <span className="text-base font-medium text-[#64748B]">
                          ({item.district.tamilName})
                        </span>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569]">
                        HQ: {item.district.administrativeCenter} · Pop: {item.district.population}
                      </p>
                    </div>

                    <div className="text-right shrink-0 space-y-1">
                      <div className="flex items-baseline justify-end gap-1 font-mono tabular-nums">
                        <span className="text-3xl font-extrabold text-[#143326] leading-none">
                          {score}
                        </span>
                        <span className="text-xs text-[#64748B]">/100</span>
                      </div>
                      <span
                        className={`inline-block px-2 py-0.5 rounded-md text-xs font-bold border ${colorClass.badgeBg}`}
                      >
                        {item.riskCategory} Tier
                      </span>
                    </div>
                  </div>

                  {/* Plain Language Summary */}
                  <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    {item.district.whyExplanation.moderate}
                  </p>

                  {/* Flat Hairline Tri-Pillar Strip */}
                  <div className="grid grid-cols-3 border-y border-[#DCE5DF] divide-x divide-[#DCE5DF] py-3 text-center">
                    <div className="px-2">
                      <span className="text-xs text-[#475569] block mb-0.5">
                        Hazard (50%)
                      </span>
                      <strong className="font-mono text-base font-bold text-amber-800 tabular-nums">
                        {item.hazardScore}
                      </strong>
                    </div>
                    <div className="px-2">
                      <span className="text-xs text-[#475569] block mb-0.5">
                        Exposure (20%)
                      </span>
                      <strong className="font-mono text-base font-bold text-sky-800 tabular-nums">
                        {item.exposureScore}
                      </strong>
                    </div>
                    <div className="px-2">
                      <span className="text-xs text-[#475569] block mb-0.5">
                        Vulnerability (30%)
                      </span>
                      <strong className="font-mono text-base font-bold text-rose-800 tabular-nums">
                        {item.vulnerabilityScore}
                      </strong>
                    </div>
                  </div>

                  {/* Clean Indicator Key-Value Table */}
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#475569]">Poverty (% BPL)</dt>
                      <dd className="font-mono font-bold text-[#1E293B] tabular-nums">
                        {item.district.indicators.povertyRatePercent}%
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#475569]">Health Index</dt>
                      <dd className="font-mono font-bold text-[#1E293B] tabular-nums">
                        {item.district.indicators.healthcareAccessScore}/100
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#475569]">Water Table</dt>
                      <dd className="font-mono font-bold text-amber-800 tabular-nums">
                        {item.district.groundwaterDepthFeet} ft
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#475569]">Kutcha Housing</dt>
                      <dd className="font-mono font-bold text-rose-800 tabular-nums">
                        {item.district.indicators.informalHousingPercent}%
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Aligned Card Footer */}
                <div className="pt-4 border-t border-[#DCE5DF] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    onClick={() => {
                      onSelectDistrict(item.district.id);
                      onOpenMap();
                    }}
                    className="sm:flex-1 py-3 px-4 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
                  >
                    <span>View District Details & Map</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button
                    onClick={() => onGenerateBrief(item.district.id)}
                    className="py-3 px-4 rounded-xl bg-[#F4F7F5] hover:bg-[#E7EFEA] text-[#143326] border border-[#DCE5DF] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
                    title="Generate printable Action Brief"
                  >
                    <FileText className="w-4 h-4 text-[#143326] shrink-0" />
                    <span>Action Brief</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Coastal Resilience Feature Banner */}
        <div className="mt-12 rounded-2xl overflow-hidden bg-white border border-[#DCE5DF] shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 min-h-[260px] relative overflow-hidden">
            <img
              src={coastalWeatherImg}
              alt="Coastal Tamil Nadu near Kanniyakumari with traditional fishing craft"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
              Frontline Community Spotlight
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#143326] leading-tight">
              Kanniyakumari: Saline Intrusion and Artisanal Fishing
            </h3>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              While rainfall anomalies in Kanniyakumari are moderate, coastal saltwater intrusion into shallow aquifers endangers drinking water across 120+ fishing settlements. EquiRisk raises Kanniyakumari&apos;s ranking from #4 to #2, securing mobile RO water kiosks and lean-period cash transfers before acute water scarcity strikes.
            </p>
            <div>
              <button
                onClick={() => {
                  onSelectDistrict('kanniyakumari');
                  onOpenMap();
                }}
                className="text-sm font-bold text-[#143326] hover:text-[#1F513B] inline-flex items-center gap-2 cursor-pointer py-2 border-b border-[#143326]"
              >
                <span>Inspect Kanniyakumari on GIS Satellite Radar</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
