import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_DISTRICTS, REGIONS_LIST } from './data/mockDistricts';
import { calculateDistrictScores } from './utils/calculator';
import { ElNinoScenario, RankingMode } from './types/risk';
import { fetchLiveDistrictWeather, DistrictWeatherLive, CustomWeatherApiConfig } from './services/weatherService';

import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ClimateToolsSection } from './components/ClimateToolsSection';
import { StatisticsSection } from './components/StatisticsSection';
import { PriorityDistrictsSection } from './components/PriorityDistrictsSection';
import { EquityComparisonSection } from './components/EquityComparisonSection';
import { ActionBriefSection } from './components/ActionBriefSection';
import { ClimateLearningSection } from './components/ClimateLearningSection';
import { FooterSection } from './components/FooterSection';

import { ScenarioControlBar } from './components/ScenarioControlBar';
import { DistrictListSidebar } from './components/DistrictListSidebar';
import { DistrictMap } from './components/DistrictMap';
import { DistrictDetailPanel } from './components/DistrictDetailPanel';
import { CompareDistrictsModal } from './components/CompareDistrictsModal';
import { MethodologyView } from './components/MethodologyView';
import { ActionBriefModal } from './components/ActionBriefModal';
import { WeatherApiSettingsModal } from './components/WeatherApiSettingsModal';
import { LaunchLoadingScreen } from './components/LaunchLoadingScreen';
import { AppLogoModal } from './components/AppLogoModal';

import { Scale, Layers, FileText, AlertTriangle } from './components/Icons';

const USER_WEATHERAPI_KEY = '15646eadad4f47d69de95419260810';
const DEFAULT_WEATHER_CONFIG: CustomWeatherApiConfig = {
  provider: 'weatherapi',
  apiKey: USER_WEATHERAPI_KEY,
  isKeyValid: true,
};

