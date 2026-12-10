import React, { useState, useEffect, useRef } from 'react';
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';
import { CalculatedDistrictScore, RankingMode } from '../types/risk';
import { DistrictWeatherLive } from '../services/weatherService';
import { getRiskColorClass } from '../utils/calculator';
import { Layers, ZoomIn, ZoomOut, Maximize2, Info, AlertTriangle } from './Icons';

interface DistrictMapProps {
  districtScores: CalculatedDistrictScore[];
  selectedDistrictId: string;
  onSelectDistrict: (id: string) => void;
  rankingMode: RankingMode;
  onToggleRankingMode: (mode: RankingMode) => void;
  weatherData?: Record<string, DistrictWeatherLive> | null;
}

const TAMIL_NADU_CENTER = { lat: 10.8282, lng: 78.6932 };
const DEFAULT_ZOOM = 7;

export const DistrictMap: React.FC<DistrictMapProps> = ({
  districtScores,
  selectedDistrictId,
  onSelectDistrict,
  rankingMode,
  onToggleRankingMode,
  weatherData,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const polygonsRef = useRef<{ id: string; polygon: google.maps.Polygon }[]>([]);
  const markersRef = useRef<{ id: string; marker: google.maps.Marker }[]>([]);
  const [mapType, setMapType] = useState<'hybrid' | 'satellite' | 'terrain' | 'roadmap'>('hybrid');
  const [mapLoaded, setMapLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [hoveredDistrict, setHoveredDistrict] = useState<CalculatedDistrictScore | null>(null);

  const apiKey =
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyCFsBHPABt5MBAp4tec5zvjL3wqO5Hkmn0';

  const getScoreColor = (item: CalculatedDistrictScore) => {
    const score = rankingMode === 'equity' ? item.equityRiskScore : item.hazardOnlyScore;
    if (score >= 80) return '#E53E3E'; // Red (Severe)
    if (score >= 60) return '#B7791F'; // Amber (High)
    if (score >= 40) return '#D69E2E'; // Yellow (Moderate)
    return '#2D6A4F'; // Forest Green (Low)
  };

  // 1. Initialize Google Maps Satellite Map
  useEffect(() => {
    let isMounted = true;
    if (!mapContainerRef.current) return;

    try {
      setOptions({
        key: apiKey,
        v: 'weekly',
      });

      importLibrary('maps')
        .then((mapsLib) => {
          if (!isMounted || !mapContainerRef.current) return;
          try {
            const { Map } = mapsLib;
            const map = new Map(mapContainerRef.current, {
              center: TAMIL_NADU_CENTER,
              zoom: DEFAULT_ZOOM,
              mapTypeId: mapType,
              mapTypeControl: false,
              streetViewControl: false,
              fullscreenControl: false,
              zoomControl: false,
              internalUsageAttributionIds: ['gmp_git_agentskills_v1'],
            } as google.maps.MapOptions);

            mapInstanceRef.current = map;
            setMapLoaded(true);
          } catch (err: unknown) {
            console.error('Failed to initialize Google Maps:', err);
            if (isMounted) setLoadError('Unable to load Google Maps instance.');
          }
        })
        .catch((err: unknown) => {
          console.error('Error loading Google Maps JavaScript API:', err);
          if (isMounted) {
            setLoadError('Failed to load Google Maps JavaScript API.');
          }
        });
    } catch (err: unknown) {
      console.error('Failed to set options for Google Maps:', err);
    }

    return () => {
      isMounted = false;
    };
  }, [apiKey]);

  // 2. Change map type
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setMapTypeId(mapType);
    }
  }, [mapType]);

  // 3. Render polygons & markers
  useEffect(() => {
    if (!mapLoaded || !mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    // Clear old polygons
    polygonsRef.current.forEach(({ polygon }) => polygon.setMap(null));
    polygonsRef.current = [];

    // Clear old markers
    markersRef.current.forEach(({ marker }) => marker.setMap(null));
    markersRef.current = [];

    districtScores.forEach((item) => {
      const isSelected = item.district.id === selectedDistrictId;
      const color = getScoreColor(item);
      const coords = item.district.polygonGeoCoords;
      if (!coords || coords.length === 0) return;

      const polygon = new google.maps.Polygon({
        paths: coords,
        strokeColor: isSelected ? '#1B4332' : color,
        strokeOpacity: 1.0,
        strokeWeight: isSelected ? 4.0 : 2.0,
        fillColor: color,
        fillOpacity: isSelected ? 0.65 : 0.45,
        map,
        zIndex: isSelected ? 10 : 2,
      });

      polygon.addListener('click', () => {
        onSelectDistrict(item.district.id);
        map.panTo({ lat: item.district.coordinates.lat, lng: item.district.coordinates.lng });
      });

      polygon.addListener('mouseover', () => {
        polygon.setOptions({
          fillOpacity: 0.75,
          strokeWeight: 3.5,
          strokeColor: '#FFFFFF',
        });
        setHoveredDistrict(item);
      });

      polygon.addListener('mouseout', () => {
        polygon.setOptions({
          fillOpacity: isSelected ? 0.65 : 0.45,
          strokeWeight: isSelected ? 4.0 : 2.0,
          strokeColor: isSelected ? '#1B4332' : color,
        });
        setHoveredDistrict(null);
      });

      polygonsRef.current.push({ id: item.district.id, polygon });

      const w = weatherData ? weatherData[item.district.id] : null;
      const tempLabel = w ? ` · ${w.temperature.toFixed(0)}°C` : '';
      const score = rankingMode === 'equity' ? item.equityRiskScore : item.hazardOnlyScore;

      const marker = new google.maps.Marker({
        position: { lat: item.district.coordinates.lat, lng: item.district.coordinates.lng },
        map,
        title: `${item.district.name}: Score ${score}${w ? `, ${w.temperature.toFixed(1)}°C ${w.weatherCondition}` : ''}`,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: isSelected ? 12 : 9,
          fillColor: color,
          fillOpacity: 1,
          strokeColor: '#FFFFFF',
          strokeWeight: 2.5,
        },
        label: {
          text: `${item.district.name}${tempLabel} (${score})`,
          color: '#FFFFFF',
          fontSize: '11px',
          fontWeight: '700',
        },
        zIndex: isSelected ? 25 : 10,
      });

      marker.addListener('click', () => {
        onSelectDistrict(item.district.id);
        map.panTo({ lat: item.district.coordinates.lat, lng: item.district.coordinates.lng });
      });

      markersRef.current.push({ id: item.district.id, marker });
    });
  }, [mapLoaded, districtScores, selectedDistrictId, rankingMode]);

  // Pan to selected district
  useEffect(() => {
    if (!mapLoaded || !mapInstanceRef.current) return;
    const selected = districtScores.find((d) => d.district.id === selectedDistrictId);
    if (selected) {
      mapInstanceRef.current.panTo({
        lat: selected.district.coordinates.lat,
        lng: selected.district.coordinates.lng,
      });
    }
  }, [selectedDistrictId, mapLoaded, districtScores]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      const currentZoom = mapInstanceRef.current.getZoom() || DEFAULT_ZOOM;
      mapInstanceRef.current.setZoom(currentZoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      const currentZoom = mapInstanceRef.current.getZoom() || DEFAULT_ZOOM;
      mapInstanceRef.current.setZoom(Math.max(5, currentZoom - 1));
    }
  };

  const handleResetCenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.panTo(TAMIL_NADU_CENTER);
      mapInstanceRef.current.setZoom(DEFAULT_ZOOM);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden shadow-xs">
      {/* Top Map Action Bar */}
      <div className="p-4 bg-[#F4F7F5] border-b border-[#DCE5DF] flex flex-wrap items-center justify-between gap-3 z-10">
        {/* Toggle Mode */}
        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-white border border-[#DCE5DF]">
            <button
              onClick={() => onToggleRankingMode('equity')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer min-h-[36px] flex items-center gap-1.5 ${
                rankingMode === 'equity'
                  ? 'bg-[#143326] text-white font-bold'
                  : 'text-[#475569] hover:text-[#143326]'
              }`}
            >
              <span>Equity-Adjusted Risk</span>
            </button>
            <button
              onClick={() => onToggleRankingMode('hazard_only')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer min-h-[36px] flex items-center gap-1.5 ${
                rankingMode === 'hazard_only'
                  ? 'bg-[#B7791F] text-white font-bold'
                  : 'text-[#475569] hover:text-[#143326]'
              }`}
            >
              <span>Hazard-Only Lens</span>
            </button>
          </div>

          {/* Info tooltip */}
          <div className="relative group">
            <button
              aria-label="Ranking explanation"
              className="w-9 h-9 rounded-xl bg-white hover:bg-[#EDF3EF] text-[#143326] border border-[#DCE5DF] flex items-center justify-center cursor-help transition-colors"
            >
              <Info className="w-4 h-4" />
            </button>
            <div className="absolute left-0 top-full mt-2 w-72 p-3.5 bg-white border border-[#DCE5DF] text-[#334155] text-xs rounded-xl shadow-lg z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <strong className="block text-[#143326] font-bold mb-1">
                Equity vs Hazard Rationale:
              </strong>
              Equity-adjusted risk integrates physical hazard with socio-economic vulnerability (poverty, kutcha housing, hospital access), prioritizing places with limited recovery capacity.
            </div>
          </div>
        </div>

        {/* Layer Selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#475569] hidden sm:inline-flex items-center gap-1 font-medium">
            <Layers className="w-3.5 h-3.5 text-[#143326]" />
            <span>Map Layer:</span>
          </span>
          <div className="flex items-center bg-white border border-[#DCE5DF] p-1 rounded-xl">
            <button
              onClick={() => setMapType('hybrid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[34px] ${
                mapType === 'hybrid'
                  ? 'bg-[#143326] text-white font-bold'
                  : 'text-[#475569] hover:text-[#143326]'
              }`}
            >
              Satellite
            </button>
            <button
              onClick={() => setMapType('terrain')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[34px] ${
                mapType === 'terrain'
                  ? 'bg-[#143326] text-white font-bold'
                  : 'text-[#475569] hover:text-[#143326]'
              }`}
            >
              Terrain
            </button>
            <button
              onClick={() => setMapType('roadmap')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[34px] ${
                mapType === 'roadmap'
                  ? 'bg-[#143326] text-white font-bold'
                  : 'text-[#475569] hover:text-[#143326]'
              }`}
            >
              Roadmap
            </button>
          </div>
        </div>
      </div>

      {/* Main Map Container */}
      <div className="relative flex-1 w-full min-h-[460px] sm:min-h-[520px] bg-[#F4F7F5]">
        {!mapLoaded && !loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F4F7F5]/95 z-20 gap-3">
            <div className="w-10 h-10 border-3 border-[#DCE5DF] border-t-[#143326] rounded-full animate-spin"></div>
            <div className="text-center space-y-1">
              <span className="text-sm font-bold text-[#143326] block">
                Loading Tamil Nadu Satellite Map
              </span>
              <span className="text-xs text-[#475569]">
                Connecting to Google Maps Platform...
              </span>
            </div>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-20 p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-[#B7791F] mb-3">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-[#143326] mb-1">
              Google Maps Loading Notice
            </h4>
            <p className="text-xs text-[#475569] max-w-md">
              {loadError} Check that Google Maps API is active.
            </p>
          </div>
        )}

        <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '460px' }} />

        {/* Map Top Status Label */}
        <div className="absolute top-4 left-4 z-10 pointer-events-none flex flex-col gap-1.5 max-w-[90vw]">
          <div className="px-3.5 py-1.5 rounded-xl bg-white/95 border border-[#DCE5DF] shadow-xs text-xs font-mono text-[#143326] flex items-center gap-2">
            <span className="font-bold">TAMIL NADU GIS RADAR</span>
            <span className="text-[#94A3B8]">·</span>
            <span className="text-[#475569]">10.82°N, 78.69°E</span>
          </div>
        </div>

        {/* Map Control Utilities */}
        <div className="absolute right-4 bottom-16 z-10 flex flex-col gap-1 bg-white p-1 rounded-xl border border-[#DCE5DF] shadow-sm">
          <button
            onClick={handleZoomIn}
            className="w-8 h-8 rounded-lg hover:bg-[#F4F7F5] text-[#143326] flex items-center justify-center cursor-pointer min-h-[36px] min-w-[36px]"
            title="Zoom In"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="w-8 h-8 rounded-lg hover:bg-[#F4F7F5] text-[#143326] flex items-center justify-center cursor-pointer min-h-[36px] min-w-[36px]"
            title="Zoom Out"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetCenter}
            className="w-8 h-8 rounded-lg hover:bg-[#F4F7F5] text-[#1F513B] flex items-center justify-center cursor-pointer min-h-[36px] min-w-[36px]"
            title="Reset Map Center"
            aria-label="Reset map center"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Hover Tooltip Overlay */}
        {hoveredDistrict && (
          <div
            className="absolute z-30 pointer-events-none bg-white border border-[#DCE5DF] p-3.5 rounded-xl shadow-md text-xs w-64"
            style={{
              left: '16px',
              bottom: '56px',
            }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-display font-bold text-[#143326] text-sm">
                {hoveredDistrict.district.name}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-bold border ${
                  getRiskColorClass(hoveredDistrict.riskCategory).badgeBg
                }`}
              >
                {hoveredDistrict.riskCategory}
              </span>
            </div>
            <div className="text-xs text-[#475569] mb-2 font-medium">
              {hoveredDistrict.district.geographicType} · {hoveredDistrict.district.administrativeCenter}
            </div>
            <div className="space-y-1 text-xs pt-1.5 border-t border-[#DCE5DF]">
              <div className="flex justify-between">
                <span className="text-[#475569]">Equity Score:</span>
                <span className="font-mono font-bold text-[#143326] tabular-nums">
                  {hoveredDistrict.equityRiskScore}/100
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Raw Hazard:</span>
                <span className="font-mono text-[#B7791F] font-semibold tabular-nums">
                  {hoveredDistrict.hazardScore}/100
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Vulnerability:</span>
                <span className="font-mono text-rose-800 font-semibold tabular-nums">
                  {hoveredDistrict.vulnerabilityScore}/100
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Map Legend Footer */}
      <div className="p-3.5 bg-[#F4F7F5] border-t border-[#DCE5DF] flex flex-wrap items-center justify-between gap-3 text-xs z-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-semibold text-[#143326]">Risk Scale:</span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 text-[#475569]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F]"></span>
              Low (&lt;40)
            </span>
            <span className="flex items-center gap-1.5 text-[#475569]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D69E2E]"></span>
              Moderate (40-59)
            </span>
            <span className="flex items-center gap-1.5 text-[#475569]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B7791F]"></span>
              High (60-79)
            </span>
            <span className="flex items-center gap-1.5 text-[#475569]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E53E3E]"></span>
              Severe (80-100)
            </span>
          </div>
        </div>

        <div className="text-xs text-[#475569]">
          Satellite Imagery · <span className="text-[#143326] font-semibold">Google Maps</span>
        </div>
      </div>
    </div>
  );
};
