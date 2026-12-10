import React from 'react';
import { CalculatedDistrictScore, RankingMode } from '../types/risk';
import { Scale, ArrowRight, Flame } from './Icons';

interface EquityComparisonSectionProps {
  districtScores: CalculatedDistrictScore[];
  rankingMode: RankingMode;
  onToggleRankingMode: () => void;
  onSelectDistrict: (id: string) => void;
  onExploreMap: () => void;
  onOpenCompareModal: () => void;
}

export const EquityComparisonSection: React.FC<EquityComparisonSectionProps> = ({
  districtScores,
  rankingMode,
  onToggleRankingMode,
  onSelectDistrict,
  onExploreMap,
  onOpenCompareModal,
}) => {
  return (
    <section id="equity-comparison" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7F5]/85 border-y border-[#DCE5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-3xl text-left space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
            Core Public Service Principle
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
            Hazard-Only vs. Equity-Adjusted Prioritization
          </h2>
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            Why does the order of priority change? Traditional hazard systems count monetary property at risk. EquiRisk counts the people with the fewest resources to survive and recover.
          </p>
        </div>

        {/* Two Equal-Height Lens Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: Hazard Only */}
          <div
            className={`h-full p-6 sm:p-8 rounded-2xl bg-white flex flex-col justify-between gap-5 transition-all ${
              rankingMode === 'hazard_only'
                ? 'border-2 border-[#B7791F] shadow-md'
                : 'border border-[#DCE5DF] shadow-xs'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                    <Flame className="w-5 h-5 text-[#B7791F]" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#143326]">
                      Hazard-Only Lens
                    </h3>
                    <span className="text-xs sm:text-sm text-[#475569]">
                      Physical meteorological severity alone
                    </span>
                  </div>
                </div>
                {rankingMode === 'hazard_only' && (
                  <span className="text-xs font-mono font-bold text-[#B7791F] shrink-0">
                    · Active
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                Measures meteorological rainfall deficits, temperature spikes, and commercial infrastructure concentration. Under this lens, wealthy metropolitan centers like <strong>Chennai</strong> receive first priority because property values and insured assets are large.
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#475569] leading-relaxed">
              <strong className="text-amber-900">Limitation:</strong> Leaves rural farm laborers and coastal fishing settlements with few state resources, even when village drinking water runs completely dry.
            </div>
          </div>

          {/* Card 2: Equity Adjusted */}
          <div
            className={`h-full p-6 sm:p-8 rounded-2xl bg-white flex flex-col justify-between gap-5 transition-all ${
              rankingMode === 'equity'
                ? 'border-2 border-[#143326] shadow-md'
                : 'border border-[#DCE5DF] shadow-xs'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#EDF3EF] border border-[#DCE5DF] flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5 text-[#143326]" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#143326]">
                      Equity-Adjusted Lens
                    </h3>
                    <span className="text-xs sm:text-sm text-[#475569]">
                      Physical hazard weighted by human vulnerability
                    </span>
                  </div>
                </div>
                {rankingMode === 'equity' && (
                  <span className="text-xs font-mono font-bold text-[#1F513B] shrink-0">
                    · Active
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                Adds living conditions to the math: poverty rate (% BPL), kutcha housing, hospital travel times, and dry tank reliance. Under this lens, rural <strong>Madurai</strong> and coastal <strong>Kanniyakumari</strong> jump to the top priority tiers.
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCE5DF] text-xs sm:text-sm text-[#143326] leading-relaxed">
              <strong>Outcome:</strong> Guides government and NGO relief tankers, subsidized fodder, and cool-roof kits directly to families who cannot afford private water or medical care.
            </div>
          </div>
        </div>

        {/* Interactive Lens Control Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs">
          <div className="text-sm sm:text-[15px] text-[#334155]">
            <span className="font-semibold text-[#475569] mr-2">Active Platform Lens:</span>
            <strong className="text-[#143326]">
              {rankingMode === 'equity'
                ? 'Equity-Adjusted (Human Coping Capacity)'
                : 'Hazard-Only (Raw Meteorological Intensity)'}
            </strong>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={onToggleRankingMode}
              className="px-5 py-3 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Switch to {rankingMode === 'equity' ? 'Hazard-Only' : 'Equity-Adjusted'}</span>
              <Scale className="w-4 h-4 shrink-0" />
            </button>

            <button
              onClick={onOpenCompareModal}
              className="px-5 py-3 rounded-xl bg-[#F4F7F5] hover:bg-[#E7EFEA] text-[#143326] border border-[#DCE5DF] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Full Comparison Table</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        {/* 4 Equal-Height District Priority Shifts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {districtScores.map((item) => {
            const hazardRank = item.hazardRank;
            const equityRank = item.equityRank;
            const isBoosted = item.rankDelta > 0;
            const isReduced = item.rankDelta < 0;

            return (
              <div
                key={`shift-${item.district.id}`}
                className="h-full p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display font-extrabold text-[#143326] text-lg">
                      {item.district.name}
                    </h3>
                    <span className="text-xs text-[#64748B] font-medium block">
                      {item.district.geographicType}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 items-center py-3 border-y border-[#DCE5DF] text-center">
                    <div>
                      <span className="text-[11px] text-[#64748B] block">Hazard</span>
                      <strong className="font-mono text-sm font-bold text-amber-800 tabular-nums">
                        #{hazardRank}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#64748B] block">Shift</span>
                      <span
                        className={`font-mono font-bold text-xs tabular-nums ${
                          isBoosted
                            ? 'text-rose-700'
                            : isReduced
                            ? 'text-[#475569]'
                            : 'text-[#1F513B]'
                        }`}
                      >
                        {isBoosted ? `+${item.rankDelta}` : isReduced ? `${item.rankDelta}` : '0'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#64748B] block">Equity</span>
                      <strong className="font-mono text-sm font-bold text-[#143326] tabular-nums">
                        #{equityRank}
                      </strong>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    {item.district.id === 'madurai' &&
                      'Jumps to Rank #1 statewide due to 64% agrarian dependency, dried Oorani tanks, and acute rural poverty.'}
                    {item.district.id === 'kanniyakumari' &&
                      'Jumps +2 tiers to Rank #2 as coastal groundwater turns saline, threatening drinking water in 120+ fishing hamlets.'}
                    {item.district.id === 'chennai' &&
                      'Drops from #1 to #3 because 4 desalination plants and high hospital density provide municipal coping buffers.'}
                    {item.district.id === 'coimbatore' &&
                      'Maintains #4 priority because textile and manufacturing employment gives families diversified wage sources.'}
                  </p>
                </div>

                <button
                  onClick={() => {
                    onSelectDistrict(item.district.id);
                    onExploreMap();
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#F4F7F5] hover:bg-[#143326] text-[#143326] hover:text-white border border-[#DCE5DF] hover:border-[#143326] text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[42px] flex items-center justify-center gap-1.5"
                >
                  <span>Inspect On Map</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