export default function App() {
  // 3-Second Launch Screen State
  const [showLaunchScreen, setShowLaunchScreen] = useState<boolean>(true);

  // App Logo Customization State
  const [isLogoModalOpen, setIsLogoModalOpen] = useState<boolean>(false);
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem('equirisk_custom_logo');
    } catch {
      return null;
    }
  });

  // State / Region Selection
  const [selectedRegionId, setSelectedRegionId] = useState<string>('tamil-nadu');

  // Platform Dashboard Tab State inside the interactive map workspace
  const [currentTab, setCurrentTab] = useState<'map' | 'compare' | 'methodology'>('map');

  // Grounding Telemetry Mode ('live_weather' = current observed weather; 'scenario_simulation' = El Niño stress-test)
  const [dataSourceMode, setDataSourceMode] = useState<'live_weather' | 'scenario_simulation'>('live_weather');

  // Custom Weather API Configuration with persistent storage
  const [customWeatherConfig, setCustomWeatherConfig] = useState<CustomWeatherApiConfig>(() => {
    try {
      const saved = localStorage.getItem('equirisk_weather_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.provider) {
          if (parsed.provider === 'weatherapi') {
            parsed.apiKey = USER_WEATHERAPI_KEY;
            parsed.isKeyValid = true;
          }
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read cached weather API config from localStorage:', e);
    }
    return DEFAULT_WEATHER_CONFIG;
  });

  // Decision Tool Operating State
  const [scenario, setScenario] = useState<ElNinoScenario>('moderate');
  const [rankingMode, setRankingMode] = useState<RankingMode>('equity');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('kanniyakumari');

  // Modals & Drawers
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(true);
  const [compareModalOpen, setCompareModalOpen] = useState<boolean>(false);
  const [weatherSettingsModalOpen, setWeatherSettingsModalOpen] = useState<boolean>(false);
  const [briefDistrictId, setBriefDistrictId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Live Meteorological API State (Open-Meteo & Custom Providers)
  const [weatherData, setWeatherData] = useState<Record<string, DistrictWeatherLive> | null>(null);
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(true);

  // Fetch live weather from active provider
  const loadLiveWeather = async (configOverride?: CustomWeatherApiConfig) => {
    setIsWeatherLoading(true);
    const activeConfig = configOverride || customWeatherConfig;
    try {
      const data = await fetchLiveDistrictWeather(activeConfig);
      setWeatherData(data);
    } catch (err) {
      console.warn('Live weather fetch issue, falling back to Open-Meteo:', err);
      try {
        const fallbackData = await fetchLiveDistrictWeather({ provider: 'open-meteo', apiKey: '', isKeyValid: true });
        setWeatherData(fallbackData);
      } catch (fallbackErr) {
        console.error('Open-Meteo fallback failed:', fallbackErr);
      }
    } finally {
      setIsWeatherLoading(false);
    }
  };

  useEffect(() => {
    loadLiveWeather();
  }, [customWeatherConfig.provider, customWeatherConfig.apiKey]);

  // Compute realistic scores for all districts under current mode
  const districtScores = useMemo(() => {
    return calculateDistrictScores(MOCK_DISTRICTS, scenario, weatherData, dataSourceMode);
  }, [scenario, weatherData, dataSourceMode]);

  // Selected district score data
  const selectedDistrictScore = useMemo(() => {
    return districtScores.find((d) => d.district.id === selectedDistrictId) || districtScores[0];
  }, [districtScores, selectedDistrictId]);

  // Telemetry data refresh with live weather API sync
  const handleRefreshData = () => {
    setIsRefreshing(true);
    loadLiveWeather().finally(() => {
      setTimeout(() => setIsRefreshing(false), 500);
    });
  };

  // Save custom weather API configuration
  const handleSaveCustomConfig = (newConfig: CustomWeatherApiConfig) => {
    setCustomWeatherConfig(newConfig);
    try {
      localStorage.setItem('equirisk_weather_config', JSON.stringify(newConfig));
    } catch (e) {
      console.warn('Could not save weather config to localStorage:', e);
    }
    loadLiveWeather(newConfig);
  };

  // Cycle scenarios (weak -> moderate -> strong -> weak)
  const handleCycleScenario = () => {
    setScenario((prev) => (prev === 'weak' ? 'moderate' : prev === 'moderate' ? 'strong' : 'weak'));
    if (dataSourceMode !== 'scenario_simulation') {
      setDataSourceMode('scenario_simulation');
    }
  };

  // Toggle ranking mode
  const handleToggleRankingMode = () => {
    setRankingMode((prev) => (prev === 'equity' ? 'hazard_only' : 'equity'));
  };

  const scrollToElement = (id: string) => {
    if (id === 'methodology') {
      setCurrentTab('methodology');
      const mapSection = document.getElementById('risk-map');
      if (mapSection) {
        mapSection.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 3-Second Initial Launch Loading Screen
  if (showLaunchScreen) {
    return (
      <LaunchLoadingScreen
        onComplete={() => setShowLaunchScreen(false)}
        customLogoUrl={customLogoUrl}
      />
    );
  }

  const currentRegionMeta = REGIONS_LIST.find((r) => r.id === selectedRegionId) || REGIONS_LIST[0];

  return (
    <div className="min-h-screen text-[#1E293B] flex flex-col font-sans relative selection:bg-emerald-100 selection:text-[#1B4332]">
      {/* LAYER 0: Full-Page Atmospheric Landscape Background */}
      <div
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-[#EDF3EF]"
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/kind_of_art_6170c76f.jpeg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[68%_bottom] md:object-[60%_bottom] lg:object-bottom opacity-80 hue-rotate-[68deg] saturate-[0.70] contrast-[1.04] brightness-[1.06]"
        />
        <div className="absolute inset-0 bg-[#143326]/8 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F7F5]/60 via-[#F4F7F5]/45 to-[#F4F7F5]/75" />
      </div>

      {/* LAYER 1: Foreground Application Content */}
      <div className="relative z-10 flex flex-col flex-1">
      {/* 1. Government Digital Service Sticky Navigation */}
      <Navigation
        selectedRegionId={selectedRegionId}
        onSelectRegion={setSelectedRegionId}
        onOpenWeatherSettings={() => setWeatherSettingsModalOpen(true)}
        onOpenCompare={() => setCompareModalOpen(true)}
        onOpenLogoModal={() => setIsLogoModalOpen(true)}
        onOpenMethodology={() => scrollToElement('methodology')}
        customLogoUrl={customLogoUrl}
        onRefreshData={handleRefreshData}
        isRefreshing={isRefreshing}
        dataSourceMode={dataSourceMode}
      />

      {/* Region Status Banner if not Tamil Nadu */}
      {selectedRegionId !== 'tamil-nadu' && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-900 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2 max-w-4xl mx-auto w-full">
            <AlertTriangle className="w-4 h-4 text-[#B7791F] shrink-0" />
            <span>
              <strong>{currentRegionMeta.name}</strong> is scheduled for Phase II data ingestion. The active screen displays the operational <strong>Tamil Nadu Pilot Model</strong> (Kanniyakumari, Chennai, Madurai, Coimbatore).
            </span>
          </div>
          <button
            onClick={() => setSelectedRegionId('tamil-nadu')}
            className="text-xs font-bold text-[#1B4332] hover:text-[#2D6A4F] underline shrink-0 ml-4 cursor-pointer"
          >
            Switch to Tamil Nadu
          </button>
        </div>
      )}

      {/* 2. Large Visual Hero with Centered 3D Globe Background */}
      <HeroSection
        districtScores={districtScores}
        selectedDistrictId={selectedDistrictId}
        onSelectDistrict={(id) => {
          setSelectedDistrictId(id);
          setIsDetailOpen(true);
        }}
        onExploreMap={() => scrollToElement('risk-map')}
        onLearnMore={() => scrollToElement('about')}
        onViewEquityComparison={() => scrollToElement('equity-comparison')}
      />

      {/* 3. About EquiRisk Section (Two-Column Storytelling) */}
      <AboutSection
        onExploreTools={() => scrollToElement('tools')}
        onViewMethodology={() => {
          setCurrentTab('methodology');
          scrollToElement('risk-map');
        }}
      />

      {/* 4. Climate Tools Section (Public Service Feature Cards) */}
      <ClimateToolsSection
        onExploreMap={() => {
          setCurrentTab('map');
          scrollToElement('risk-map');
        }}
        onOpenCompare={() => setCompareModalOpen(true)}
        rankingMode={rankingMode}
        onToggleRankingMode={handleToggleRankingMode}
        scenario={scenario}
        onCycleScenario={handleCycleScenario}
        onOpenWeatherSettings={() => setWeatherSettingsModalOpen(true)}
        onViewMethodology={() => {
          setCurrentTab('methodology');
          scrollToElement('risk-map');
        }}
      />

      {/* 5. Risk Insights and Statistics Section */}
      <StatisticsSection
        selectedDistrictScore={selectedDistrictScore}
        rankingMode={rankingMode}
        dataSourceMode={dataSourceMode}
        scenario={scenario}
        onExploreDistrict={(id) => {
          setSelectedDistrictId(id);
          setCurrentTab('map');
          setIsDetailOpen(true);
          scrollToElement('risk-map');
        }}
      />

      {/* 6. Priority Districts Section (Public Information Cards) */}
      <PriorityDistrictsSection
        districtScores={districtScores}
        selectedDistrictId={selectedDistrictId}
        onSelectDistrict={(id) => {
          setSelectedDistrictId(id);
          setCurrentTab('map');
          setIsDetailOpen(true);
        }}
        onGenerateBrief={(id) => setBriefDistrictId(id)}
        onOpenMap={() => scrollToElement('risk-map')}
        rankingMode={rankingMode}
      />

      {/* 7. Dedicated Equity Comparison Section (Hazard vs. Equity Contrast) */}
      <EquityComparisonSection
        districtScores={districtScores}
        rankingMode={rankingMode}
        onToggleRankingMode={handleToggleRankingMode}
        onSelectDistrict={(id) => {
          setSelectedDistrictId(id);
          setIsDetailOpen(true);
        }}
        onExploreMap={() => scrollToElement('risk-map')}
        onOpenCompareModal={() => setCompareModalOpen(true)}
      />

      {/* 8. Climate Action Brief Section (Turn Risk Insights into Action) */}
      <ActionBriefSection
        districtScores={districtScores}
        selectedDistrictId={selectedDistrictId}
        onSelectDistrict={(id) => setSelectedDistrictId(id)}
        onOpenBriefModal={(id) => setBriefDistrictId(id)}
        scenario={scenario}
        rankingMode={rankingMode}
        weatherData={weatherData}
        weatherProvider={customWeatherConfig.provider === 'weatherapi' ? 'WeatherAPI.com' : customWeatherConfig.provider}
      />

      {/* 9. Interactive Decision Platform Section (Embedded Working Risk Engine) */}
      <section id="risk-map" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7F5]/85 border-y border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Section Header with Tab Navigation */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div className="text-left max-w-3xl space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
                Operational Decision Platform
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
                Tamil Nadu Interactive Decision Workspace
              </h2>
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                Explore GIS satellite radars, test climate scenarios, compare districts, or audit the underlying methodology.
              </p>
            </div>

            {/* Platform Segmented Tabs */}
            <div className="inline-flex p-1 rounded-xl bg-white border border-[#DCE5DF] shrink-0">
              <button
                onClick={() => setCurrentTab('map')}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 min-h-[40px] ${
                  currentTab === 'map'
                    ? 'bg-[#143326] text-white font-bold'
                    : 'text-[#475569] hover:text-[#143326]'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>Risk Map & Radar</span>
              </button>
              <button
                onClick={() => setCurrentTab('compare')}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 min-h-[40px] ${
                  currentTab === 'compare'
                    ? 'bg-[#143326] text-white font-bold'
                    : 'text-[#475569] hover:text-[#143326]'
                }`}
              >
                <Scale className="w-4 h-4 shrink-0" />
                <span>Compare Matrix</span>
              </button>
              <button
                onClick={() => setCurrentTab('methodology')}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 min-h-[40px] ${
                  currentTab === 'methodology'
                    ? 'bg-[#143326] text-white font-bold'
                    : 'text-[#475569] hover:text-[#143326]'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Methodology</span>
              </button>
            </div>
          </div>

          {/* TAB 1: RISK MAP & ASSESSMENTS */}
          {currentTab === 'map' && (
            <div className="flex flex-col gap-5">
              {/* Scenario Control Bar */}
              <ScenarioControlBar
                scenario={scenario}
                onScenarioChange={setScenario}
                dataSourceMode={dataSourceMode}
                onToggleDataSourceMode={setDataSourceMode}
                onOpenWeatherSettings={() => setWeatherSettingsModalOpen(true)}
                onOpenCompare={() => setCompareModalOpen(true)}
              />

              {/* 3-Column Responsive Dashboard */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch min-h-[700px]">
                {/* Left Sidebar: Ranked Districts List (3 cols) */}
                <div className="lg:col-span-3 h-full min-h-[420px]">
                  <DistrictListSidebar
                    districtScores={districtScores}
                    selectedDistrictId={selectedDistrictId}
                    onSelectDistrict={(id) => {
                      setSelectedDistrictId(id);
                      setIsDetailOpen(true);
                    }}
                    rankingMode={rankingMode}
                  />
                </div>

                {/* Center Map: Tamil Nadu Satellite Image (5 or 9 cols) */}
                <div className={`${isDetailOpen ? 'lg:col-span-5' : 'lg:col-span-9'} h-full min-h-[500px]`}>
                  <DistrictMap
                    districtScores={districtScores}
                    selectedDistrictId={selectedDistrictId}
                    onSelectDistrict={(id) => {
                      setSelectedDistrictId(id);
                      setIsDetailOpen(true);
                    }}
                    rankingMode={rankingMode}
                    onToggleRankingMode={setRankingMode}
                    weatherData={weatherData}
                  />
                </div>

                {/* Right Detail Panel: Selected District Breakdown (4 cols) */}
                {isDetailOpen ? (
                  <div className="lg:col-span-4 h-full min-h-[550px]">
                    <DistrictDetailPanel
                      scoreData={selectedDistrictScore}
                      scenario={scenario}
                      rankingMode={rankingMode}
                      onOpenCompare={(id) => {
                        setSelectedDistrictId(id);
                        setCompareModalOpen(true);
                      }}
                      onClose={() => setIsDetailOpen(false)}
                      onGenerateBrief={(id) => setBriefDistrictId(id)}
                      liveWeather={weatherData ? weatherData[selectedDistrictId] : null}
                      isWeatherLoading={isWeatherLoading}
                      onRefreshWeather={loadLiveWeather}
                      dataSourceMode={dataSourceMode}
                      onOpenWeatherSettings={() => setWeatherSettingsModalOpen(true)}
                      providerName={customWeatherConfig.provider}
                    />
                  </div>
                ) : (
                  <div className="hidden lg:flex flex-col justify-center items-center p-6 border-2 border-dashed border-[#DCE5DF] rounded-2xl bg-white text-center">
                    <button
                      onClick={() => setIsDetailOpen(true)}
                      className="px-5 py-3 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white text-xs font-bold cursor-pointer transition-colors min-h-[44px]"
                    >
                      Open District Detail Panel
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: DISTRICT COMPARISON */}
          {currentTab === 'compare' && (
            <div className="flex flex-col gap-5">
              <ScenarioControlBar
                scenario={scenario}
                onScenarioChange={setScenario}
                dataSourceMode={dataSourceMode}
                onToggleDataSourceMode={setDataSourceMode}
                onOpenWeatherSettings={() => setWeatherSettingsModalOpen(true)}
                onOpenCompare={() => setCompareModalOpen(true)}
              />

              <div className="bg-white border border-[#DCE5DF] rounded-2xl p-6 sm:p-8 space-y-7 shadow-xs">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#DCE5DF] pb-5">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#143326] flex items-center gap-2">
                      <Scale className="w-5 h-5 text-[#143326]" />
                      <span>Multi-District Comparative Matrix</span>
                    </h3>
                    <p className="text-sm text-[#475569] mt-1">
                      Side-by-side analysis under{' '}
                      {dataSourceMode === 'live_weather'
                        ? 'Live Telemetry Grounding'
                        : `${scenario.toUpperCase()} Simulation`}
                    </p>
                  </div>
                  <button
                    onClick={handleToggleRankingMode}
                    className="px-4 py-2.5 rounded-xl bg-[#F4F7F5] hover:bg-[#143326] text-[#143326] hover:text-white border border-[#DCE5DF] text-xs font-bold cursor-pointer min-h-[42px] transition-colors"
                  >
                    Active Lens: {rankingMode === 'equity' ? 'Equity-Adjusted' : 'Hazard-Only'}
                  </button>
                </div>

                {/* 4 Equal-Height Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {districtScores.map((item) => (
                    <div
                      key={`comp-card-${item.district.id}`}
                      className="h-full p-5 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <h4 className="font-display font-extrabold text-[#143326] text-base">
                              {item.district.name}
                            </h4>
                            <span className="text-xs text-[#475569] font-medium">
                              {item.district.geographicType}
                            </span>
                          </div>
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-white border border-[#DCE5DF] text-[#143326] tabular-nums">
                            #{item.equityRank}
                          </span>
                        </div>

                        <div className="space-y-2 text-xs font-mono tabular-nums pt-3 border-t border-[#DCE5DF]">
                          <div className="flex justify-between text-amber-800 font-semibold">
                            <span>Hazard (50%)</span>
                            <span>{item.hazardScore}</span>
                          </div>
                          <div className="flex justify-between text-sky-800 font-semibold">
                            <span>Exposure (20%)</span>
                            <span>{item.exposureScore}</span>
                          </div>
                          <div className="flex justify-between text-rose-800 font-semibold">
                            <span>Vulnerability (30%)</span>
                            <span>{item.vulnerabilityScore}</span>
                          </div>
                          <div className="flex justify-between text-[#143326] font-extrabold pt-2 border-t border-[#DCE5DF] text-sm">
                            <span>Equity Score</span>
                            <span>{item.equityRiskScore}/100</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedDistrictId(item.district.id);
                          setCurrentTab('map');
                          setIsDetailOpen(true);
                        }}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white text-xs font-bold transition-colors cursor-pointer min-h-[40px]"
                      >
                        Inspect on Radar
                      </button>
                    </div>
                  ))}
                </div>

                {/* Detailed Indicators Matrix */}
                <div className="overflow-x-auto rounded-xl border border-[#DCE5DF] bg-white">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#F4F7F5] text-[#143326] border-b border-[#DCE5DF]">
                        <th className="p-3.5 font-bold">Indicator</th>
                        {districtScores.map((d) => (
                          <th key={d.district.id} className="p-3.5 font-bold text-center">
                            {d.district.name} ({d.district.tamilName})
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE5DF] text-[#1E293B] font-mono tabular-nums">
                      <tr>
                        <td className="p-3.5 font-sans font-semibold">Equity-Adjusted Priority Score</td>
                        {districtScores.map((d) => (
                          <td key={d.district.id} className="p-3.5 text-center font-extrabold text-[#143326]">
                            {d.equityRiskScore}/100 ({d.riskCategory})
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-sans font-medium">Observed Temperature</td>
                        {districtScores.map((d) => (
                          <td key={d.district.id} className="p-3.5 text-center text-[#B7791F] font-bold">
                            {weatherData && weatherData[d.district.id]
                              ? `${weatherData[d.district.id].temperature.toFixed(1)}°C`
                              : '30.0°C'}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-sans font-medium">Poverty Rate (% BPL)</td>
                        {districtScores.map((d) => (
                          <td key={d.district.id} className="p-3.5 text-center">
                            {d.district.indicators.povertyRatePercent}%
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-sans font-medium">Healthcare Density Score (0-100)</td>
                        {districtScores.map((d) => (
                          <td key={d.district.id} className="p-3.5 text-center">
                            {d.district.indicators.healthcareAccessScore}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3.5 font-sans font-medium">Water Table Depth (ft)</td>
                        {districtScores.map((d) => (
                          <td key={d.district.id} className="p-3.5 text-center text-[#B7791F] font-bold">
                            {d.district.groundwaterDepthFeet} ft
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: METHODOLOGY */}
          {currentTab === 'methodology' && (
            <MethodologyView onBackToMap={() => setCurrentTab('map')} />
          )}
        </div>
      </section>

      {/* 10. Climate Learning & Educational Resources Section */}
      <ClimateLearningSection
        onViewMethodology={() => {
          setCurrentTab('methodology');
          scrollToElement('risk-map');
        }}
      />

      {/* 11. Government Digital Service Footer */}
      <FooterSection
        onScrollTo={scrollToElement}
        onOpenWeatherSettings={() => setWeatherSettingsModalOpen(true)}
        onOpenCompare={() => setCompareModalOpen(true)}
        onOpenLogoSettings={() => setIsLogoModalOpen(true)}
        customLogoUrl={customLogoUrl}
      />

      {/* MODALS */}
      {compareModalOpen && (
        <CompareDistrictsModal
          districtScores={districtScores}
          initialSelectedIds={['kanniyakumari', 'chennai', 'madurai']}
          onClose={() => setCompareModalOpen(false)}
          scenario={scenario}
          rankingMode={rankingMode}
        />
      )}

      {briefDistrictId && (
        <ActionBriefModal
          scoreData={districtScores.find((d) => d.district.id === briefDistrictId) || districtScores[0]}
          scenario={scenario}
          rankingMode={rankingMode}
          onClose={() => setBriefDistrictId(null)}
          liveWeather={weatherData && briefDistrictId ? weatherData[briefDistrictId] : null}
          weatherProvider={customWeatherConfig.provider === 'weatherapi' ? 'WeatherAPI.com' : customWeatherConfig.provider}
        />
      )}

      {weatherSettingsModalOpen && (
        <WeatherApiSettingsModal
          onClose={() => setWeatherSettingsModalOpen(false)}
          dataSourceMode={dataSourceMode}
          onToggleDataSourceMode={setDataSourceMode}
          customConfig={customWeatherConfig}
          onSaveCustomConfig={handleSaveCustomConfig}
          onRefreshTelemetry={handleRefreshData}
          isRefreshing={isRefreshing}
        />
      )}

      <AppLogoModal
        isOpen={isLogoModalOpen}
        onClose={() => setIsLogoModalOpen(false)}
        currentLogoUrl={customLogoUrl}
        onSaveLogo={(newUrl) => setCustomLogoUrl(newUrl)}
        onTriggerLaunchScreen={() => setShowLaunchScreen(true)}
      />
      </div>
    </div>
  );
}
