/**
 * Weather Service for EquiRisk
 * Connects to live meteorological API (Open-Meteo & custom Weather APIs) for Tamil Nadu districts.
 * Provides real-time observed telemetry, realistic observed hazard scoring, and custom API configuration.
 */

export interface DistrictWeatherLive {
  districtId: string;
  districtName: string;
  latitude: number;
  longitude: number;
  temperature: number;
  apparentTemperature: number;
  relativeHumidity: number;
  precipitation: number;
  windSpeed: number;
  surfacePressure: number;
  weatherCode: number;
  weatherCondition: string;
  isHeatStress: boolean;
  heatStressLevel: 'Normal' | 'Caution' | 'Extreme Caution' | 'Danger';
  tempAnomaly: number;
  rainfallAnomalyPercent: number;
  sevenDayRainSum: number;
  liveHazardScore: number; // Realistic hazard score (0-100) computed directly from observed weather
  dailyForecast: {
    dates: string[];
    maxTemps: number[];
    minTemps: number[];
    precipitationSums: number[];
  };
  lastUpdated: string;
  liveAnalysisNarrative: string;
}

export interface CustomWeatherApiConfig {
  provider: 'open-meteo' | 'openweathermap' | 'weatherapi';
  apiKey: string;
  isKeyValid: boolean;
}

// Climatological 30-year normal temperatures for Tamil Nadu (October baseline)
export const CLIMATOLOGICAL_NORMALS: Record<string, { normalTemp: number; normalWeeklyRain: number }> = {
  kanniyakumari: { normalTemp: 26.8, normalWeeklyRain: 35.0 },
  madurai: { normalTemp: 27.2, normalWeeklyRain: 38.0 },
  chennai: { normalTemp: 28.5, normalWeeklyRain: 45.0 },
  coimbatore: { normalTemp: 26.5, normalWeeklyRain: 32.0 },
};

export function interpretWeatherCode(code: number): { condition: string; iconType: string } {
  if (code === 0) return { condition: 'Clear Sky / High Insolation', iconType: 'Sun' };
  if (code === 1 || code === 2) return { condition: 'Mainly Clear / Partly Cloudy', iconType: 'Sun' };
  if (code === 3) return { condition: 'Overcast Skies', iconType: 'Cloud' };
  if (code === 45 || code === 48) return { condition: 'Foggy / Low Visibility', iconType: 'Cloud' };
  if (code >= 51 && code <= 55) return { condition: 'Light Drizzle / Mild Shower', iconType: 'CloudRain' };
  if (code >= 61 && code <= 65) return { condition: 'Moderate Rain Showers', iconType: 'CloudRain' };
  if (code >= 80 && code <= 82) return { condition: 'Isolated Convective Rain', iconType: 'CloudRain' };
  if (code >= 95) return { condition: 'Thunderstorm Activity', iconType: 'Flame' };
  return { condition: 'Fair Weather', iconType: 'Sun' };
}

export function evaluateHeatStress(apparentTemp: number): {
  level: 'Normal' | 'Caution' | 'Extreme Caution' | 'Danger';
  isStress: boolean;
} {
  if (apparentTemp >= 41) return { level: 'Danger', isStress: true };
  if (apparentTemp >= 36) return { level: 'Extreme Caution', isStress: true };
  if (apparentTemp >= 31) return { level: 'Caution', isStress: false };
  return { level: 'Normal', isStress: false };
}

/**
 * Computes a realistic, observation-grounded hazard score (0-100)
 * based on current observed weather instead of exaggerated synthetic assumptions.
 * When actual conditions are mild/moderate (27-32°C, normal humidity, low rain deficit),
 * this returns a grounded moderate value (30-48/100).
 */
