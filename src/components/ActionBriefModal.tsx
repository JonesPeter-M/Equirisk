import React, { useState } from 'react';
import { CalculatedDistrictScore, ElNinoScenario, RankingMode } from '../types/risk';
import { DistrictWeatherLive } from '../services/weatherService';
import { getRiskColorClass } from '../utils/calculator';
import { downloadDistrictActionBriefPdf } from '../utils/pdfGenerator';
import { Printer, X, FileText, CheckCircle2, Download, RefreshCw } from './Icons';

interface ActionBriefModalProps {
  scoreData: CalculatedDistrictScore;
  scenario: ElNinoScenario;
  rankingMode: RankingMode;
  onClose: () => void;
  liveWeather?: DistrictWeatherLive | null;
  weatherProvider?: string;
}

export const ActionBriefModal: React.FC<ActionBriefModalProps> = ({
  scoreData,
  scenario,
  rankingMode,
  onClose,
  liveWeather,
  weatherProvider = 'WeatherAPI.com',
}) => {
  const { district, hazardScore, exposureScore, vulnerabilityScore, equityRiskScore, riskCategory } = scoreData;
  const colorClass = getRiskColorClass(riskCategory);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    setDownloadSuccess(false);
    try {
      await downloadDistrictActionBriefPdf({
        scoreData,
        scenario,
        rankingMode,
        liveWeather,
        weatherProvider,
      });
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E293B]/60 backdrop-blur-sm overflow-y-auto"
    >
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 bg-[#F8F9FA] flex items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-3 text-[#1B4332] font-bold text-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-[#1B4332] shadow-xs">
              <FileText className="w-5 h-5 text-[#1B4332]" />
            </div>
            <span id="brief-modal-title" className="text-base sm:text-lg font-extrabold tracking-tight">District Disaster Preparedness & Action Brief</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all duration-300 ease-in-out hover:-translate-y-0.5 cursor-pointer min-h-[42px] shadow-sm hover:shadow-md ${
                downloadSuccess
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#1B4332] hover:bg-[#2D6A4F] text-white'
              }`}
              title="Download official PDF document"
            >
              {isDownloading ? (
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
                  <span>Download PDF</span>
                </>
              )}
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#1B4332] shadow-xs text-xs font-bold flex items-center gap-1.5 transition-all duration-300 ease-in-out hover:-translate-y-0.5 cursor-pointer min-h-[42px]"
              title="Open browser print dialog"
            >
              <Printer className="w-4 h-4 text-[#1B4332]" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close action brief"
              className="p-2.5 rounded-xl text-[#475569] hover:text-[#1B4332] hover:bg-white shadow-xs transition-colors cursor-pointer min-h-[42px] min-w-[42px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#1E293B] bg-white print:p-0">
          {/* Document Header */}
          <div className="border-b border-slate-100 pb-5 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <div className="text-xs font-mono tracking-wider uppercase text-[#1B4332] font-bold">
                TAMIL NADU CLIMATE EQUITY DECISION SUPPORT SYSTEM
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B4332] mt-1 tracking-tight">
                Executive Action Brief: {district.name} District ({district.tamilName})
              </h1>
              <div className="text-xs text-[#475569] mt-1.5">
                Classification: <span className="font-semibold text-[#1E293B]">{district.geographicType}</span> · HQ: {district.administrativeCenter} · Pop: {district.population} · Code: <span className="font-mono font-bold text-[#1B4332]">{district.seocCode}</span>
              </div>
            </div>
            <div className="text-right sm:text-right text-left">
              <span className="text-xs font-mono text-[#475569] block">
                Scenario Protocol
              </span>
              <span className="text-sm font-bold text-amber-800 uppercase">
                {scenario} El Niño Model
              </span>
            </div>
          </div>

          {/* Risk Level Highlight */}
          <div className={`p-6 rounded-2xl ${colorClass.border} ${colorClass.bg} flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xs`}>
            <div>
              <span className="text-xs uppercase font-bold text-[#1B4332] block">
                Equity-Adjusted Composite Risk Score
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black font-mono text-[#1B4332]">
                  {equityRiskScore} / 100
                </span>
                <span className={`px-3 py-1 rounded-md text-xs font-bold ${colorClass.badgeBg}`}>
                  {riskCategory} Priority Tier
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-xs font-mono">
              <div className="p-3 rounded-xl bg-white shadow-xs">
                <span className="text-[10px] text-[#475569] block font-sans">Hazard</span>
                <span className="font-bold text-amber-800 text-sm sm:text-base">{hazardScore}</span>
              </div>
              <div className="p-3 rounded-xl bg-white shadow-xs">
                <span className="text-[10px] text-[#475569] block font-sans">Exposure</span>
                <span className="font-bold text-sky-800 text-sm sm:text-base">{exposureScore}</span>
              </div>
              <div className="p-3 rounded-xl bg-white shadow-xs">
                <span className="text-[10px] text-[#475569] block font-sans">Vulnerability</span>
                <span className="font-bold text-rose-800 text-sm sm:text-base">{vulnerabilityScore}</span>
              </div>
            </div>
          </div>

          {/* Telemetry Observation */}
          {liveWeather && (
            <div className="p-5 rounded-2xl bg-[#F8F9FA] space-y-2 text-xs shadow-xs">
              <div className="flex justify-between items-center text-xs font-mono text-[#1B4332] font-bold uppercase">
                <span>SEOC Weather Telemetry ({weatherProvider})</span>
                <span>Observed: {liveWeather.lastUpdated}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[#475569] font-mono text-xs">
                <div>Temp: <strong className="text-[#1E293B]">{liveWeather.temperature.toFixed(1)}°C</strong></div>
                <div>Feels Like: <strong className="text-amber-800">{liveWeather.apparentTemperature.toFixed(1)}°C</strong></div>
                <div>Humidity: <strong className="text-sky-800">{liveWeather.relativeHumidity}%</strong></div>
                <div>Condition: <span className="font-sans font-medium text-[#1E293B]">{liveWeather.weatherCondition}</span></div>
              </div>
            </div>
          )}

          {/* Situation Analysis */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              1. Situation Analysis & Vulnerability Drivers
            </h3>
            <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed bg-[#F8F9FA] p-5 rounded-2xl shadow-xs">
              {district.whyExplanation[scenario]}
            </p>
          </div>

          {/* Recommended Operations */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              2. Recommended Immediate & Short-Term Relief Operations
            </h3>
            <div className="space-y-3">
              {district.recommendations.map((rec, i) => (
                <div
                  key={`brief-${rec.id}`}
                  className="p-4 sm:p-5 rounded-2xl bg-[#F8F9FA] flex items-start gap-3.5 text-xs shadow-xs"
                >
                  <span className="w-6 h-6 rounded-lg bg-emerald-50 text-[#1B4332] font-bold font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex flex-wrap justify-between items-start gap-2">
                      <strong className="text-sm font-bold text-[#1E293B]">
                        {rec.title}
                      </strong>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white text-[#475569] shadow-xs">
                        {rec.timeline}
                      </span>
                    </div>
                    <p className="text-xs text-[#1E293B] leading-relaxed">
                      {rec.description}
                    </p>
                    <div className="text-[11px] text-[#475569] flex flex-wrap gap-4 pt-1 font-medium">
                      <span>Agency: <strong className="text-[#1E293B]">{rec.leadAgency}</strong></span>
                      <span>Target: <strong className="text-[#1B4332]">{rec.targetAudience}</strong></span>
                      <span>Impact: <strong className="text-[#1E293B]">{rec.impactLevel}</strong> | Cost: <strong className="text-[#1E293B]">{rec.costLevel}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer Footer */}
          <div className="pt-4 border-t border-slate-100 text-[11px] text-[#475569] leading-relaxed">
            Planning decision-support advisory. Data coverage and accuracy may vary. Not an official emergency warning.
          </div>
        </div>

        {/* Footer Controls */}
        <div className="p-5 border-t border-slate-100 bg-[#F8F9FA] flex justify-between gap-3 print:hidden">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#475569] shadow-xs text-xs font-semibold cursor-pointer min-h-[42px]"
          >
            Close
          </button>
          <div className="flex gap-2.5">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#1B4332] shadow-xs text-xs font-bold flex items-center gap-1.5 cursor-pointer min-h-[42px]"
            >
              <Printer className="w-3.5 h-3.5 text-[#1B4332]" />
              <span>Print</span>
            </button>
            <button
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className="px-6 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-0.5 min-h-[42px] shadow-sm hover:shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF Brief</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
