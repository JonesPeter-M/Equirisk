import React, { useState } from 'react';
import { AppLogo } from './AppLogo';
import { Menu, X, ArrowRight, Sliders, Scale } from './Icons';

interface NavigationProps {
  selectedRegionId: string;
  onSelectRegion: (id: string) => void;
  onOpenWeatherSettings: () => void;
  onOpenCompare: () => void;
  onOpenLogoModal: () => void;
  onOpenMethodology?: () => void;
  customLogoUrl: string | null;
  onRefreshData?: () => void;
  isRefreshing?: boolean;
  dataSourceMode: 'live_weather' | 'scenario_simulation';
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenWeatherSettings,
  onOpenCompare,
  onOpenMethodology,
  customLogoUrl,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMethodologyClick = () => {
    setMobileMenuOpen(false);
    if (onOpenMethodology) {
      onOpenMethodology();
    } else {
      scrollToSection('learning');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-[68px]">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 text-left cursor-pointer group shrink-0"
            aria-label="EquiRisk Home"
          >
            <AppLogo size="sm" customLogoUrl={customLogoUrl} />
            <div className="flex items-baseline gap-2.5">
              <span className="font-display font-extrabold text-xl text-[#143326] tracking-tight group-hover:text-[#1F513B] transition-colors whitespace-nowrap">
                EquiRisk
              </span>
              <span className="hidden xl:inline-block text-xs text-[#64748B] font-medium pl-2.5 border-l border-[#DCE5DF] whitespace-nowrap">
                Tamil Nadu Climate Equity DSS
              </span>
            </div>
          </button>

          {/* Zone 2: Single-Row Desktop Navigation (5 links, nowrap) */}
          <nav
            className="hidden lg:flex items-center gap-7 text-[15px] font-semibold text-[#334155]"
            aria-label="Main Navigation"
          >
            <button
              onClick={() => scrollToSection('home')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#143326] transition-colors cursor-pointer rounded-md"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#143326] transition-colors cursor-pointer rounded-md"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('tools')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#143326] transition-colors cursor-pointer rounded-md"
            >
              Tools
            </button>
            <button
              onClick={() => scrollToSection('priority-districts')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#143326] transition-colors cursor-pointer rounded-md"
            >
              Districts
            </button>
            <button
              onClick={handleMethodologyClick}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#143326] transition-colors cursor-pointer rounded-md"
            >
              Methodology
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              onClick={() => scrollToSection('risk-map')}
              className="whitespace-nowrap shrink-0 px-5 py-2.5 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer min-h-[42px]"
            >
              <span>Explore Risk Map</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <button
              onClick={() => scrollToSection('risk-map')}
              className="whitespace-nowrap px-3.5 py-2 rounded-xl bg-[#143326] text-white text-xs font-bold flex items-center gap-1 min-h-[40px]"
            >
              <span>Risk Map</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-xl text-[#143326] bg-[#F4F7F5] border border-[#DCE5DF] hover:bg-[#E8EFEA] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DCE5DF] bg-white px-5 py-5 space-y-4 shadow-lg">
          <nav className="flex flex-col space-y-1 text-[15px] font-semibold text-[#1E293B]" aria-label="Mobile Navigation">
            <button
              onClick={() => scrollToSection('home')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F4F7F5] hover:text-[#143326] transition-colors cursor-pointer min-h-[44px] flex items-center"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F4F7F5] hover:text-[#143326] transition-colors cursor-pointer min-h-[44px] flex items-center"
            >
              About EquiRisk
            </button>
            <button
              onClick={() => scrollToSection('tools')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F4F7F5] hover:text-[#143326] transition-colors cursor-pointer min-h-[44px] flex items-center"
            >
              Climate Tools
            </button>
            <button
              onClick={() => scrollToSection('priority-districts')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F4F7F5] hover:text-[#143326] transition-colors cursor-pointer min-h-[44px] flex items-center"
            >
              Priority Districts
            </button>
            <button
              onClick={handleMethodologyClick}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F4F7F5] hover:text-[#143326] transition-colors cursor-pointer min-h-[44px] flex items-center"
            >
              Methodology
            </button>
          </nav>

          <div className="pt-3 border-t border-[#DCE5DF] grid grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWeatherSettings();
              }}
              className="py-2.5 px-3 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] text-xs font-semibold text-[#1E293B] flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
            >
              <Sliders className="w-4 h-4 text-[#143326]" />
              <span>Weather Feeds</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCompare();
              }}
              className="py-2.5 px-3 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] text-xs font-semibold text-[#1E293B] flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
            >
              <Scale className="w-4 h-4 text-[#143326]" />
              <span>Compare Matrix</span>
            </button>
          </div>

          <button
            onClick={() => scrollToSection('risk-map')}
            className="w-full py-3 rounded-xl bg-[#143326] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
          >
            <span>Explore Interactive Risk Map</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
