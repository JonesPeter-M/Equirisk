/**
 * Procedural Equirectangular Earth Texture Generator for EquiRisk
 * Produces an elegant, brand-aligned cartographic texture (2048x1024)
 * with continents, oceanic contours, and subtle graticule rings.
 * Works 100% offline with zero network dependency.
 */

export function createProceduralEarthTexture(): string {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  // 1. Ocean Base - Warm Ivory / Soft Sage Tint
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#E8F1E9'); // Polar pale
  oceanGrad.addColorStop(0.3, '#E2EDE4'); // Temperate
  oceanGrad.addColorStop(0.5, '#DCE9DF'); // Tropical / Equatorial
  oceanGrad.addColorStop(0.7, '#E2EDE4');
  oceanGrad.addColorStop(1, '#E8F1E9');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Subtle Ocean Bathymetry Waves / Stippling
  ctx.strokeStyle = 'rgba(163, 201, 168, 0.25)';
  ctx.lineWidth = 1;
  for (let lat = -80; lat <= 80; lat += 20) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  for (let lng = -180; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Helper to convert lat/lng to canvas x/y
  const toX = (lng: number) => ((lng + 180) / 360) * width;
  const toY = (lat: number) => ((90 - lat) / 180) * height;

  // 3. Draw Simplified Continents in Deep Forest & Sage tones (#1B4332 / #2D6A4F / #40826D)
  ctx.fillStyle = '#2D6A4F';
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 2.5;

  const drawPolygon = (coords: [number, number][], fillColor = '#2D6A4F') => {
    if (coords.length === 0) return;
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    const [startLng, startLat] = coords[0];
    ctx.moveTo(toX(startLng), toY(startLat));
    for (let i = 1; i < coords.length; i++) {
      const [lng, lat] = coords[i];
      ctx.lineTo(toX(lng), toY(lat));
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  // Indian Subcontinent & South Asia (High detail for Tamil Nadu prominence)
  drawPolygon([
    [68, 24], [72, 21], [73, 19], [74, 15], [76, 12], [77, 8.5], // Western coast down to Kanniyakumari
    [78, 8.1], [78.5, 9.2], [79.8, 10.5], [80.3, 13.1], [80.8, 16.0], [82.5, 17.5], [84.5, 19.5], [87.5, 21.8], // Eastern coast / Coromandel
    [89, 22.5], [92, 21], [92, 24], [88, 26], [85, 27], [80, 29], [75, 33], [74, 35], [72, 33], [70, 29], [68, 25],
  ], '#1B4332');

  // Sri Lanka
  drawPolygon([
    [79.8, 9.8], [81.8, 8.5], [81.8, 6.9], [80.5, 5.9], [79.8, 6.9], [79.5, 8.5]
  ], '#2D6A4F');

  // Southeast Asia & Indonesia
  drawPolygon([
    [98, 20], [101, 15], [100, 10], [102, 3], [104, 1.2], [105, 5], [108, 12], [109, 18], [106, 21], [100, 22]
  ], '#357A5B');
  drawPolygon([
    [95, 5], [100, 0], [104, -4], [106, -6], [100, -2], [96, 3]
  ], '#357A5B'); // Sumatra
  drawPolygon([
    [106, -6], [114, -7.5], [115, -8.5], [108, -7]
  ], '#357A5B'); // Java
  drawPolygon([
    [109, 4], [117, 4], [118, 1], [115, -3], [110, -3]
  ], '#357A5B'); // Borneo

  // Rest of Asia & Siberia
  drawPolygon([
    [60, 25], [68, 24], [75, 33], [85, 27], [92, 24], [100, 22], [110, 20], [120, 25], [122, 32],
    [125, 40], [130, 43], [135, 48], [140, 55], [145, 60], [160, 60], [170, 65], [175, 70],
    [160, 72], [140, 74], [110, 76], [80, 74], [60, 70], [55, 60], [55, 45], [50, 40], [55, 30]
  ], '#2D6A4F');

  // Middle East & Arabian Peninsula
  drawPolygon([
    [35, 30], [45, 30], [50, 28], [56, 26], [60, 23], [58, 20], [53, 16], [45, 12.5], [43, 14], [38, 22], [35, 28]
  ], '#3F7B61');

  // Africa
  drawPolygon([
    [-17, 15], [-15, 10], [-10, 5], [0, 5], [10, 4], [12, -5], [10, -15], [18, -34], [28, -34],
    [33, -25], [40, -10], [42, 0], [50, 10], [43, 13], [33, 27], [30, 31], [20, 32], [10, 36],
    [-5, 36], [-10, 30], [-15, 20]
  ], '#245B42');
  drawPolygon([
    [44, -12], [50, -14], [50, -25], [45, -25]
  ], '#2D6A4F'); // Madagascar

  // Europe
  drawPolygon([
    [-10, 36], [-5, 44], [0, 45], [5, 43], [10, 45], [15, 40], [20, 40], [25, 38], [28, 41],
    [30, 46], [30, 55], [20, 55], [10, 54], [5, 52], [0, 50], [-5, 48], [-8, 44], [-9, 38]
  ], '#317355');
  // Scandinavia & UK
  drawPolygon([
    [5, 58], [10, 56], [18, 59], [25, 70], [18, 70], [10, 64], [5, 60]
  ], '#317355');
  drawPolygon([
    [-5, 50], [1, 52], [-1, 58], [-5, 58]
  ], '#317355');

  // Australia
  drawPolygon([
    [114, -22], [122, -18], [130, -13], [136, -12], [142, -11], [148, -20], [153, -28], [150, -37],
    [142, -38], [135, -34], [128, -32], [116, -34], [113, -26]
  ], '#2D6A4F');

  // North America
  drawPolygon([
    [-165, 65], [-140, 60], [-130, 55], [-124, 48], [-120, 35], [-110, 30], [-105, 20], [-98, 20],
    [-90, 21], [-82, 25], [-80, 30], [-75, 35], [-70, 42], [-65, 45], [-60, 48], [-65, 55],
    [-75, 60], [-85, 65], [-95, 70], [-120, 72], [-150, 70]
  ], '#2D6A4F');

  // South America
  drawPolygon([
    [-80, 8], [-75, 11], [-62, 10], [-50, 0], [-35, -5], [-37, -12], [-40, -22], [-48, -28],
    [-53, -34], [-65, -54], [-73, -52], [-74, -44], [-71, -30], [-76, -18], [-80, -5], [-80, 5]
  ], '#256046');

  // Antarctica Ice Shelf Fringe (Muted Sage-Ivory)
  drawPolygon([
    [-180, -75], [-120, -78], [-60, -72], [0, -75], [60, -72], [120, -75], [180, -75],
    [180, -90], [-180, -90]
  ], '#D8E6D5');

  // 4. Tamil Nadu Accentuated Glow Spot
  const tnX = toX(78.69);
  const tnY = toY(10.82);
  const tnGlow = ctx.createRadialGradient(tnX, tnY, 2, tnX, tnY, 40);
  tnGlow.addColorStop(0, 'rgba(216, 230, 213, 0.9)');
  tnGlow.addColorStop(0.3, 'rgba(45, 106, 79, 0.6)');
  tnGlow.addColorStop(1, 'rgba(27, 67, 50, 0)');
  ctx.fillStyle = tnGlow;
  ctx.beginPath();
  ctx.arc(tnX, tnY, 40, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL('image/png');
}
