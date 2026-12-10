export type ElNinoScenario = 'weak' | 'moderate' | 'strong';
export type RankingMode = 'equity' | 'hazard_only';
export type RiskCategory = 'Low' | 'Moderate' | 'High' | 'Severe';

export interface IndicatorMetric {
  id: string;
  name: string;
  value: number | string;
  unit: string;
  benchmark: string;
  category: 'hazard' | 'exposure' | 'vulnerability';
  description: string;
  severity: 'normal' | 'warning' | 'critical';
}

export interface VulnerableGroup {
  id: string;
  title: string;
  icon: string; // lucide icon identifier
  percentage: string;
  description: string;
  primaryRisk: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  timeline: 'Immediate (0-48h)' | 'Short-term (1-2 wks)' | 'Medium-term (1-3 mos)';
  impactLevel: 'High' | 'Medium';
  costLevel: 'Low' | 'Medium' | 'High';
  targetAudience: string;
  leadAgency: string;
  equityRationale: string;
}

export interface DistrictData {
  id: string;
  name: string;
  tamilName: string;
  administrativeCenter: string;
  population: string;
  areaKm2: string;
  coastal: boolean;
  geographicType: 'Coastal Lowland' | 'Urban Coastal' | 'Inland Semi-Arid' | 'Plateau / Agro-Industrial';
  coordinates: {
    lat: number;
    lng: number;
    mapSvgX: number;
    mapSvgY: number;
  };
  svgPath: string; // District boundary SVG path
  polygonGeoCoords: { lat: number; lng: number }[]; // Real geospatial polygon coordinates
  primaryHazardType: 'Drought & Heat' | 'Coastal Surge & Rain' | 'Water Stress & Heat' | 'Groundwater Salinity';

  // Civic & Administrative Intelligence
  seocCode: string;
  agroClimaticZone: string;
  taluks: string[];
  keyWaterBodies: string[];
  groundwaterDepthFeet: number;
  bplHouseholdsCount: string;

  // Base raw scores (0-100)
  baseHazard: number;
  baseExposure: number;
  baseVulnerability: number;

  // Indicators
  indicators: {
    rainfallAnomalyPercent: number; // e.g., -35
    tempAnomalyCelsius: number; // e.g., +2.1
    droughtIndexSPEI: number; // e.g., -1.8
    povertyRatePercent: number; // e.g., 28.4
    healthcareAccessScore: number; // 0-100 (lower means worse access)
    agriculturalDependencePercent: number; // e.g., 62
    recoveryCapacityScore: number; // 0-100 (lower means lower capacity)
    informalHousingPercent: number; // e.g., 34
    tankIrrigationReliancePercent: number; // e.g., 55
  };

  whyExplanation: {
    moderate: string;
    strong: string;
    weak: string;
  };

  vulnerableGroups: VulnerableGroup[];
  recommendations: Recommendation[];
}

export interface CalculatedDistrictScore {
  district: DistrictData;
  hazardScore: number;
  exposureScore: number;
  vulnerabilityScore: number;
  equityRiskScore: number;
  hazardOnlyScore: number;
  riskCategory: RiskCategory;
  equityRank: number;
  hazardRank: number;
  rankDelta: number; // Positive means equity gives it higher priority (e.g. +2)
}
