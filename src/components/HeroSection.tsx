import React from 'react';
import { CalculatedDistrictScore } from '../types/risk';
import { ArrowRight, AlertTriangle, Scale, CheckCircle2, Building, Users } from './Icons';
import heroLandscapeImg from '../assets/images/equirisk_hero_landscape_1791478913600.jpg';

interface HeroSectionProps {
  districtScores: CalculatedDistrictScore[];
  selectedDistrictId: string;
  onSelectDistrict: (id: string) => void;
  onExploreMap: () => void;
  onLearnMore: () => void;
  onViewEquityComparison: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  districtScores,
  selectedDistrictId,
  onSelectDistrict,
  onExploreMap,
  onViewEquityComparison,
}) => {
  return (
    <section
      id="home"
      className="relative py-14 sm:py-20 lg:py-24 overflow-hidden bg-transparent"
    >
      {/* LAYER 1: Responsive Forest-Harmonized Landscape Backdrop */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/kind_of_art_6170c76f.jpeg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[68%_bottom] md:object-[60%_bottom] lg:object-bottom opacity-85 hue-rotate-[68deg] saturate-[0.72] contrast-[1.04] brightness-[1.06]"
        />
        <div className="absolute inset-0 bg-[#143326]/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F7F5]/75 via-[#F4F7F5]/35 to-[#F4F7F5]/80" />
      </div>

      {/* LAYER 2: Foreground Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Advisory Notice Bar */}
        <div className="flex justify-start">
          <div className="inline-flex items-start sm:items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/95 border border-[#DCE5DF] text-[#334155] text-xs sm:text-sm shadow-xs">
            <AlertTriangle className="w-4 h-4 text-[#B7791F] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-[#143326] font-semibold">Planning Support Model:</strong>{' '}
              Risk scores and rankings are decision-support estimates for exploration, not official statutory emergency warnings.
            </span>
          </div>
        </div>

        {/* Main 12-Column Balanced Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Core Briefing Card */}
          <div className="lg:col-span-7 flex">
            <div className="w-full bg-white/96 backdrop-blur-sm border border-[#DCE5DF] p-6 sm:p-9 rounded-2xl shadow-sm flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1F513B]">
                  <span>State Emergency Operations Framework</span>
                  <span className="text-[#94A3B8]">·</span>
                  <span className="font-mono text-[#475569] normal-case tracking-normal">
                    Tamil Nadu Pilot (Phase I)
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#143326] tracking-tight leading-[1.12]">
                  Understand Climate Risk.{' '}
                  <span className="text-[#1F513B]">Prioritize People.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-2xl">
                  Explore climate hazards across Tamil Nadu and identify where vulnerable communities may need additional support. Move beyond asset-value bias to direct public resources where human coping capacity is lowest.
                </p>

                {/* Hairline 2x2 Summary Grid (flat, no nested cards) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-[#DCE5DF] divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5DF]">
                  <div className="py-4 sm:pr-5 space-y-1.5 sm:border-b sm:border-[#DCE5DF]">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#143326]">
                      <CheckCircle2 className="w-4 h-4 text-[#1F513B] shrink-0" />
                      <span>What It Is</span>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Public decision-support tool balancing physical weather hazards with socio-economic vulnerability.
                    </p>
                  </div>

                  <div className="py-4 sm:pl-5 space-y-1.5 sm:border-b sm:border-[#DCE5DF]">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#143326]">
                      <Scale className="w-4 h-4 text-[#1F513B] shrink-0" />
                      <span>What It Shows</span>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Why rural farmers and coastal hamlets need higher priority than raw property loss suggests.
                    </p>
                  </div>

                  <div className="py-4 sm:pr-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#143326]">
                      <Users className="w-4 h-4 text-[#1F513B] shrink-0" />
                      <span>Who It Is For</span>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      District Disaster Management Authorities, District Collectors, NGOs, and public health responders.
                    </p>
                  </div>

                  <div className="py-4 sm:pl-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#143326]">
                      <Building className="w-4 h-4 text-[#1F513B] shrink-0" />
                      <span>What To Do Next</span>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      Explore the live Risk Map, inspect district profiles, or download an official Action Brief.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <button
                    onClick={onExploreMap}
                    className="px-6 py-3.5 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-colors cursor-pointer min-h-[48px]"
                  >
                    <span>Explore Risk Map</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button
                    onClick={onViewEquityComparison}
                    className="px-6 py-3.5 rounded-xl bg-[#F4F7F5] hover:bg-[#E7EFEA] text-[#143326] border border-[#DCE5DF] font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[48px]"
                  >
                    <span>Compare Equity vs. Hazard</span>
                  </button>
                </div>

                {/* Aligned Baseline Metrics */}
                <div className="pt-5 border-t border-[#DCE5DF] grid grid-cols-3 gap-4 text-left">
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold font-mono text-[#143326] tabular-nums">
                      4 Pilot
                    </span>
                    <span className="text-xs sm:text-sm text-[#475569]">
                      Demonstration Districts
                    </span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold font-mono text-[#1F513B] tabular-nums">
                      50 / 20 / 30
                    </span>
                    <span className="text-xs sm:text-sm text-[#475569]">
                      Hazard, Exposure & Equity
                    </span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold font-mono text-[#143326] tabular-nums">
                      Live API
                    </span>
                    <span className="text-xs sm:text-sm text-[#475569]">
                      Weather Telemetry Sync
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: District Score Overview Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden bg-white border border-[#DCE5DF] shadow-sm flex flex-col">
              {/* Landscape Header */}
              <div className="relative h-52 sm:h-56 w-full overflow-hidden shrink-0">
                <img
                  src={heroLandscapeImg}
                  alt="Rural Tamil Nadu agricultural landscape with Western Ghats in distance"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D231A]/90 via-[#0D231A]/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#DCE7DF] font-semibold block mb-1">
                    Tamil Nadu Agro-Climatic Zones
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    Protecting Frontline Communities
                  </h2>
                </div>
              </div>

              {/* Clean District Rows */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2 border-b border-[#DCE5DF] pb-3">
                  <span className="font-bold text-[#143326] uppercase tracking-wider text-xs">
                    Pilot District Risk Scores
                  </span>
                  <span className="font-mono text-xs text-[#1F513B] font-semibold">
                    Equity Lens
                  </span>
                </div>

                <div className="divide-y divide-[#DCE5DF]">
                  {districtScores.slice(0, 4).map((item) => {
                    const isSelected = item.district.id === selectedDistrictId;
                    return (
                      <button
                        key={item.district.id}
                        onClick={() => {
                          onSelectDistrict(item.district.id);
                          onExploreMap();
                        }}
                        className={`w-full py-3.5 px-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-4 rounded-xl min-h-[56px] ${
                          isSelected
                            ? 'bg-[#EDF3EF] text-[#143326]'
                            : 'hover:bg-[#F4F7F5]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-display font-bold text-[15px] text-[#143326]">
                              {item.district.name}
                            </span>
                            <span className="text-xs text-[#64748B]">
                              {item.district.tamilName}
                            </span>
                          </div>
                          <span className="text-xs sm:text-sm text-[#475569] block truncate">
                            {item.district.primaryHazardType} · {item.district.geographicType}
                          </span>
                        </div>

                        <div className="text-right shrink-0 flex items-baseline gap-1 font-mono tabular-nums">
                          <span className="text-xl font-extrabold text-[#143326]">
                            {item.equityRiskScore}
                          </span>
                          <span className="text-xs text-[#64748B]">/100</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
