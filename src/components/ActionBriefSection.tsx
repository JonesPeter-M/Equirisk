import React, { useState } from 'react';
import { CalculatedDistrictScore, ElNinoScenario, RankingMode } from '../types/risk';
import { DistrictWeatherLive } from '../services/weatherService';
import { downloadDistrictActionBriefPdf } from '../utils/pdfGenerator';
import {
  FileText,
  Download,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
} from './Icons';

interface ActionBriefSectionProps {
  districtScores: CalculatedDistrictScore[];
  selectedDistrictId: string;
  onSelectDistrict: (id: string) => void;
  onOpenBriefModal: (id: string) => void;
  scenario: ElNinoScenario;
  rankingMode: RankingMode;
  weatherData?: Record<string, DistrictWeatherLive> | null;
  weatherProvider?: string;
}

export const ActionBriefSection: React.FC<ActionBriefSectionProps> = ({
  districtScores,
  selectedDistrictId,
  onSelectDistrict,
  onOpenBriefModal,
  scenario,
  rankingMode,
  weatherData,
  weatherProvider = 'WeatherAPI.com',
}) => {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const activeDistrictData =
    districtScores.find((d) => d.district.id === selectedDistrictId) || districtScores[0];

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    setDownloadSuccess(false);
    try {
      await downloadDistrictActionBriefPdf({
        scoreData: activeDistrictData,
        scenario,
        rankingMode,
        liveWeather: weatherData ? weatherData[activeDistrictData.district.id] : null,
        weatherProvider,
      });
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      onOpenBriefModal(activeDistrictData.district.id);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <section id="action-brief" className="py-16 sm:py-20 lg:py-24 bg-white/80 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-left space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
            Action Planning Module
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
            Turn Risk Insights into Action
          </h2>
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            Move directly from diagnostic risk scores to concrete administrative and humanitarian tasks. Generate comprehensive, district-specific preparedness briefs customized for the State Emergency Operations Centre (SEOC) and field NGOs.
          </p>
        </div>

        {/* Action Planner Card */}
        <div className="bg-white border border-[#DCE5DF] rounded-2xl p-6 sm:p-9 shadow-sm max-w-4xl space-y-7">
          {/* Step 1: District Selector */}
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#1F513B]">
              1. Select Target District for Preparedness Brief
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {districtScores.map((d) => {
                const isSelected = d.district.id === selectedDistrictId;
                return (
                  <button
                    key={`btn-brief-${d.district.id}`}
                    type="button"
                    onClick={() => onSelectDistrict(d.district.id)}
                    className={`p-3.5 rounded-xl text-left transition-colors cursor-pointer min-h-[58px] border ${
                      isSelected
                        ? 'bg-[#143326] text-white border-[#143326]'
                        : 'bg-[#F4F7F5] text-[#1E293B] border-[#DCE5DF] hover:bg-[#E7EFEA]'
                    }`}
                  >
                    <span className="block text-sm font-bold leading-snug">{d.district.name}</span>
                    <span
                      className={`text-xs font-mono tabular-nums block mt-0.5 ${
                        isSelected ? 'text-[#DCE7DF]' : 'text-[#475569]'
                      }`}
                    >
                      Score: {d.equityRiskScore}/100
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active District Summary Strip */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#143326] shrink-0" />
              <span className="font-display font-bold text-[#143326]">
                {activeDistrictData.district.name} ({activeDistrictData.district.tamilName})
              </span>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-xs sm:text-sm text-[#475569]">
                HQ: {activeDistrictData.district.administrativeCenter}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono tabular-nums">
              <span>
                Hazard: <strong className="text-amber-800">{activeDistrictData.hazardScore}</strong>
              </span>
              <span>
                Vulnerability: <strong className="text-rose-800">{activeDistrictData.vulnerabilityScore}</strong>
              </span>
              <span>
                Tier: <strong className="text-[#143326]">{activeDistrictData.riskCategory}</strong>
              </span>
            </div>
          </div>

          {/* Step 2: Recommendations List */}
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#1F513B]">
              2. Immediate & Short-Term Relief Operations
            </span>
            <div className="divide-y divide-[#DCE5DF] border border-[#DCE5DF] rounded-xl bg-white">
              {activeDistrictData.district.recommendations.slice(0, 3).map((rec, i) => (
                <div
                  key={`brief-rec-${rec.id}`}
                  className="p-4 sm:p-5 flex items-start gap-4"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#EDF3EF] text-[#143326] font-bold font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                    0{i + 1}
                  </span>
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <strong className="text-sm sm:text-base font-bold text-[#143326]">
                        {rec.title}
                      </strong>
                      <span className="text-xs font-mono text-[#475569] shrink-0">
                        {rec.timeline}
                      </span>
                    </div>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {rec.description}
                    </p>
                    <div className="text-xs text-[#475569] flex flex-wrap gap-x-5 gap-y-1 pt-1">
                      <span>
                        Lead: <strong className="text-[#1E293B]">{rec.leadAgency}</strong>
                      </span>
                      <span>
                        Audience: <strong className="text-[#1F513B]">{rec.targetAudience}</strong>
                      </span>
                      <span>
                        Impact: <strong className="text-[#1E293B]">{rec.impactLevel}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#B7791F] shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>Planning Advisory Notice:</strong> Generated briefs are decision-support resources designed for inter-agency coordination and pre-emptive resource deployment. They do not constitute official statutory directives or emergency declarations.
            </div>
          </div>

          {/* Step 3: Action Buttons */}
          <div className="pt-4 border-t border-[#DCE5DF] flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3.5">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="px-6 py-3.5 rounded-xl bg-[#F4F7F5] hover:bg-[#E7EFEA] text-[#143326] border border-[#DCE5DF] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors min-h-[48px]"
            >
              {isGeneratingPdf ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Compiling PDF...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#1F513B]" />
                  <span>PDF Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-[#143326]" />
                  <span>Download PDF Brief</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenBriefModal(activeDistrictData.district.id)}
              className="px-6 py-3.5 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer transition-colors min-h-[48px]"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Generate Action Brief</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
