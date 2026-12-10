import React, { useState } from 'react';
import { CalculatedDistrictScore, ElNinoScenario, RankingMode } from '../types/risk';
import { getRiskColorClass } from '../utils/calculator';
import { Scale, Flame, Building, HeartPulse, X, ShieldAlert } from './Icons';

interface CompareDistrictsModalProps {
  districtScores: CalculatedDistrictScore[];
  initialSelectedIds?: string[];
  onClose: () => void;
  scenario: ElNinoScenario;
  rankingMode: RankingMode;
}

export const CompareDistrictsModal: React.FC<CompareDistrictsModalProps> = ({
  districtScores,
  initialSelectedIds = ['kanniyakumari', 'chennai', 'madurai'],
  onClose,
  scenario,
  rankingMode,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialSelectedIds.length > 0 ? initialSelectedIds : ['kanniyakumari', 'chennai', 'madurai']
  );

  const toggleDistrict = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 2) {
        setSelectedIds(selectedIds.filter((item) => item !== id));
      }
    } else {
      if (selectedIds.length < 4) {
        setSelectedIds([...selectedIds, id]);
      }
    }
  };

  const selectedDistricts = districtScores.filter((d) => selectedIds.includes(d.district.id));
  const highestEquityDistrict = [...selectedDistricts].sort((a, b) => b.equityRiskScore - a.equityRiskScore)[0];
  const highestHazardDistrict = [...selectedDistricts].sort((a, b) => b.hazardScore - a.hazardScore)[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E293B]/60 backdrop-blur-sm overflow-y-auto"
    >
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 bg-[#F8F9FA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-[#1B4332] shadow-xs">
              <Scale className="w-6 h-6 text-[#1B4332]" />
            </div>
            <div>
              <h2 id="compare-modal-title" className="text-xl sm:text-2xl font-extrabold text-[#1B4332] tracking-tight">
                Multi-District Comparative Resilience Matrix
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Evaluating trade-offs between physical hazard severity and socio-economic vulnerability
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close comparison"
            className="p-2.5 rounded-xl text-[#475569] hover:text-[#1B4332] hover:bg-white shadow-xs transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* District Selector Pills */}
        <div className="px-6 py-4 border-b border-slate-100 bg-white flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[#1E293B] font-bold">Select up to 4 districts to compare:</span>
            <div className="flex flex-wrap gap-2">
              {districtScores.map((item) => {
                const isSelected = selectedIds.includes(item.district.id);
                return (
                  <button
                    key={item.district.id}
                    onClick={() => toggleDistrict(item.district.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ease-in-out hover:-translate-y-0.5 cursor-pointer min-h-[38px] ${
                      isSelected
                        ? 'bg-[#1B4332] text-white shadow-sm'
                        : 'bg-[#F8F9FA] text-[#1E293B] hover:bg-slate-100 shadow-xs'
                    }`}
                  >
                    {item.district.name} {isSelected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="text-xs font-mono text-[#475569]">
            Active Scenario: <strong className="text-[#1B4332] uppercase">{scenario} El Niño</strong>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[#1E293B]">
          {/* Disparity Insight Callout */}
          <div className="p-5 rounded-2xl bg-[#F8F9FA] text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[#1B4332] font-bold uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-[#1B4332]" />
                Key Equity Disparity Insight
              </div>
              <p className="text-[#1E293B] leading-relaxed">
                Notice the divergence: <strong className="text-amber-800">{highestHazardDistrict?.district.name}</strong> experiences high physical hazard or capital asset density ({highestHazardDistrict?.hazardScore}/100), yet <strong className="text-[#1B4332]">{highestEquityDistrict?.district.name}</strong> claims highest equity priority ({highestEquityDistrict?.equityRiskScore}/100) due to concentrated rural poverty and lower institutional recovery buffers.
              </p>
            </div>
            <div className="shrink-0 px-5 py-3 rounded-2xl bg-white shadow-sm text-center">
              <span className="text-xs text-[#475569] block">Top Equity Priority</span>
              <span className="text-base font-extrabold text-[#1B4332] font-mono">
                {highestEquityDistrict?.district.name} ({highestEquityDistrict?.equityRiskScore})
              </span>
            </div>
          </div>

          {/* Comparative Bar Chart Visualization */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332] mb-3">
              Composite Risk Score Comparison (0 - 100)
            </h3>
            <div className="space-y-3.5 bg-[#F8F9FA] p-5 rounded-2xl shadow-xs">
              {selectedDistricts.map((item) => {
                const colorClass = getRiskColorClass(item.riskCategory);
                return (
                  <div key={`bar-${item.district.id}`} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-[#24332B] flex items-center gap-2">
                        <span>{item.district.name}</span>
                        <span className="text-xs text-[#53635A]">
                          ({item.district.geographicType})
                        </span>
                      </span>
                      <div className="flex items-center gap-3 font-mono">
                        <span className="text-[#53635A] text-xs">
                          Hazard: <strong className="text-amber-800">{item.hazardScore}</strong>
                        </span>
                        <span className="text-[#53635A] text-xs">
                          Vuln: <strong className="text-rose-800">{item.vulnerabilityScore}</strong>
                        </span>
                        <span className="font-bold text-[#1B4332] text-sm">
                          Equity Score: {item.equityRiskScore}
                        </span>
                      </div>
                    </div>

                    <div className="h-3.5 w-full bg-[#FAF8F1] rounded-full overflow-hidden flex border border-[#D8E6D5]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${item.equityRiskScore}%`,
                          backgroundColor: colorClass.hex,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Grouped Component Bars */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332] mb-3">
              Tri-Pillar Breakdown: Hazard (H) vs Exposure (E) vs Vulnerability (V)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {selectedDistricts.map((item) => (
                <div
                  key={`card-${item.district.id}`}
                  className="p-4 rounded-xl bg-white border border-[#D8E6D5] space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#1B4332] text-sm">{item.district.name}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        getRiskColorClass(item.riskCategory).badgeBg
                      }`}
                    >
                      {item.riskCategory}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between text-[#53635A] text-xs mb-0.5">
                        <span className="flex items-center gap-1 text-amber-800 font-medium">
                          <Flame className="w-3 h-3 text-amber-600" /> Hazard
                        </span>
                        <span className="font-mono text-[#24332B] font-bold">{item.hazardScore}</span>
                      </div>
                      <div className="h-2 w-full bg-[#FAF8F1] rounded-full overflow-hidden border border-[#D8E6D5]">
                        <div
                          className="h-full bg-amber-600 rounded-full"
                          style={{ width: `${item.hazardScore}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[#53635A] text-xs mb-0.5">
                        <span className="flex items-center gap-1 text-sky-800 font-medium">
                          <Building className="w-3 h-3 text-sky-600" /> Exposure
                        </span>
                        <span className="font-mono text-[#24332B] font-bold">{item.exposureScore}</span>
                      </div>
                      <div className="h-2 w-full bg-[#FAF8F1] rounded-full overflow-hidden border border-[#D8E6D5]">
                        <div
                          className="h-full bg-sky-600 rounded-full"
                          style={{ width: `${item.exposureScore}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[#53635A] text-xs mb-0.5">
                        <span className="flex items-center gap-1 text-rose-800 font-medium">
                          <HeartPulse className="w-3 h-3 text-rose-600" /> Vulnerability
                        </span>
                        <span className="font-mono text-[#24332B] font-bold">{item.vulnerabilityScore}</span>
                      </div>
                      <div className="h-2 w-full bg-[#FAF8F1] rounded-full overflow-hidden border border-[#D8E6D5]">
                        <div
                          className="h-full bg-rose-600 rounded-full"
                          style={{ width: `${item.vulnerabilityScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicator Comparison Table */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332] mb-3">
              Indicators Matrix
            </h3>
            <div className="overflow-x-auto rounded-2xl shadow-xs bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FA] text-[#1B4332] border-b border-slate-100">
                    <th className="p-3.5 font-bold">Civic / Climate Indicator</th>
                    {selectedDistricts.map((d) => (
                      <th key={d.district.id} className="p-3.5 font-bold text-center">
                        {d.district.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[#1E293B]">
                  <tr>
                    <td className="p-3.5 font-semibold">Equity-Adjusted Priority Score (0-100)</td>
                    {selectedDistricts.map((d) => (
                      <td key={d.district.id} className="p-3.5 text-center font-extrabold text-[#1B4332] text-sm">
                        {d.equityRiskScore}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium">Raw Physical Hazard Score (0-100)</td>
                    {selectedDistricts.map((d) => (
                      <td key={d.district.id} className="p-3.5 text-center text-amber-800 font-bold">
                        {d.hazardScore}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium">Poverty Rate (% BPL)</td>
                    {selectedDistricts.map((d) => (
                      <td key={d.district.id} className="p-3.5 text-center">
                        {d.district.indicators.povertyRatePercent}%
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium">Healthcare Density Score (0-100)</td>
                    {selectedDistricts.map((d) => (
                      <td key={d.district.id} className="p-3.5 text-center">
                        {d.district.indicators.healthcareAccessScore}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium">Agrarian / Fisher Dependence (% workforce)</td>
                    {selectedDistricts.map((d) => (
                      <td key={d.district.id} className="p-3.5 text-center">
                        {d.district.indicators.agriculturalDependencePercent}%
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-medium">Informal / Kutcha Housing (%)</td>
                    {selectedDistricts.map((d) => (
                      <td key={d.district.id} className="p-3.5 text-center text-rose-800 font-semibold">
                        {d.district.indicators.informalHousingPercent}%
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-100 bg-[#F8F9FA] flex justify-end">
          <button
            onClick={onClose}
            className="px-7 py-3 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold transition-all duration-300 ease-in-out hover:-translate-y-0.5 cursor-pointer min-h-[44px] shadow-sm hover:shadow-md"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
};
