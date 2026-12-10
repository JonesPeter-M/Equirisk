import React from 'react';
import { Flame, Building, HeartPulse, AlertTriangle, ArrowRight } from './Icons';

interface MethodologyViewProps {
  onBackToMap?: () => void;
}

export const MethodologyView: React.FC<MethodologyViewProps> = ({ onBackToMap }) => {
  return (
    <div id="methodology" className="max-w-5xl mx-auto w-full space-y-8 text-[#1E293B]">
      {/* Title & Banner */}
      <div className="border-b border-[#DCE5DF] pb-6 text-left space-y-2.5">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
          Mathematical Formulation & Data Pipeline
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#143326] tracking-tight">
          EquiRisk Decision-Support Methodology
        </h2>
        <p className="text-[#334155] text-base sm:text-lg max-w-3xl leading-relaxed">
          Standard disaster allocation systems lean heavily toward metropolitan commercial centres because hazard metrics scale with economic assets at risk. EquiRisk incorporates socio-economic vulnerability indicators so frontline communities receive fair planning consideration.
        </p>
      </div>

      {/* 1. Core Formula */}
      <div className="bg-white border border-[#DCE5DF] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold text-[#143326]">
            The Composite Equity Risk Index
          </h3>
          <span className="text-xs font-mono text-[#1F513B] font-bold">
            0–100 Normalized Scale
          </span>
        </div>

        {/* Operational Equation */}
        <div className="p-6 sm:p-7 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] text-center space-y-2.5">
          <div className="text-xs text-[#1F513B] uppercase tracking-wider font-bold">
            Operational Equation
          </div>
          <div className="text-lg sm:text-2xl font-extrabold text-[#143326] font-mono tabular-nums">
            Risk Score = (<span className="text-amber-800">Hazard</span> × 0.5) + (
            <span className="text-sky-800">Exposure</span> × 0.2) + (
            <span className="text-rose-800">Vulnerability</span> × 0.3)
          </div>
          <p className="text-xs sm:text-sm text-[#475569]">
            In El Niño simulation mode:{' '}
            <code className="text-[#143326] font-mono font-bold">
              Hazard_adjusted = Hazard × Scenario_Multiplier
            </code>
          </p>
        </div>

        {/* 3 Pillars Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
              <Flame className="w-4 h-4 text-[#B7791F] shrink-0" />
              <span>Hazard (Weight: 50%)</span>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              Meteorological intensity: rainfall departure from 30-year normal, SPEI drought index, and thermal anomaly.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] space-y-2">
            <div className="flex items-center gap-2 text-sky-800 font-bold text-sm">
              <Building className="w-4 h-4 text-sky-700 shrink-0" />
              <span>Exposure (Weight: 20%)</span>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              Human settlements, population density, coastal buffers, and agricultural crop area situated within hazard bounds.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] space-y-2">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
              <HeartPulse className="w-4 h-4 text-rose-700 shrink-0" />
              <span>Vulnerability (Weight: 30%)</span>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              Socio-economic coping deficits: poverty rate (% BPL), distance to tertiary healthcare, and kutcha informal housing.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Walkthrough */}
      <div className="bg-white border border-[#DCE5DF] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
        <h3 className="font-display text-xl font-extrabold text-[#143326]">
          Why Equity Adjustments Matter in Prioritization
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm leading-relaxed">
          <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <h4 className="font-display font-bold text-amber-950 text-base">
              Hazard-Only Allocation
            </h4>
            <p className="text-[#334155] leading-relaxed">
              Focusing solely on raw physical metrics or insured capital directs emergency assistance predominantly to large urban hubs (e.g. Chennai) because economic exposure is massive.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[#EDF3EF] border border-[#DCE5DF] space-y-2">
            <h4 className="font-display font-bold text-[#143326] text-base">
              Equity-Adjusted Prioritization
            </h4>
            <p className="text-[#334155] leading-relaxed">
              Factoring in living conditions and lack of recovery buffers brings districts like Kanniyakumari and Madurai up the priority list, protecting vulnerable fishing hamlets and rainfed smallholders.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Limitations & Disclaimers */}
      <div className="p-5 rounded-2xl bg-amber-50/90 border border-amber-200 text-sm text-amber-950 space-y-2">
        <div className="flex items-center gap-2 font-bold">
          <AlertTriangle className="w-4 h-4 text-[#B7791F] shrink-0" />
          <span>Demo Data & Planning Model Disclosures</span>
        </div>
        <p className="leading-relaxed">
          Demo decision-support model. Risk scores and rankings are estimates for exploration and planning, not official forecasts or emergency warnings. Data coverage and accuracy may vary.
        </p>
      </div>

      {onBackToMap && (
        <div className="flex justify-center pt-2">
          <button
            onClick={onBackToMap}
            className="px-7 py-3.5 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white font-bold text-sm transition-colors cursor-pointer min-h-[46px] flex items-center gap-2"
          >
            <span>Return to Interactive Risk Map</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      )}
    </div>
  );
};
