import React from 'react';
import { ShieldAlert, ArrowRight, CheckCircle2 } from './Icons';
import communityResilienceImg from '../assets/images/equirisk_community_resilience_1791478927996.jpg';

interface AboutSectionProps {
  onExploreTools: () => void;
  onViewMethodology: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onExploreTools,
  onViewMethodology,
}) => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7F5]/85 border-y border-[#DCE5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-left space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
            About EquiRisk · Public Digital Service
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
            Why Climate Risk Needs an Equity Lens
          </h2>
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            In standard disaster risk reduction models, damage is calculated primarily in monetary terms: the value of roads, bridges, and commercial properties. This unintentionally pushes relief away from the people who need it most.
          </p>
        </div>

        {/* Two-Column Storytelling Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Clean Step Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-[#EDF3EF] text-[#143326] flex items-center justify-center font-mono font-bold text-sm shrink-0 mt-0.5">
                  01
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#143326]">
                    The Same Hazard Affects Communities Differently
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    A 42°C heatwave in an air-conditioned metropolitan apartment causes discomfort and high electricity bills. The same 42°C heatwave in a sheet-roof dwelling or on an outdoor agricultural field threatens heatstroke, cardiovascular distress, and lost daily wages.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-[#EDF3EF] text-[#143326] flex items-center justify-center font-mono font-bold text-sm shrink-0 mt-0.5">
                  02
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#143326]">
                    Why Vulnerable Groups Need Extra Consideration
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    Older adults living in remote coastal hamlets, artisanal fishers facing saline well-water intrusion, and smallholder farmers dependent on dry village tanks (ooranis) lack financial reserves and transport options. They bear the brunt of climate extremes without personal insurance buffers.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-[#EDF3EF] text-[#143326] flex items-center justify-center font-mono font-bold text-sm shrink-0 mt-0.5">
                  03
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#143326]">
                    How Equity-Adjusted Ranking Works
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    EquiRisk combines physical meteorological hazards (50%) with demographic exposure (20%) and socio-economic vulnerability (30%). This balances physical intensity with human coping capacity to guide district collectors and NGOs toward the most urgent planning priorities.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/90 border border-amber-200 text-sm text-amber-950 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#B7791F] shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong>Modelled vs. Verified Data Notice:</strong> Vulnerability scores in this demonstration prototype are synthetic benchmarks modelled from Census, NFHS-5, and NITI Aayog indicators to illustrate algorithmic weighting. Production deployment requires live ingestion of verified field datasets.
              </div>
            </div>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <button
                onClick={onExploreTools}
                className="px-6 py-3.5 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white font-bold text-sm sm:text-base flex items-center gap-2 transition-colors cursor-pointer min-h-[48px]"
              >
                <span>Explore Climate Decision Tools</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                onClick={onViewMethodology}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#EDF3EF] text-[#143326] border border-[#DCE5DF] font-bold text-sm sm:text-base flex items-center gap-2 transition-colors cursor-pointer min-h-[48px]"
              >
                <span>Read Full Methodology</span>
              </button>
            </div>
          </div>

          {/* Right Column: Documentary Photography Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden bg-white border border-[#DCE5DF] shadow-xs flex flex-col">
              <div className="relative h-72 sm:h-80 w-full shrink-0">
                <img
                  src={communityResilienceImg}
                  alt="Rural Tamil Nadu community leaders and farmers inspecting water tank irrigation channel"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D231A]/90 via-[#0D231A]/25 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#DCE7DF] font-semibold block mb-1">
                    Community Resilience in Action
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-white leading-snug">
                    Traditional tank (Oorani) water stewardship protects farming livelihoods during prolonged dry spells.
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-center space-y-4">
                <h4 className="font-display font-extrabold text-[#143326] text-lg">
                  What EquiRisk Delivers for Authorities
                </h4>
                <ul className="space-y-3.5 text-sm sm:text-[15px] text-[#334155]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1F513B] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">Differentiates raw asset losses from frontline human suffering</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1F513B] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">Enables early deployment of mobile water tankers, shade shelters, and fodder banks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1F513B] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">Generates immediate, printable Action Briefs for District Emergency Operations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
