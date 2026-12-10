import { DistrictData, ElNinoScenario, CalculatedDistrictScore, RiskCategory } from '../types/risk';
import { DistrictWeatherLive } from '../services/weatherService';

export const SCENARIO_MULTIPLIERS: Record<ElNinoScenario, { hazardMult: number; label: string; desc: string }> = {
  weak: {
    hazardMult: 0.85,
    label: 'Weak El Niño',
    desc: 'Mild atmospheric coupling. Sub-normal rainfall deficits (-10% to -18%) across southern peninsula.',
  },
  moderate: {
    hazardMult: 1.0,
    label: 'Moderate El Niño',
    desc: 'Historical baseline conditions. Extended dry spells during Southwest monsoon; erratic Northeast monsoon arrival.',
  },
  strong: {
    hazardMult: 1.25,
    label: 'Strong El Niño',
    desc: 'Severe anomaly (+2.0°C Pacific SSTs). Intense rainfall deficits (-30% to -45%), extreme heatwave days, rapid reservoir depletion.',
  },
};

export const WEIGHTS = {
  hazard: 0.5,
  exposure: 0.2,
  vulnerability: 0.3,
};

export function getRiskCategory(score: number): RiskCategory {
  if (score >= 80) return 'Severe';
  if (score >= 60) return 'High';
  if (score >= 40) return 'Moderate';
  return 'Low';
}

export function getRiskColorClass(category: RiskCategory): {
  bg: string;
  text: string;
  border: string;
  badgeBg: string;
  hex: string;
  glow: string;
} {
  switch (category) {
    case 'Severe':
      return {
        bg: 'bg-rose-50',
        text: 'text-rose-700',
        border: 'border-rose-300',
        badgeBg: 'bg-rose-100 text-rose-800 border-rose-300',
        hex: '#E53E3E',
        glow: 'shadow-rose-500/10',
      };
    case 'High':
      return {
        bg: 'bg-amber-50',
        text: 'text-amber-800',
        border: 'border-amber-300',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
        hex: '#B7791F',
        glow: 'shadow-amber-500/10',
      };
    case 'Moderate':
      return {
        bg: 'bg-yellow-50',
        text: 'text-yellow-800',
        border: 'border-yellow-300',
        badgeBg: 'bg-yellow-100 text-yellow-900 border-yellow-300',
        hex: '#D69E2E',
        glow: 'shadow-yellow-500/10',
      };
    case 'Low':
    default:
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-800',
        border: 'border-emerald-300',
        badgeBg: 'bg-emerald-100 text-[#1B4332] border-emerald-300',
        hex: '#2D6A4F',
        glow: 'shadow-emerald-500/10',
      };
  }
}

/**
 * Calculates risk scores either grounded in live observed weather (moderate reality)
 * or under forward-looking simulated El Niño scenarios.
 */
export function calculateDistrictScores(
  districts: DistrictData[],
  scenario: ElNinoScenario,
  liveWeatherMap?: Record<string, DistrictWeatherLive> | null,
  dataSourceMode: 'live_weather' | 'scenario_simulation' = 'live_weather'
): CalculatedDistrictScore[] {
  const { hazardMult } = SCENARIO_MULTIPLIERS[scenario];

  const raw = districts.map((district) => {
    let hazardScore = district.baseHazard;
    if (dataSourceMode === 'live_weather' && liveWeatherMap && liveWeatherMap[district.id]) {
      // Use realistic live observed hazard score (36-48/100, moderate)
      hazardScore = liveWeatherMap[district.id].liveHazardScore;
    } else {
      // Use forward simulation hazard with scenario multiplier
      hazardScore = Math.min(100, Math.round(district.baseHazard * hazardMult));
    }

    const exposureScore = district.baseExposure;
    const vulnerabilityScore = district.baseVulnerability;

    // Standard EquiRisk composite formula: (H × 0.5) + (E × 0.2) + (V × 0.3)
    const rawEquityScore =
      hazardScore * WEIGHTS.hazard +
      exposureScore * WEIGHTS.exposure +
      vulnerabilityScore * WEIGHTS.vulnerability;

    const equityRiskScore = Math.min(100, Math.max(1, Math.round(rawEquityScore)));
    const hazardOnlyScore = hazardScore;

    return {
      district,
      hazardScore,
      exposureScore,
      vulnerabilityScore,
      equityRiskScore,
      hazardOnlyScore,
      riskCategory: getRiskCategory(equityRiskScore),
      equityRank: 1,
      hazardRank: 1,
      rankDelta: 0,
    };
  });

  // Calculate Equity Ranks (descending by equityRiskScore)
  const sortedByEquity = [...raw].sort((a, b) => b.equityRiskScore - a.equityRiskScore);
  sortedByEquity.forEach((item, index) => {
    item.equityRank = index + 1;
  });

  // Calculate Hazard-Only Ranks (descending by hazardOnlyScore)
  const sortedByHazard = [...raw].sort((a, b) => b.hazardOnlyScore - a.hazardOnlyScore);
  sortedByHazard.forEach((item, index) => {
    item.hazardRank = index + 1;
  });

  // Calculate rankDelta: (hazardRank - equityRank).
  raw.forEach((item) => {
    item.rankDelta = item.hazardRank - item.equityRank;
  });

  return raw;
}