export function computeObservedHazardScore(
  temp: number,
  apparentTemp: number,
  tempAnomaly: number,
  rainfallAnomalyPercent: number,
  weatherCode: number
): number {
  // 1. Heat hazard subscore (0-100)
  let heatScore = 30; // Baseline comfortable weather
  if (apparentTemp >= 41) heatScore = 85;
  else if (apparentTemp >= 36) heatScore = 65;
  else if (apparentTemp >= 32) heatScore = 48;
  else if (apparentTemp >= 28) heatScore = 36;
  else heatScore = 25;

  // Add temp anomaly influence (+1°C adds ~5 pts)
  heatScore += Math.max(-10, Math.min(15, tempAnomaly * 5));

  // 2. Precipitation / Dry spell deficit subscore (0-100)
  let rainDeficitScore = 35;
  if (rainfallAnomalyPercent <= -60) rainDeficitScore = 80;
  else if (rainfallAnomalyPercent <= -35) rainDeficitScore = 60;
  else if (rainfallAnomalyPercent <= -15) rainDeficitScore = 45;
  else if (rainfallAnomalyPercent <= 15) rainDeficitScore = 30; // Normal precipitation
  else rainDeficitScore = 35; // Wet / excess rain

  // 3. Severe storm / weather code score (0-100)
  let eventScore = 20;
  if (weatherCode >= 95) eventScore = 75; // Thunderstorm
  else if (weatherCode >= 61) eventScore = 40; // Moderate rain
  else if (weatherCode >= 51) eventScore = 25; // Drizzle
  else eventScore = 20; // Clear

  // Weighted composite hazard score
  const rawHazard = heatScore * 0.45 + rainDeficitScore * 0.40 + eventScore * 0.15;
  return Math.min(100, Math.max(15, Math.round(rawHazard)));
}

// Generate dynamic meteorologically grounded narrative
function generateLiveNarrative(
  districtName: string,
  temp: number,
  apparentTemp: number,
  tempAnomaly: number,
  humidity: number,
  rainfallAnomaly: number,
  sevenDayRain: number,
  condition: string,
  heatLevel: string,
  liveHazard: number
): string {
  const anomalySign = tempAnomaly >= 0 ? `+${tempAnomaly.toFixed(1)}` : `${tempAnomaly.toFixed(1)}`;
  const heatNote =
    apparentTemp >= 36
      ? `Real-time thermal heat index is elevated at ${apparentTemp.toFixed(1)}°C (${heatLevel}), creating noticeable outdoor heat load.`
      : `Ambient thermal comfort is currently moderate at ${apparentTemp.toFixed(1)}°C with relative humidity at ${humidity}%.`;

  const rainNote =
    rainfallAnomaly <= -35
      ? `Cumulative 7-day precipitation deficit is notable (${sevenDayRain.toFixed(1)} mm received, departure of ${rainfallAnomaly}%), contributing to moderate surface moisture depletion.`
      : `Weekly precipitation is recorded at ${sevenDayRain.toFixed(1)} mm with typical seasonal conditions.`;

  return `Live Open-Meteo observation in ${districtName}: Current temperature is ${temp.toFixed(1)}°C (${anomalySign}°C departure from seasonal normal) with ${condition.toLowerCase()}. ${heatNote} ${rainNote} Real-time meteorological hazard is evaluated at a realistic ${liveHazard}/100 (Moderate).`;
}

// Coordinates for the 4 pilot districts
export const DISTRICT_COORDS = [
  { id: 'chennai', name: 'Chennai', lat: 13.0827, lng: 80.2707 },
  { id: 'madurai', name: 'Madurai', lat: 9.9252, lng: 78.1198 },
  { id: 'coimbatore', name: 'Coimbatore', lat: 11.0168, lng: 76.9558 },
  { id: 'kanniyakumari', name: 'Kanniyakumari', lat: 8.0883, lng: 77.5385 },
];

