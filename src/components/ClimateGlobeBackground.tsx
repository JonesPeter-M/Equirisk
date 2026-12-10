import React, { useEffect, useRef, useState } from 'react';
import Globe, { GlobeInstance } from 'globe.gl';
import { createProceduralEarthTexture } from '../utils/globeTexture';

interface GlobeLocation {
  id: string;
  name: string;
  tamilName?: string;
  lat: number;
  lng: number;
  type: 'pilot' | 'regional' | 'climate_node';
  districtId?: string;
  equityScore?: number;
  hazardType?: string;
}

// Real geographic coordinates for Tamil Nadu pilot locations & South Asian climate nodes
const GLOBE_LOCATIONS: GlobeLocation[] = [
  {
    id: 'kanniyakumari',
    name: 'Kanniyakumari',
    tamilName: 'கன்னியாகுமரி',
    lat: 8.0883,
    lng: 77.5385,
    type: 'pilot',
    districtId: 'kanniyakumari',
    equityScore: 64,
    hazardType: 'Groundwater Salinity',
  },
  {
    id: 'madurai',
    name: 'Madurai',
    tamilName: 'மதுரை',
    lat: 9.9252,
    lng: 78.1198,
    type: 'pilot',
    districtId: 'madurai',
    equityScore: 70,
    hazardType: 'Drought & Heat',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    tamilName: 'சென்னை',
    lat: 13.0827,
    lng: 80.2707,
    type: 'pilot',
    districtId: 'chennai',
    equityScore: 65,
    hazardType: 'Water Stress & Storm',
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    tamilName: 'கோயம்புத்தூர்',
    lat: 11.0168,
    lng: 76.9558,
    type: 'pilot',
    districtId: 'coimbatore',
    equityScore: 56,
    hazardType: 'Agro-Industrial Heat',
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    lat: 12.9716,
    lng: 77.5946,
    type: 'regional',
  },
  {
    id: 'kochi',
    name: 'Kochi',
    lat: 9.9312,
    lng: 76.2673,
    type: 'regional',
  },
  {
    id: 'colombo',
    name: 'Colombo',
    lat: 6.9271,
    lng: 79.8612,
    type: 'climate_node',
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    lat: 19.0760,
    lng: 72.8777,
    type: 'climate_node',
  },
];

// Radar rings pulsating on the 4 pilot districts
const RADAR_RINGS = [
  { lat: 8.0883, lng: 77.5385, maxR: 3.5, propagationSpeed: 1.2, repeatPeriod: 1800, color: '#1B4332' },
  { lat: 9.9252, lng: 78.1198, maxR: 4.0, propagationSpeed: 1.4, repeatPeriod: 2000, color: '#B7791F' },
  { lat: 13.0827, lng: 80.2707, maxR: 3.8, propagationSpeed: 1.3, repeatPeriod: 1900, color: '#2D6A4F' },
  { lat: 11.0168, lng: 76.9558, maxR: 3.4, propagationSpeed: 1.1, repeatPeriod: 2100, color: '#2D6A4F' },
];

interface ClimateGlobeBackgroundProps {
  onSelectDistrict?: (districtId: string) => void;
  selectedDistrictId?: string;
  className?: string;
}

