import React from 'react';
import { RankingMode, ElNinoScenario } from '../types/risk';
import {
  Layers,
  Scale,
  ShieldAlert,
  Sliders,
  Sun,
  FileText,
  ArrowRight,
} from './Icons';

interface ClimateToolsSectionProps {
  onExploreMap: () => void;
  onOpenCompare: () => void;
  rankingMode: RankingMode;
  onToggleRankingMode: () => void;
  scenario: ElNinoScenario;
  onCycleScenario: () => void;
  onOpenWeatherSettings: () => void;
  onViewMethodology: () => void;
}

export const ClimateToolsSection: React.FC<ClimateToolsSectionProps> = ({
  onExploreMap,
  onOpenCompare,
  rankingMode,
  onToggleRankingMode,
  scenario,
  onCycleScenario,
  onOpenWeatherSettings,
  onViewMethodology,
}) => {
  const tools = [
    {
      id: 'explore-risk',
      step: '01',
      title: 'Explore District Risk',
      description:
        'Navigate the Tamil Nadu GIS satellite map, inspect district boundaries, and view localized vulnerability scores across Kanniyakumari, Chennai, Madurai, and Coimbatore.',
      icon: <Layers className="w-5 h-5 text-[#143326]" />,
      actionLabel: 'Launch Interactive Map',
      onClick: onExploreMap,
    },
    {
      id: 'compare-districts',
      step: '02',
      title: 'Compare Districts',
      description:
        'View side-by-side matrices comparing hazard severity against socio-economic coping capacity. Inspect why districts with lower GDP value may have higher human urgency.',
      icon: <Scale className="w-5 h-5 text-[#143326]" />,
      actionLabel: 'Open Comparison Matrix',
      onClick: onOpenCompare,
    },
    {
      id: 'equity-ranking',
      step: '03',
      title: 'Equity-Adjusted Ranking',
      description: `Switch between Raw Hazard intensity and Equity-Weighted priority. Currently active: ${
        rankingMode === 'equity' ? 'Equity-Adjusted Lens' : 'Hazard-Only Lens'
      }.`,
      icon: <ShieldAlert className="w-5 h-5 text-[#143326]" />,
      actionLabel: `Toggle Lens (${rankingMode === 'equity' ? 'Equity' : 'Hazard'})`,
      onClick: onToggleRankingMode,
      activeStatus: rankingMode === 'equity' ? 'Equity Active' : 'Hazard Active',
    },
    {
      id: 'scenario-testing',
      step: '04',
      title: 'Climate Scenario Testing',
      description: `Simulate El Niño stress scenarios (Weak, Moderate, Strong) to assess drought strain, groundwater depletion, and heatwaves. Current: ${scenario.toUpperCase()} scenario.`,
      icon: <Sliders className="w-5 h-5 text-[#143326]" />,
      actionLabel: `Cycle Scenario (${scenario.toUpperCase()})`,
      onClick: onCycleScenario,
      activeStatus: `${scenario.toUpperCase()} Mode`,
    },
    {
      id: 'weather-telemetry',
      step: '05',
      title: 'Weather Telemetry',
      description:
        'Review real-time meteorological observations powered by WeatherAPI.com and Open-Meteo. Configure custom API keys and explore gridded telemetry pipelines.',
      icon: <Sun className="w-5 h-5 text-[#143326]" />,
      actionLabel: 'Configure Weather Feeds',
      onClick: onOpenWeatherSettings,
    },
    {
      id: 'methodology-guide',
      step: '06',
      title: 'Understand the Methodology',
      description:
        'Review the mathematical formulation (Hazard 50% + Exposure 20% + Vulnerability 30%), civic data sources, indicator dictionaries, and limitations disclosures.',
      icon: <FileText className="w-5 h-5 text-[#143326]" />,
      actionLabel: 'View Detailed Formulation',
      onClick: onViewMethodology,
    },
  ];

  return (
    <section id="tools" className="py-16 sm:py-20 lg:py-24 bg-white/80 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 text-left space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
            Climate Decision Tools
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
            Integrated Resilience Features
          </h2>
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            Every feature connects directly to the working EquiRisk decision engine. Select any tool to simulate scenarios, explore GIS satellite layers, or generate disaster action briefs.
          </p>
        </div>

        {/* Equal-Height 6 Tool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className="h-full p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] flex items-center justify-center shrink-0">
                      {tool.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-[#64748B]">
                      TOOL {tool.step}
                    </span>
                  </div>
                  {tool.activeStatus && (
                    <span className="text-xs font-mono font-semibold text-[#1F513B]">
                      · {tool.activeStatus}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-bold text-[#143326] leading-snug">
                  {tool.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCE5DF]">
                <button
                  onClick={tool.onClick}
                  className="w-full py-3 px-4 rounded-xl bg-[#F4F7F5] hover:bg-[#143326] text-[#143326] hover:text-white border border-[#DCE5DF] hover:border-[#143326] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>{tool.actionLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