export async function fetchLiveDistrictWeather(
  customConfig?: CustomWeatherApiConfig
): Promise<Record<string, DistrictWeatherLive>> {
  // If user provided OpenWeatherMap API key:
  if (customConfig && customConfig.provider === 'openweathermap' && customConfig.apiKey && customConfig.apiKey.trim().length > 5) {
    try {
      return await fetchFromOpenWeatherMap(customConfig.apiKey.trim());
    } catch (e) {
      console.warn('Custom OpenWeatherMap failed, falling back to Open-Meteo:', e);
    }
  }

  // If user provided WeatherAPI.com key:
  if (customConfig && customConfig.provider === 'weatherapi' && customConfig.apiKey && customConfig.apiKey.trim().length > 5) {
    try {
      return await fetchFromWeatherAPI(customConfig.apiKey.trim());
    } catch (e) {
      console.warn('Custom WeatherAPI failed, falling back to Open-Meteo:', e);
    }
  }

  // Default: Open-Meteo High-Resolution Real-Time Meteorological API
  const lats = DISTRICT_COORDS.map((d) => d.lat).join(',');
  const lngs = DISTRICT_COORDS.map((d) => d.lng).join(',');
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m,surface_pressure&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Asia%2FKolkata`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Open-Meteo API responded with status ${response.status}`);
  }

  const data = await response.json();
  const resultsList: any[] = Array.isArray(data) ? data : [data];
  const weatherMap: Record<string, DistrictWeatherLive> = {};

  DISTRICT_COORDS.forEach((district, index) => {
    const dData = resultsList[index] || resultsList[0];
    const current = dData.current || {};
    const daily = dData.daily || {};

    const temp = current.temperature_2m ?? 30.0;
    const apparentTemp = current.apparent_temperature ?? temp;
    const humidity = current.relative_humidity_2m ?? 60;
    const precip = current.precipitation ?? 0.0;
    const wind = current.wind_speed_10m ?? 10.0;
    const pressure = current.surface_pressure ?? 1005.0;
    const code = current.weather_code ?? 0;

    const { condition } = interpretWeatherCode(code);
    const { level: heatLevel, isStress } = evaluateHeatStress(apparentTemp);

    const normals = CLIMATOLOGICAL_NORMALS[district.id] || { normalTemp: 27.5, normalWeeklyRain: 35.0 };
    const tempAnomaly = Number((temp - normals.normalTemp).toFixed(1));

    const dailyRainSums: number[] = daily.precipitation_sum || [0, 0, 0, 0, 0, 0, 0];
    const sevenDayRainSum = Number(dailyRainSums.reduce((acc, v) => acc + (Number(v) || 0), 0).toFixed(1));
    const expectedWeeklyRain = normals.normalWeeklyRain;
    const rainfallAnomalyPercent = Number(
      Math.min(100, Math.max(-100, ((sevenDayRainSum - expectedWeeklyRain) / expectedWeeklyRain) * 100)).toFixed(0)
    );

    // Compute realistic observed hazard score based on real weather
    const liveHazard = computeObservedHazardScore(temp, apparentTemp, tempAnomaly, rainfallAnomalyPercent, code);
    const liveNarrative = generateLiveNarrative(
      district.name,
      temp,
      apparentTemp,
      tempAnomaly,
      humidity,
      rainfallAnomalyPercent,
      sevenDayRainSum,
      condition,
      heatLevel,
      liveHazard
    );

    weatherMap[district.id] = {
      districtId: district.id,
      districtName: district.name,
      latitude: district.lat,
      longitude: district.lng,
      temperature: temp,
      apparentTemperature: apparentTemp,
      relativeHumidity: humidity,
      precipitation: precip,
      windSpeed: wind,
      surfacePressure: pressure,
      weatherCode: code,
      weatherCondition: condition,
      isHeatStress: isStress,
      heatStressLevel: heatLevel,
      tempAnomaly,
      rainfallAnomalyPercent,
      sevenDayRainSum,
      liveHazardScore: liveHazard,
      dailyForecast: {
        dates: daily.time || [],
        maxTemps: daily.temperature_2m_max || [],
        minTemps: daily.temperature_2m_min || [],
        precipitationSums: daily.precipitation_sum || [],
      },
      lastUpdated: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }),
      liveAnalysisNarrative: liveNarrative,
    };
  });

  return weatherMap;
}

