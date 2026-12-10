import jsPDF from 'jspdf';
import { CalculatedDistrictScore, ElNinoScenario, RankingMode } from '../types/risk';
import { DistrictWeatherLive } from '../services/weatherService';

export interface GeneratePdfOptions {
  scoreData: CalculatedDistrictScore;
  scenario: ElNinoScenario;
  rankingMode: RankingMode;
  liveWeather?: DistrictWeatherLive | null;
  weatherProvider?: string;
}

/**
 * Generates and immediately downloads a professional vector PDF Action Brief
 * for the specified district and scenario.
 */
export async function downloadDistrictActionBriefPdf(options: GeneratePdfOptions): Promise<void> {
  const { scoreData, scenario, liveWeather, weatherProvider = 'WeatherAPI.com' } = options;
  const { district, hazardScore, exposureScore, vulnerabilityScore, equityRiskScore, riskCategory } = scoreData;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  let y = 14;

  // 1. Top Header Banner
  doc.setFillColor(27, 67, 50); // Deep forest green #1B4332
  doc.rect(0, 0, pageWidth, 32, 'F');

  // Accent line
  doc.setFillColor(45, 106, 79); // Primary green #2D6A4F
  doc.rect(0, 31, pageWidth, 1.5, 'F');

  // Header Text
  doc.setTextColor(216, 230, 213); // Sage #D8E6D5
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text('GOVERNMENT OF TAMIL NADU — STATE EMERGENCY OPERATIONS CENTRE (SEOC)', margin, 10);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.setFont('helvetica', 'bold');
  doc.text('EQUIRISK: CLIMATE EQUITY & DISASTER DECISION BRIEF', margin, 18);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(216, 230, 213);
  const genDate =
    new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }) +
    ' ' +
    new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  doc.text(`Official Planning Support · El Niño ${scenario.toUpperCase()} Protocol · Telemetry: ${weatherProvider} · ${genDate}`, margin, 25);

  y = 40;

  // 2. District Identity Block
  doc.setTextColor(27, 67, 50);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(`${district.name} District (${district.tamilName})`, margin, y);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(83, 99, 90);
  y += 5;
  doc.text(`Geographic Classification: ${district.geographicType}  |  HQ: ${district.administrativeCenter}  |  SEOC Station Code: ${district.seocCode}`, margin, y);
  y += 4.5;
  doc.text(`Population: ${district.population}  |  Agro-Climatic Zone: ${district.agroClimaticZone}  |  Fragile Base: ${district.bplHouseholdsCount}`, margin, y);
  y += 4.5;
  doc.text(`Priority Monitored Taluks: ${district.taluks.join(', ')}  |  Groundwater Depth: ${district.groundwaterDepthFeet} ft`, margin, y);

  y += 8;

  // 3. Composite Risk Score Card
  const boxWidth = pageWidth - margin * 2;
  const boxHeight = 24;

  let scoreBgR = 254, scoreBgG = 243, scoreBgB = 199; // amber-100
  let scoreBorderR = 245, scoreBorderG = 158, scoreBorderB = 11; // amber-500
  let scoreTextR = 180, scoreTextG = 83, scoreTextB = 9; // amber-700

  if (riskCategory === 'Severe') {
    scoreBgR = 254; scoreBgG = 226; scoreBgB = 226;
    scoreBorderR = 239; scoreBorderG = 68; scoreBorderB = 68;
    scoreTextR = 185; scoreTextG = 28; scoreTextB = 28;
  } else if (riskCategory === 'Low') {
    scoreBgR = 209; scoreBgG = 250; scoreBgB = 229;
    scoreBorderR = 16; scoreBorderG = 185; scoreBorderB = 129;
    scoreTextR = 4; scoreTextG = 120; scoreTextB = 87;
  }

  // Draw Card Background
  doc.setFillColor(scoreBgR, scoreBgG, scoreBgB);
  doc.setDrawColor(scoreBorderR, scoreBorderG, scoreBorderB);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, y, boxWidth, boxHeight, 3, 3, 'FD');

  // Risk Score Text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(scoreTextR, scoreTextG, scoreTextB);
  doc.text('EQUITY-ADJUSTED COMPOSITE RISK INDEX', margin + 5, y + 6);

  doc.setFontSize(20);
  doc.text(`${equityRiskScore} / 100`, margin + 5, y + 16);

  doc.setFontSize(9);
  doc.text(`[${riskCategory.toUpperCase()} RISK TIER]`, margin + 35, y + 16);

  // Sub-scores on the right side of the card
  const subBoxStart = margin + boxWidth - 85;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);

  // Subscore columns
  doc.text('Hazard (50%)', subBoxStart, y + 7);
  doc.text('Exposure (20%)', subBoxStart + 28, y + 7);
  doc.text('Vulnerability (30%)', subBoxStart + 56, y + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(`${hazardScore}/100`, subBoxStart, y + 14);
  doc.text(`${exposureScore}/100`, subBoxStart + 28, y + 14);
  doc.text(`${vulnerabilityScore}/100`, subBoxStart + 56, y + 14);

  y += boxHeight + 6;

  // 4. Live Meteorological Telemetry Block (WeatherAPI)
  if (liveWeather) {
    doc.setFillColor(241, 248, 233); // soft pale green
    doc.setDrawColor(165, 214, 167);
    doc.setLineWidth(0.4);
    doc.roundedRect(margin, y, boxWidth, 22, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(45, 106, 79);
    doc.text(`REAL-TIME WEATHER TELEMETRY (${weatherProvider.toUpperCase()}) — LAST SYNC: ${liveWeather.lastUpdated}`, margin + 4, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);
    const colW = boxWidth / 4;
    doc.text(`Current Temp: ${liveWeather.temperature.toFixed(1)}°C`, margin + 4, y + 11);
    doc.text(`Apparent / Feels: ${liveWeather.apparentTemperature.toFixed(1)}°C`, margin + 4 + colW, y + 11);
    doc.text(`Humidity: ${liveWeather.relativeHumidity}%`, margin + 4 + colW * 2, y + 11);
    doc.text(`Condition: ${liveWeather.weatherCondition}`, margin + 4 + colW * 3, y + 11);

    doc.text(`7-Day Rain Sum: ${liveWeather.sevenDayRainSum} mm`, margin + 4, y + 17);
    doc.text(`Rain Departure: ${liveWeather.rainfallAnomalyPercent}%`, margin + 4 + colW, y + 17);
    doc.text(`Heat Stress Level: ${liveWeather.heatStressLevel}`, margin + 4 + colW * 2, y + 17);
    doc.text(`Telemetry Hazard: ${liveWeather.liveHazardScore}/100`, margin + 4 + colW * 3, y + 17);

    y += 28;
  }

  // 5. Situation Analysis & Vulnerability Drivers
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(27, 67, 50);
  doc.text('1. Situation Analysis & Climate Vulnerability Drivers', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(83, 99, 90);
  const situationText = district.whyExplanation[scenario] || district.whyExplanation.moderate;
  const splitSituation = doc.splitTextToSize(situationText, boxWidth);
  doc.text(splitSituation, margin, y);
  y += splitSituation.length * 4.2 + 4;

  // 6. Actionable Relief Operations & Interventions Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(27, 67, 50);
  doc.text('2. Priority Disaster Risk Reduction & Humanitarian Interventions', margin, y);
  y += 5;

  // Table header
  doc.setFillColor(45, 106, 79); // primary green
  doc.rect(margin, y, boxWidth, 6, 'F');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text('ID', margin + 3, y + 4.2);
  doc.text('INTERVENTION DETAILS & TARGETING', margin + 12, y + 4.2);
  doc.text('LEAD AGENCY', margin + boxWidth - 55, y + 4.2);
  doc.text('TIMELINE', margin + boxWidth - 22, y + 4.2);
  y += 6;

  // Table rows
  district.recommendations.forEach((rec, idx) => {
    const isEven = idx % 2 === 0;
    doc.setFillColor(isEven ? 250 : 255, isEven ? 248 : 255, isEven ? 241 : 255);
    const descText = rec.description || (rec as any).details || '';
    const timelineText = rec.timeline || (rec as any).timeframe || 'Immediate (0-48h)';

    const titleLines = doc.splitTextToSize(rec.title, boxWidth - 70);
    const detailLines = doc.splitTextToSize(descText, boxWidth - 70);
    const rowHeight = Math.max(10, (titleLines.length + detailLines.length) * 3.5 + 4);

    // Check if new page needed
    if (y + rowHeight > pageHeight - 20) {
      doc.addPage();
      y = 15;
    }

    doc.rect(margin, y, boxWidth, rowHeight, 'F');
    doc.setDrawColor(216, 230, 213);
    doc.setLineWidth(0.2);
    doc.line(margin, y + rowHeight, margin + boxWidth, y + rowHeight);

    // ID Badge
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(45, 106, 79);
    doc.text(`#${idx + 1}`, margin + 3, y + 4);

    // Title & Details
    doc.setTextColor(27, 67, 50);
    doc.setFont('helvetica', 'bold');
    doc.text(titleLines, margin + 12, y + 4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(83, 99, 90);
    doc.text(detailLines, margin + 12, y + 4 + titleLines.length * 3.2);

    // Lead Agency
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(36, 51, 43);
    doc.text(rec.leadAgency, margin + boxWidth - 55, y + 5);

    // Timeline
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(83, 99, 90);
    doc.text(timelineText, margin + boxWidth - 22, y + 5);

    y += rowHeight;
  });

  y += 6;

  // 7. Footer Official Stamp
  if (y > pageHeight - 22) {
    doc.addPage();
    y = 15;
  }
  doc.setDrawColor(216, 230, 213);
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + boxWidth, y);
  y += 4;
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(83, 99, 90);
  doc.text('This decision brief is generated by EquiRisk for planning and prioritization support. Data coverage and accuracy may vary.', margin, y);
  y += 3.5;
  doc.text(`Record Ref: EQ-TN-${district.seocCode}-${new Date().getFullYear()}-${Date.now().toString().slice(-4)}  ·  Tamil Nadu Climate Equity Pilot`, margin, y);

  // Trigger immediate browser download
  const sanitizedDistrictName = district.name.replace(/[^a-zA-Z0-9]/g, '_');
  const filename = `EquiRisk_Action_Brief_${sanitizedDistrictName}_${scenario.toUpperCase()}.pdf`;
  doc.save(filename);
}
