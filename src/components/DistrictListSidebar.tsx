import React, { useState } from 'react';
import { CalculatedDistrictScore, RankingMode } from '../types/risk';
import { getRiskColorClass } from '../utils/calculator';
import { Search, Flame, Building, HeartPulse } from './Icons';

interface DistrictListSidebarProps {
  districtScores: CalculatedDistrictScore[];
  selectedDistrictId: string;
  onSelectDistrict: (id: string) => void;
  rankingMode: RankingMode;
}

export const DistrictListSidebar: React.FC<DistrictListSidebarProps> = ({
  districtScores,
  selectedDistrictId,
  onSelectDistrict,
  rankingMode,
}) => {
  const [search, setSearch] = useState('');

  const sortedDistricts = [...districtScores].sort((a, b) => {
    if (rankingMode === 'equity') {
      return b.equityRiskScore - a.equityRiskScore;
    }
    return b.hazardOnlyScore - a.hazardOnlyScore;
  });

  const filteredDistricts = sortedDistricts.filter(
    (d) =>
      d.district.name.toLowerCase().includes(search.toLowerCase()) ||
      d.district.tamilName.includes(search) ||
      d.district.primaryHazardType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden shadow-xs">
      {/* Sidebar Header */}
      <div className="p-4 sm:p-5 border-b border-[#DCE5DF] bg-[#F4F7F5] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display font-extrabold text-[#143326] text-sm">
            District Priority Queue
          </span>
          <span className="text-xs font-mono text-[#1F513B] font-bold tabular-nums">
            {filteredDistricts.length} Districts
          </span>
        </div>
        <p className="text-xs text-[#475569]">
          Sorted by{' '}
          <strong className="text-[#143326]">
            {rankingMode === 'equity' ? 'Equity-Adjusted Index' : 'Raw Hazard Intensity'}
          </strong>
        </p>

        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search district, hazard..."
            aria-label="Search pilot districts"
            className="w-full bg-white border border-[#DCE5DF] rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#143326]"
          />
        </div>
      </div>

      {/* List of Districts */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filteredDistricts.map((item, index) => {
          const isSelected = item.district.id === selectedDistrictId;
          const score = rankingMode === 'equity' ? item.equityRiskScore : item.hazardOnlyScore;
          const colorClass = getRiskColorClass(item.riskCategory);
          const currentRank = index + 1;

          return (
            <button
              key={item.district.id}
              onClick={() => onSelectDistrict(item.district.id)}
              className={`w-full text-left p-3.5 rounded-xl transition-colors cursor-pointer group border ${
                isSelected
                  ? 'bg-[#EDF3EF] border-[#143326]'
                  : 'bg-white border-[#DCE5DF] hover:bg-[#F4F7F5]'
              }`}
            >
              {/* Rank and District Name */}
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-lg text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                      currentRank === 1
                        ? 'bg-rose-600 text-white'
                        : currentRank === 2
                        ? 'bg-[#B7791F] text-white'
                        : 'bg-[#143326] text-white'
                    }`}
                  >
                    {currentRank}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-display font-extrabold text-sm text-[#143326]">
                        {item.district.name}
                      </span>
                      <span className="text-xs text-[#64748B]">
                        {item.district.tamilName}
                      </span>
                    </div>
                    <span className="text-xs text-[#475569] block truncate">
                      {item.district.geographicType}
                    </span>
                  </div>
                </div>

                {/* Score Display */}
                <div className="text-right shrink-0">
                  <div className="flex items-baseline justify-end gap-0.5 font-mono tabular-nums">
                    <span className="text-lg font-extrabold text-[#143326] leading-none">
                      {score}
                    </span>
                    <span className="text-[11px] text-[#64748B]">/100</span>
                  </div>
                  <span
                    className={`inline-block mt-1 px-1.5 py-0.5 rounded text-[11px] font-bold border ${colorClass.badgeBg}`}
                  >
                    {item.riskCategory}
                  </span>
                </div>
              </div>

              {/* Component Mini Strip */}
              <div className="grid grid-cols-3 gap-1.5 text-xs font-mono tabular-nums pt-2 border-t border-[#DCE5DF]">
                <div className="flex items-center gap-1 text-[#475569]" title="Hazard component score">
                  <Flame className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>H:{item.hazardScore}</span>
                </div>
                <div className="flex items-center gap-1 text-[#475569]" title="Exposure component score">
                  <Building className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>E:{item.exposureScore}</span>
                </div>
                <div className="flex items-center gap-1 text-[#475569]" title="Vulnerability component score">
                  <HeartPulse className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                  <span>V:{item.vulnerabilityScore}</span>
                </div>
              </div>

              {/* Equity Delta Row */}
              {rankingMode === 'equity' && item.rankDelta !== 0 && (
                <div className="mt-2 text-xs flex items-center justify-between pt-2 border-t border-[#DCE5DF]/70">
                  <span className="text-[#475569]">Equity Shift:</span>
                  {item.rankDelta > 0 ? (
                    <span className="font-mono font-bold text-rose-700">
                      +{item.rankDelta} priority tier
                    </span>
                  ) : (
                    <span className="font-mono font-semibold text-[#475569]">
                      {item.rankDelta} (coping buffer)
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="p-3.5 bg-[#F4F7F5] border-t border-[#DCE5DF] text-xs text-[#475569]">
        Select a district to inspect metrics and preparedness actions.
      </div>
    </div>
  );
};