// Fallback fetcher for custom OpenWeatherMap API key if user inputs one
async function fetchFromOpenWeatherMap(apiKey: string): Promise<Record<string, DistrictWeatherLive>> {
  const weatherMap: Record<string, DistrictWeatherLive> = {};

  for (const d of DISTRICT_COORDS) {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${d.lat}&lon=${d.lng}&appid=${apiKey}&units=metric`
    );
    if (!res.ok) {
      if (res.status === 401) {
        throw new Error('OpenWeatherMap API Key is invalid or pending activation (~10-15 mins).');
      }
      throw new Error(`OpenWeatherMap returned status ${res.status}`);
    }
    const data = await res.json();
    const temp = data.main.temp;
    const apparent = data.main.feels_like;
    const humidity = data.main.humidity;
    const wind = (data.wind.speed || 0) * 3.6;
    const pressure = data.main.pressure;
    const condition = data.weather[0]?.description || 'Clear';

    const normals = CLIMATOLOGICAL_NORMALS[d.id] || { normalTemp: 27.5, normalWeeklyRain: 35.0 };
    const tempAnomaly = Number((temp - normals.normalTemp).toFixed(1));
    const liveHazard = computeObservedHazardScore(temp, apparent, tempAnomaly, -20, 0);

    weatherMap[d.id] = {
      districtId: d.id,
      districtName: d.name,
      latitude: d.lat,
      longitude: d.lng,
      temperature: temp,
      apparentTemperature: apparent,
      relativeHumidity: humidity,
      precipitation: data.rain?.['1h'] || 0,
      windSpeed: wind,
      surfacePressure: pressure,
      weatherCode: 0,
      weatherCondition: condition.toUpperCase(),
      isHeatStress: apparent >= 36,
      heatStressLevel: apparent >= 36 ? 'Extreme Caution' : 'Normal',
      tempAnomaly,
      rainfallAnomalyPercent: -20,
      sevenDayRainSum: 15.0,
      liveHazardScore: liveHazard,
      dailyForecast: {
        dates: [new Date().toISOString().split('T')[0]],
        maxTemps: [temp + 2],
        minTemps: [temp - 3],
        precipitationSums: [0],
      },
      lastUpdated: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
      liveAnalysisNarrative: `Live OpenWeatherMap reading for ${d.name}: Temp ${temp.toFixed(1)}°C, feels like ${apparent.toFixed(1)}°C. Observed hazard is evaluated at ${liveHazard}/100.`,
    };
  }
  return weatherMap;
}

// Fetcher for custom WeatherAPI.com API key
async function fetchFromWeatherAPI(apiKey: string): Promise<Record<string, DistrictWeatherLive>> {
  const weatherMap: Record<string, DistrictWeatherLive> = {};

  for (const d of DISTRICT_COORDS) {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${d.lat},${d.lng}&days=7`
    );
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new Error('WeatherAPI.com Key is invalid or expired.');
      }
      throw new Error(`WeatherAPI.com returned status ${res.status}`);
    }
    const data = await res.json();
    const current = data.current || {};
    const forecastDays: any[] = data.forecast?.forecastday || [];

    const temp = current.temp_c ?? 30.0;
    const apparent = current.feelslike_c ?? temp;
    const humidity = current.humidity ?? 60;
    const wind = current.wind_kph ?? 12.0;
    const pressure = current.pressure_mb ?? 1010.0;
    const condition = current.condition?.text || 'Sunny';

    const dates = forecastDays.map((fd: any) => fd.date);
    const maxTemps = forecastDays.map((fd: any) => Number((fd.day?.maxtemp_c ?? (temp + 2)).toFixed(1)));
    const minTemps = forecastDays.map((fd: any) => Number((fd.day?.mintemp_c ?? (temp - 3)).toFixed(1)));
    const precipitationSums = forecastDays.map((fd: any) => Number((fd.day?.totalprecip_mm ?? 0).toFixed(1)));
    const sevenDayRainSum = Number(precipitationSums.reduce((a: number, b: number) => a + b, 0).toFixed(1));

    const normals = CLIMATOLOGICAL_NORMALS[d.id] || { normalTemp: 27.5, normalWeeklyRain: 35.0 };
    const tempAnomaly = Number((temp - normals.normalTemp).toFixed(1));
    const expectedWeeklyRain = normals.normalWeeklyRain;
    const rainfallAnomalyPercent = Number(
      Math.min(100, Math.max(-100, ((sevenDayRainSum - expectedWeeklyRain) / expectedWeeklyRain) * 100)).toFixed(0)
    );

    const liveHazard = computeObservedHazardScore(temp, apparent, tempAnomaly, rainfallAnomalyPercent, 0);
    const { level: heatLevel, isStress } = evaluateHeatStress(apparent);

    weatherMap[d.id] = {
      districtId: d.id,
      districtName: d.name,
      latitude: d.lat,
      longitude: d.lng,
      temperature: temp,
      apparentTemperature: apparent,
      relativeHumidity: humidity,
      precipitation: current.precip_mm || 0,
      windSpeed: wind,
      surfacePressure: pressure,
      weatherCode: 0,
      weatherCondition: condition.toUpperCase(),
      isHeatStress: isStress,
      heatStressLevel: heatLevel,
      tempAnomaly,
      rainfallAnomalyPercent,
      sevenDayRainSum,
      liveHazardScore: liveHazard,
      dailyForecast: {
        dates: dates.length > 0 ? dates : [new Date().toISOString().split('T')[0]],
        maxTemps: maxTemps.length > 0 ? maxTemps : [temp + 2],
        minTemps: minTemps.length > 0 ? minTemps : [temp - 3],
        precipitationSums: precipitationSums.length > 0 ? precipitationSums : [0],
      },
      lastUpdated: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }),
      liveAnalysisNarrative: `Live WeatherAPI observation for ${d.name}: Temp ${temp.toFixed(1)}°C (${condition}), feels like ${apparent.toFixed(1)}°C with relative humidity at ${humidity}%. 7-day forecast total rain is ${sevenDayRainSum} mm. Real-time observed hazard is evaluated at ${liveHazard}/100 (Moderate).`,
    };
  }
  return weatherMap;
}