export const ClimateGlobeBackground: React.FC<ClimateGlobeBackgroundProps> = ({
  onSelectDistrict,
  selectedDistrictId,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeInstanceRef = useRef<GlobeInstance | null>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. WebGL Support Detection
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    const container = containerRef.current;
    const initialWidth = container.clientWidth || 640;
    const initialHeight = container.clientHeight || 640;

    let globe: GlobeInstance;

    try {
      // 2. Generate Brand-Coordinated Offline Procedural Earth Texture
      const textureDataUrl = createProceduralEarthTexture();

      // 3. Instantiate Globe.gl
      // @ts-expect-error Globe export callable factory
      globe = Globe()(container)
        .width(initialWidth)
        .height(initialHeight)
        .backgroundColor('rgba(0, 0, 0, 0)') // Transparent background
        .globeImageUrl(textureDataUrl)
        .showAtmosphere(true)
        .atmosphereColor('#2D6A4F') // Muted primary green atmospheric glow
        .atmosphereAltitude(0.16)
        // Labels API
        .labelsData(GLOBE_LOCATIONS)
        .labelLat((d: any) => d.lat)
        .labelLng((d: any) => d.lng)
        .labelText((d: any) => {
          if (d.type === 'pilot') {
            return `${d.name} (${d.equityScore})`;
          }
          return d.name;
        })
        .labelColor((d: any) => {
          if (d.districtId === selectedDistrictId) return '#1B4332';
          if (d.type === 'pilot') return '#2D6A4F';
          return 'rgba(83, 99, 90, 0.75)';
        })
        .labelSize((d: any) => (d.type === 'pilot' ? 1.5 : 0.9))
        .labelDotRadius((d: any) => (d.type === 'pilot' ? 0.65 : 0.35))
        .labelAltitude(0.012)
        .labelIncludeDot(true)
        .onLabelClick((label: any) => {
          if (label.districtId && onSelectDistrict) {
            onSelectDistrict(label.districtId);
          }
        })
        // Pulse Radar Rings
        .ringsData(RADAR_RINGS)
        .ringLat((d: any) => d.lat)
        .ringLng((d: any) => d.lng)
        .ringMaxRadius((d: any) => d.maxR)
        .ringPropagationSpeed((d: any) => d.propagationSpeed)
        .ringRepeatPeriod((d: any) => d.repeatPeriod)
        .ringColor((d: any) => (t: number) => `rgba(45, 106, 79, ${Math.max(0, (1 - t) * 0.7)})`);

      // 4. Configure Orbit Controls & Slow Rotation
      const controls = globe.controls();
      if (controls) {
        controls.enableZoom = false; // Never hijack page scroll
        controls.enablePan = false;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.45; // Serene, dignified rotation speed

        // Respect prefers-reduced-motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          controls.autoRotate = false;
        }
      }

      // Initial point of view centered on Tamil Nadu / South India
      globe.pointOfView({ lat: 11.5, lng: 78.8, altitude: 2.1 }, 0);

      globeInstanceRef.current = globe;
      setIsLoaded(true);
    } catch (err) {
      console.warn('Globe.gl initialization encountered an issue:', err);
      setHasWebGL(false);
      return;
    }

    // 5. Responsive ResizeObserver for precise centering across viewports
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0 && globeInstanceRef.current) {
          globeInstanceRef.current.width(width);
          globeInstanceRef.current.height(height);
        }
      }
    });

    resizeObserver.observe(container);

    // 6. IntersectionObserver to pause animation when scrolled out of view
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (globeInstanceRef.current) {
          if (entry.isIntersecting) {
            globeInstanceRef.current.resumeAnimation();
          } else {
            globeInstanceRef.current.pauseAnimation();
          }
        }
      },
      { threshold: 0.05 }
    );

    intersectionObserver.observe(container);

    // 7. Cleanup
    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (globeInstanceRef.current) {
        try {
          globeInstanceRef.current._destructor();
        } catch {
          // ignore
        }
        globeInstanceRef.current = null;
      }
    };
  }, [onSelectDistrict, selectedDistrictId]);

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Centered Globe Container with strict responsive diameter clamp */}
      {hasWebGL ? (
        <div
          ref={containerRef}
          className="relative w-[280px] h-[280px] sm:w-[460px] sm:h-[460px] md:w-[560px] md:h-[560px] lg:w-[680px] lg:h-[680px] xl:w-[740px] xl:h-[740px] max-w-[850px] aspect-square flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing transition-opacity duration-700"
          style={{ opacity: isLoaded ? 0.92 : 0 }}
        />
      ) : (
        /* Accessible WebGL Fallback — Stylized SVG Gradient Orb */
        <div className="relative w-[280px] h-[280px] sm:w-[460px] sm:h-[460px] lg:w-[640px] lg:h-[640px] aspect-square rounded-full bg-gradient-to-br from-[#D8E6D5]/60 via-[#E8F1E9]/40 to-[#FAF8F1] border border-[#2D6A4F]/20 flex items-center justify-center shadow-inner">
          <svg
            viewBox="0 0 100 100"
            className="w-3/4 h-3/4 opacity-40 text-[#2D6A4F]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="50" cy="50" r="45" />
            <ellipse cx="50" cy="50" rx="45" ry="18" />
            <ellipse cx="50" cy="50" rx="20" ry="45" />
            <line x1="5" y1="50" x2="95" y2="50" />
            <line x1="50" y1="5" x2="50" y2="95" />
          </svg>
        </div>
      )}

      {/* Layer 3: Soft Radial Atmospheric Mask for Foreground Text Contrast */}
      <div
        className="absolute inset-0 pointer-events-none bg-radial from-transparent via-[#FAF8F1]/45 to-[#FAF8F1] opacity-80"
        style={{
          background: 'radial-gradient(circle at center, transparent 40%, rgba(250, 248, 241, 0.65) 75%, #FAF8F1 100%)',
        }}
      />
    </div>
  );
};
