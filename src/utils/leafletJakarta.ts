import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export { L };

const TILE_PROVIDERS = [
  {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
  },
  {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    subdomains: 'abc',
  },
  {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri & OpenStreetMap',
    subdomains: '',
  },
];

/**
 * Attaches a built-in warm Jakarta vector backdrop (sea, landmass, Kepulauan Seribu,
 * Ciliwung & Angke rivers, main arterial loops) PLUS resilient raster tile layers
 * with automatic fallback so the map is never blank even if a CDN/tile host fails.
 */
export function attachJakartaLayers(map: L.Map, showAttribution = true): void {
  // 1. Built-in Jakarta geographic backdrop (always renders immediately)
  const backdropGroup = L.layerGroup().addTo(map);

  // Java Sea / Teluk Jakarta water polygon (north of Jakarta coast)
  L.polygon(
    [
      [-5.45, 106.25],
      [-5.45, 107.2],
      [-6.12, 107.2],
      [-6.09, 106.97],
      [-6.11, 106.88],
      [-6.115, 106.81],
      [-6.1, 106.75],
      [-6.06, 106.66],
      [-6.02, 106.25],
    ],
    {
      stroke: false,
      fillColor: '#CDE4D8',
      fillOpacity: 0.75,
      interactive: false,
    }
  ).addTo(backdropGroup);

  // DKI Jakarta mainland silhouette
  L.polygon(
    [
      [-6.1, 106.68],
      [-6.105, 106.78],
      [-6.115, 106.84],
      [-6.095, 106.95],
      [-6.18, 106.97],
      [-6.32, 106.94],
      [-6.37, 106.82],
      [-6.34, 106.73],
      [-6.22, 106.69],
    ],
    {
      color: '#769F13',
      weight: 1.5,
      opacity: 0.35,
      fillColor: '#FFF8E0',
      fillOpacity: 0.9,
      interactive: false,
    }
  ).addTo(backdropGroup);

  // Kepulauan Seribu islands (Pulau Pramuka, Tidung, Pari)
  const islands: [number, number, number][] = [
    [-5.745, 106.615, 1100],
    [-5.798, 106.498, 1200],
    [-5.858, 106.616, 1000],
    [-5.955, 106.705, 900],
  ];
  islands.forEach(([ilat, ilng, radius]) => {
    L.circle([ilat, ilng], {
      radius,
      color: '#769F13',
      weight: 1.5,
      fillColor: '#FEE08E',
      fillOpacity: 0.9,
      interactive: false,
    }).addTo(backdropGroup);
  });

  // Kali Ciliwung path
  L.polyline(
    [
      [-6.36, 106.842],
      [-6.29, 106.854],
      [-6.238, 106.866],
      [-6.225, 106.864],
      [-6.2, 106.848],
      [-6.165, 106.834],
      [-6.12, 106.815],
    ],
    {
      color: '#5B9BD5',
      weight: 3,
      opacity: 0.55,
      interactive: false,
    }
  ).addTo(backdropGroup);

  // Kali Angke path
  L.polyline(
    [
      [-6.24, 106.71],
      [-6.18, 106.73],
      [-6.15, 106.736],
      [-6.115, 106.765],
    ],
    {
      color: '#5B9BD5',
      weight: 2.5,
      opacity: 0.5,
      interactive: false,
    }
  ).addTo(backdropGroup);

  // Major Jakarta inner ring road
  L.polyline(
    [
      [-6.145, 106.785],
      [-6.145, 106.885],
      [-6.245, 106.875],
      [-6.245, 106.795],
      [-6.145, 106.785],
    ],
    {
      color: '#F57D44',
      weight: 2,
      dashArray: '5 5',
      opacity: 0.45,
      interactive: false,
    }
  ).addTo(backdropGroup);

  // 2. Real interactive raster tiles with automatic provider fallback
  let providerIdx = 0;
  let errorCount = 0;
  let activeTileLayer: L.TileLayer | null = null;

  const mountProvider = (idx: number) => {
    if (activeTileLayer) {
      map.removeLayer(activeTileLayer);
    }
    const cfg = TILE_PROVIDERS[idx];
    if (!cfg) return;

    errorCount = 0;
    const layer = L.tileLayer(cfg.url, {
      attribution: showAttribution ? cfg.attribution : '',
      subdomains: cfg.subdomains || undefined,
      maxZoom: 18,
    });

    layer.on('tileerror', () => {
      errorCount += 1;
      if (errorCount >= 3 && providerIdx < TILE_PROVIDERS.length - 1) {
        providerIdx += 1;
        mountProvider(providerIdx);
      }
    });

    layer.addTo(map);
    activeTileLayer = layer;
  };

  mountProvider(0);
}
