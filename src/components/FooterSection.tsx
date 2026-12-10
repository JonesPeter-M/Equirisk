import React from 'react';
import { AppLogo } from './AppLogo';
import { RollingHillsFooter } from './NatureScenery';
import { AlertTriangle } from './Icons';

interface FooterSectionProps {
  onScrollTo: (id: string) => void;
  onOpenWeatherSettings: () => void;
  onOpenCompare: () => void;
  onOpenLogoSettings: () => void;
  customLogoUrl: string | null;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onScrollTo,
  onOpenWeatherSettings,
  onOpenCompare,
  onOpenLogoSettings,
  customLogoUrl,
}) => {
  return (
    <footer className="bg-[#143326] text-white pt-14 relative overflow-hidden">
      {/* Decorative Hill Silhouette */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none opacity-15">
        <RollingHillsFooter />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 pb-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand & Purpose */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <AppLogo size="md" customLogoUrl={customLogoUrl} />
              <div>
                <span className="font-display font-extrabold text-2xl text-white tracking-tight">
                  EquiRisk
                </span>
                <p className="text-xs text-[#DCE7DF] font-medium">
                  Tamil Nadu Climate Equity Decision Support System
                </p>
              </div>
            </div>

            <p className="text-sm text-[#DCE7DF] leading-relaxed max-w-md">
              A public-interest decision-support prototype built to balance physical climate hazard intensity with socio-economic vulnerability. Designed for district disaster authorities, humanitarian NGOs, and climate resilience planners.
            </p>

            <div className="flex items-center gap-4 text-xs text-[#DCE7DF]">
              <span className="font-mono font-semibold text-white">
                Tamil Nadu Pilot Operational
              </span>
              <span>·</span>
              <button
                onClick={onOpenLogoSettings}
                className="hover:text-white underline cursor-pointer text-xs"
              >
                App Logo
              </button>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-white/90 block">
              Quick Navigation
            </span>
            <ul className="space-y-2.5 text-sm text-[#DCE7DF]">
              <li>
                <button
                  onClick={() => onScrollTo('home')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Home Hero
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('about')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  About EquiRisk
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('tools')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Climate Tools
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('priority-districts')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Priority Districts
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('equity-comparison')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Equity Comparison
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('action-brief')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Action Brief
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Platform Features */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-white/90 block">
              Platform Features
            </span>
            <ul className="space-y-2.5 text-sm text-[#DCE7DF]">
              <li>
                <button
                  onClick={() => onScrollTo('risk-map')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Interactive GIS Map
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCompare}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Comparison Matrix
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenWeatherSettings}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Weather Telemetry API
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('methodology')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Full Methodology
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('learning')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Climate Primers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Transparency Notice */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-white/90 block">
              Transparency & Limitations
            </span>
            <div className="p-4 rounded-xl bg-white/10 border border-white/20 text-xs text-[#DCE7DF] leading-relaxed space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-white">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Demo Model Notice</span>
              </div>
              <p>
                Risk scores and rankings are estimates for exploration and planning, not official forecasts or emergency warnings. Data coverage and accuracy may vary.
              </p>
              <p className="text-[11px] text-white/80">
                Ground telemetry powered by Open-Meteo & WeatherAPI. Base map courtesy of Google Maps.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCE7DF]">
          <p>
            EquiRisk · Tamil Nadu Climate Equity Decision Support System · Public-Interest Tech Prototype
          </p>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span>Formula: (H × 0.5) + (E × 0.2) + (V × 0.3)</span>
            <span>·</span>
            <span className="text-white font-bold">Hackathon 2026/27</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