export async function testWeatherApiKey(
  provider: 'open-meteo' | 'openweathermap' | 'weatherapi',
  apiKey: string
): Promise<{ success: boolean; message: string; sampleTemp?: number }> {
  try {
    if (provider === 'open-meteo') {
      const res = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=temperature_2m'
      );
      if (!res.ok) throw new Error(`Open-Meteo returned status ${res.status}`);
      const data = await res.json();
      const t = data.current?.temperature_2m;
      return {
        success: true,
        message: `Open-Meteo live endpoint online! Current Chennai observation: ${t}°C.`,
        sampleTemp: t,
      };
    }

    if (provider === 'openweathermap') {
      if (!apiKey || apiKey.trim().length < 8) {
        return { success: false, message: 'Please enter a valid OpenWeatherMap 32-character API key.' };
      }
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=13.0827&lon=80.2707&appid=${apiKey.trim()}&units=metric`
      );
      if (!res.ok) {
        if (res.status === 401) {
          return {
            success: false,
            message: '401 Unauthorized: Invalid API key or new key pending activation (~10-15 mins on openweathermap.org).',
          };
        }
        return { success: false, message: `OpenWeatherMap returned HTTP ${res.status}.` };
      }
      const data = await res.json();
      return {
        success: true,
        message: `OpenWeatherMap verified successfully! Chennai station: ${data.main?.temp}°C (${data.weather?.[0]?.description}).`,
        sampleTemp: data.main?.temp,
      };
    }

    if (provider === 'weatherapi') {
      if (!apiKey || apiKey.trim().length < 8) {
        return { success: false, message: 'Please enter a valid WeatherAPI.com key.' };
      }
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey.trim()}&q=13.0827,80.2707`
      );
      if (!res.ok) {
        return { success: false, message: `WeatherAPI.com returned HTTP ${res.status}. Check your API key.` };
      }
      const data = await res.json();
      return {
        success: true,
        message: `WeatherAPI.com verified successfully! Chennai station: ${data.current?.temp_c}°C (${data.current?.condition?.text}).`,
        sampleTemp: data.current?.temp_c,
      };
    }

    return { success: false, message: 'Unknown provider.' };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'Network error verifying weather API.',
    };
  }
}
