import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Crosshair,
  Plus,
  Minus,
  X,
  AlertTriangle,
  CheckCircle2,
  HeartHandshake,
  Users,
  Clock,
  MapPin,
  Layers,
  ClipboardList,
} from 'lucide-react';
import {
  DisasterPoint,
  JenisBencana,
  WilayahJakarta,
} from '../types';
import {
  JENIS_BENCANA_INFO,
  STATUS_TITIK_INFO,
  WILAYAH_LIST,
  formatRupiah,
} from '../data/jakartaData';
import {
  DisasterIconSvg,
  FieldSceneIllustration,
} from './JakartaIllustrations';
import { L, attachJakartaLayers } from '../utils/leafletJakarta';

interface PetaViewProps {
  points: DisasterPoint[];
  selectedPointId: string | null;
  focusPointId: string | null;
  onSelectPoint: (id: string | null) => void;
  onClearFocus: () => void;
  onDonateToPoint: (pointId: string) => void;
  onGoToRiwayat: () => void;
  isActive: boolean;
}

type LayerMode = 'semua' | 'darurat' | 'tertangani';

function getMarkerSvgHtml(jenis: JenisBencana): string {
  switch (jenis) {
    case 'banjir':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 15c2.5-2 5 2 7.5 0s5 2 7.5 0 3.5 1.5 3.5 1.5"/><path d="M3 19c2.5-2 5 2 7.5 0s5 2 7.5 0 3.5 1.5 3.5 1.5"/><path d="M6 11l6-5 6 5"/></svg>`;
    case 'rob':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 14c3-3 6 3 9 0s6 3 9 0"/><path d="M2 19c3-3 6 3 9 0s6 3 9 0"/><path d="M7 10V6l5-3 5 3v4"/></svg>`;
    case 'kebakaran':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.5 4 6 6.5 6 11a6 6 0 1 1-12 0c0-3 1.8-5.5 3.8-7.2 0 2 1.2 3.2 2.2 3.2-.5-2.5 0-4.8 0-7Z"/></svg>`;
    case 'pohon_tumbang':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 19h16"/><path d="M6 16l10-7"/><circle cx="16" cy="8" r="4"/></svg>`;
    case 'longsor':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19V7l7 2 5 7 6 3H3Z"/></svg>`;
    case 'gempa':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>`;
  }
}

export const PetaView: React.FC<PetaViewProps> = ({
  points,
  selectedPointId,
  focusPointId,
  onSelectPoint,
  onClearFocus,
  onDonateToPoint,
  onGoToRiwayat,
  isActive,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);

  const [wilayahFilter, setWilayahFilter] = useState<'Semua' | WilayahJakarta>('Semua');
  const [jenisFilter, setJenisFilter] = useState<'semua' | JenisBencana>('semua');
  const [layerMode, setLayerMode] = useState<LayerMode>('semua');
  const [locToast, setLocToast] = useState<string | null>(null);

  const filteredPoints = useMemo(() => {
    return points.filter((p) => {
      if (wilayahFilter !== 'Semua' && p.wilayah !== wilayahFilter) return false;
      if (jenisFilter !== 'semua' && p.jenis !== jenisFilter) return false;
      if (layerMode === 'darurat' && p.status === 'tertangani') return false;
      if (layerMode === 'tertangani' && p.status !== 'tertangani') return false;
      return true;
    });
  }, [points, wilayahFilter, jenisFilter, layerMode]);

  const selectedPoint = useMemo(
    () => points.find((p) => p.id === selectedPointId) || null,
    [points, selectedPointId]
  );

  // Initialize Leaflet map on real, visible container + ResizeObserver
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const jakartaBounds = L.latLngBounds(
      L.latLng(-6.52, 106.34),
      L.latLng(-5.5, 107.12)
    );

    const map = L.map(container, {
      center: [-6.2088, 106.8456],
      zoom: 11,
      minZoom: 10,
      maxZoom: 17,
      maxBounds: jakartaBounds,
      maxBoundsViscosity: 0.8,
      zoomControl: false,
      attributionControl: true,
    });

    attachJakartaLayers(map, true);

    map.attributionControl.setPrefix(false);
    map.attributionControl.setPosition('bottomleft');

    const layerGroup = L.layerGroup().addTo(map);
    markersLayerRef.current = layerGroup;
    mapRef.current = map;

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(container);

    const t1 = setTimeout(() => map.invalidateSize(), 100);
    const t2 = setTimeout(() => map.invalidateSize(), 350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      userMarkerRef.current = null;
    };
  }, []);

  // Render markers cleanly
  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    filteredPoints.forEach((p) => {
      const statusCfg = STATUS_TITIK_INFO[p.status];
      const isSelected = p.id === selectedPointId;
      const shouldPulse = p.status !== 'tertangani';
      const dropClass = p.isNew ? 'bb-marker-drop' : '';
      const textColor = p.status === 'tertangani' ? '#4A1A1F' : '#FFF8E0';

      const iconHtml = `
        <div class="relative flex items-center justify-center w-11 h-11 ${dropClass}">
          ${
            shouldPulse
              ? `<span class="bb-marker-pulse absolute inset-0 rounded-full" style="background:${statusCfg.ring};"></span>`
              : ''
          }
          <span
            class="relative flex items-center justify-center w-9 h-9 rounded-full border-2 border-[#FFF8E0] transition-transform ${
              isSelected ? 'scale-125 ring-4 ring-[#FEE08E]' : ''
            }"
            style="background:${statusCfg.bg}; color:${textColor}; box-shadow:0 4px 12px rgba(74,26,31,0.28);"
          >
            ${getMarkerSvgHtml(p.jenis)}
          </span>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'bg-transparent border-none',
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      });

      const marker = L.marker([p.lat, p.lng], { icon: customIcon });
      marker.on('click', () => {
        onSelectPoint(p.id);
        map.flyTo([p.lat, p.lng], Math.max(map.getZoom(), 13), {
          duration: 0.65,
        });
      });
      marker.addTo(layerGroup);
    });
  }, [filteredPoints, selectedPointId, onSelectPoint]);

  // Handle focus/flyTo when jumping from Beranda or newly validated report
  useEffect(() => {
    if (!isActive || !focusPointId || !mapRef.current) return;
    const target = points.find((p) => p.id === focusPointId);
    if (target) {
      setWilayahFilter('Semua');
      setJenisFilter('semua');
      setLayerMode('semua');
      const t = setTimeout(() => {
        mapRef.current?.invalidateSize();
        mapRef.current?.flyTo([target.lat, target.lng], 14, {
          duration: 1.0,
        });
        onSelectPoint(target.id);
        onClearFocus();
      }, 220);
      return () => clearTimeout(t);
    }
  }, [isActive, focusPointId, points, onSelectPoint, onClearFocus]);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();

  const handleResetView = () => {
    mapRef.current?.flyTo([-6.2088, 106.8456], 11, { duration: 0.7 });
  };

  const handleLocateMe = () => {
    const map = mapRef.current;
    if (!map) return;

    const simLat = -6.1925;
    const simLng = 106.8295;

    if (userMarkerRef.current) {
      map.removeLayer(userMarkerRef.current);
    }

    const userIcon = L.divIcon({
      html: `
        <div class="relative flex items-center justify-center w-9 h-9">
          <span class="bb-user-pulse absolute inset-0 rounded-full bg-[#769F13]/40"></span>
          <span class="relative w-4 h-4 rounded-full bg-[#769F13] border-[2.5px] border-[#FFF8E0] shadow-md"></span>
        </div>
      `,
      className: 'bg-transparent border-none',
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    userMarkerRef.current = L.marker([simLat, simLng], { icon: userIcon }).addTo(map);
    map.flyTo([simLat, simLng], 13, { duration: 0.9 });
    setLocToast('Lokasimu sekitar Menteng, Jakarta Pusat');
    setTimeout(() => setLocToast(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-6 pt-3 md:pt-5 pb-24 md:pb-6 space-y-3">
      {/* Clean Filter & Title Bar OUTSIDE Map Area (Zero Obstruction!) */}
      <div className="bg-[#FFF8E0] rounded-[24px] border-2 border-[#4A1A1F]/12 p-3.5 md:p-4 shadow-sticker space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h1 className="font-display text-lg md:text-2xl font-bold text-[#4A1A1F] leading-tight">
              Peta Bencana Jakarta
            </h1>
            <p className="text-[11px] md:text-xs text-[#4A1A1F]/70">
              {filteredPoints.length} titik aktif · Klik penanda untuk lihat kebutuhan & donasi
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetView}
              className="min-h-[38px] px-3 py-1.5 rounded-full bg-[#FFF8E0] text-[#4A1A1F] text-[11px] font-semibold border border-[#4A1A1F]/15 hover:bg-[#FEE08E]/50 active:scale-95 transition-all whitespace-nowrap"
            >
              Reset Jakarta
            </button>
            <button
              type="button"
              onClick={() =>
                setLayerMode((prev) =>
                  prev === 'semua'
                    ? 'darurat'
                    : prev === 'darurat'
                    ? 'tertangani'
                    : 'semua'
                )
              }
              className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#FEE08E] text-[#4A1A1F] text-[11px] font-bold border border-[#4A1A1F]/15 inline-flex items-center gap-1.5 active:scale-95 transition-transform whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 text-[#B30008]" />
              <span>
                {layerMode === 'semua'
                  ? 'Semua Status'
                  : layerMode === 'darurat'
                  ? 'Hanya Darurat'
                  : 'Sudah Tertangani'}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Single-Row Scrollable Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1 border-t border-[#4A1A1F]/10">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {(['Semua', ...WILAYAH_LIST] as const).map((w) => {
              const active = wilayahFilter === w;
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWilayahFilter(w)}
                  className={`min-h-[32px] px-3 rounded-full text-[11px] font-bold border transition-all whitespace-nowrap shrink-0 active:scale-95 ${
                    active
                      ? 'bg-[#B30008] text-[#FFF8E0] border-[#4A1A1F]/20'
                      : 'bg-[#FFF8E0] text-[#4A1A1F] border-[#4A1A1F]/15 hover:bg-[#FEE08E]/50'
                  }`}
                >
                  {w}
                </button>
              );
            })}
          </div>

          <span className="hidden sm:block text-[#4A1A1F]/25">|</span>

          <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            <button
              type="button"
              onClick={() => setJenisFilter('semua')}
              className={`min-h-[32px] px-2.5 rounded-full text-[11px] font-semibold border transition-all whitespace-nowrap shrink-0 ${
                jenisFilter === 'semua'
                  ? 'bg-[#4A1A1F] text-[#FEE08E] border-[#4A1A1F]'
                  : 'bg-[#FFF8E0] text-[#4A1A1F]/80 border-[#4A1A1F]/15 hover:bg-[#FEE08E]/50'
              }`}
            >
              Semua Jenis
            </button>
            {(Object.keys(JENIS_BENCANA_INFO) as JenisBencana[]).map((j) => {
              const active = jenisFilter === j;
              return (
                <button
                  key={j}
                  type="button"
                  onClick={() => setJenisFilter(j)}
                  className={`min-h-[32px] px-2.5 rounded-full text-[11px] font-semibold border transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#F57D44] text-[#FFF8E0] border-[#4A1A1F]/20'
                      : 'bg-[#FFF8E0] text-[#4A1A1F]/80 border-[#4A1A1F]/15 hover:bg-[#FEE08E]/50'
                  }`}
                >
                  {JENIS_BENCANA_INFO[j].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Map + Desktop Side Detail Split */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch">
        {/* Map Box with Explicit Height (prevents flex-1 0px collapse in flex-col) */}
        <div className="relative w-full lg:flex-1 h-[460px] min-h-[460px] sm:h-[520px] sm:min-h-[520px] lg:h-[calc(100dvh-235px)] lg:min-h-[520px] rounded-[28px] border-2 border-[#4A1A1F]/15 shadow-sticker overflow-hidden bg-[#DFECBE]">
          <div
            ref={mapContainerRef}
            className="w-full h-full bantubumi-map z-0"
            style={{ width: '100%', height: '100%' }}
          />

          {/* Simulated Location Toast */}
          {locToast && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[650] bg-[#769F13] text-[#FFF8E0] text-xs font-semibold px-3.5 py-2 rounded-full shadow-sticker whitespace-nowrap">
              {locToast}
            </div>
          )}

          {/* Compact Legend Pill (Top-Left inside map) */}
          <div className="absolute top-3 left-3 z-[600] bg-[#FFF8E0]/95 backdrop-blur-sm border border-[#4A1A1F]/15 rounded-full px-3 py-1.5 shadow-sm flex items-center gap-3 text-[10px] font-semibold text-[#4A1A1F]">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B30008]" />
              Darurat
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F57D44]" />
              Butuh Bantuan
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C1D653] border border-[#769F13]" />
              Tertangani
            </span>
          </div>

          {/* Custom Pill Zoom Controls & My Location */}
          <div className="absolute right-3 bottom-4 z-[600] flex flex-col gap-2">
            <button
              type="button"
              onClick={handleLocateMe}
              aria-label="Lokasi saya"
              title="Lokasi saya"
              className="w-11 h-11 rounded-full bg-[#FFF8E0] border-2 border-[#4A1A1F]/15 shadow-sticker flex items-center justify-center text-[#769F13] hover:bg-[#FEE08E] active:scale-90 transition-all"
            >
              <Crosshair className="w-5 h-5" />
            </button>
            <div className="bg-[#FFF8E0] border-2 border-[#4A1A1F]/15 rounded-full shadow-sticker flex flex-col overflow-hidden">
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Perbesar peta"
                className="w-11 h-10 flex items-center justify-center text-[#4A1A1F] hover:bg-[#FEE08E]/50 active:scale-90 transition-all border-b border-[#4A1A1F]/10"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Perkecil peta"
                className="w-11 h-10 flex items-center justify-center text-[#4A1A1F] hover:bg-[#FEE08E]/50 active:scale-90 transition-all"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Slide-Up Bottom Sheet (hidden on lg+ desktop where clean side column displays) */}
          {selectedPoint && (
            <div className="lg:hidden absolute inset-x-0 bottom-0 z-[950] bg-[#FFF8E0] rounded-t-[28px] border-t-2 border-x-2 border-[#4A1A1F]/15 shadow-sticker-warm max-h-[82%] flex flex-col animate-[slideUp_0.25s_ease-out]">
              <div className="flex items-center justify-between px-4 pt-3 pb-1 shrink-0">
                <div className="w-9" />
                <div className="w-11 h-1.5 rounded-full bg-[#4A1A1F]/20" />
                <button
                  type="button"
                  onClick={() => onSelectPoint(null)}
                  aria-label="Tutup detail titik"
                  className="w-9 h-9 rounded-full bg-[#FEE08E]/70 flex items-center justify-center text-[#4A1A1F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <PointDetailBody
                point={selectedPoint}
                onDonateToPoint={onDonateToPoint}
                onGoToRiwayat={onGoToRiwayat}
              />
            </div>
          )}
        </div>

        {/* Desktop Clean Side Panel (when a marker is clicked, or quick point picker if none selected) */}
        <aside className="hidden lg:flex lg:w-[385px] shrink-0 bg-[#FFF8E0] rounded-[28px] border-2 border-[#4A1A1F]/15 shadow-sticker overflow-hidden flex-col lg:h-[calc(100dvh-235px)] lg:min-h-[520px]">
          {selectedPoint ? (
            <>
              <div className="flex items-center justify-between px-4 pt-3.5 pb-2 border-b border-[#4A1A1F]/10 shrink-0">
                <span className="text-xs font-bold text-[#B30008]">
                  Detail Posko Terpilih
                </span>
                <button
                  type="button"
                  onClick={() => onSelectPoint(null)}
                  aria-label="Tutup detail titik"
                  className="w-8 h-8 rounded-full bg-[#FEE08E]/70 flex items-center justify-center text-[#4A1A1F] hover:bg-[#FEE08E]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <PointDetailBody
                point={selectedPoint}
                onDonateToPoint={onDonateToPoint}
                onGoToRiwayat={onGoToRiwayat}
              />
            </>
          ) : (
            <div className="flex flex-col h-full">
              <div className="px-4 pt-4 pb-3 border-b border-[#4A1A1F]/10">
                <h2 className="font-display text-lg font-bold text-[#4A1A1F]">
                  Daftar Titik ({filteredPoints.length})
                </h2>
                <p className="text-xs text-[#4A1A1F]/70">
                  Klik salah satu titik di peta atau pilih langsung dari daftar di bawah.
                </p>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                {filteredPoints.map((p) => {
                  const statusCfg = STATUS_TITIK_INFO[p.status];
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectPoint(p.id);
                        mapRef.current?.flyTo([p.lat, p.lng], 14, { duration: 0.7 });
                      }}
                      className="w-full text-left p-3 rounded-2xl border border-[#4A1A1F]/12 bg-[#FFF8E0] hover:bg-[#FEE08E]/40 hover:border-[#F57D44] transition-all flex items-start gap-3"
                    >
                      <DisasterIconSvg jenis={p.jenis} size={38} className="shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: statusCfg.bg, color: statusCfg.text }}
                          >
                            {statusCfg.label}
                          </span>
                          <span className="text-[10px] text-[#4A1A1F]/65">{p.wilayah}</span>
                        </div>
                        <p className="font-display text-sm font-bold text-[#4A1A1F] mt-1 truncate">
                          {p.judul}
                        </p>
                        <p className="text-[11px] text-[#4A1A1F]/70 truncate">
                          {p.lokasi} · {p.terdampakKK} KK
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

const PointDetailBody: React.FC<{
  point: DisasterPoint;
  onDonateToPoint: (id: string) => void;
  onGoToRiwayat: () => void;
}> = ({ point, onDonateToPoint, onGoToRiwayat }) => {
  return (
    <div className="overflow-y-auto px-4 pb-5 pt-3 space-y-3.5 flex-1">
      {point.fotoUrl ? (
        <div className="relative h-[126px] rounded-2xl overflow-hidden border border-[#4A1A1F]/15">
          <img
            src={point.fotoUrl}
            alt={point.judul}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <FieldSceneIllustration sceneKey={point.sceneKey} className="h-[116px]" />
      )}

      <div className="flex items-start gap-3">
        <DisasterIconSvg jenis={point.jenis} size={46} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: STATUS_TITIK_INFO[point.status].bg,
                color: STATUS_TITIK_INFO[point.status].text,
              }}
            >
              {point.status === 'tertangani' ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <AlertTriangle className="w-3 h-3" />
              )}
              <span>{STATUS_TITIK_INFO[point.status].label}</span>
            </span>
            <span className="text-[11px] text-[#4A1A1F]/70 inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {point.waktu}
            </span>
          </div>
          <h2 className="font-display text-lg font-bold text-[#4A1A1F] leading-snug">
            {point.judul}
          </h2>
          <p className="text-[12px] text-[#4A1A1F]/75 flex items-center gap-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#B30008] shrink-0" />
            <span className="truncate">{point.lokasi}</span>
          </p>
        </div>
      </div>

      <p className="text-[13px] text-[#4A1A1F]/90 leading-relaxed">{point.deskripsi}</p>

      <div className="flex items-center justify-between text-[12px] text-[#4A1A1F]/75 border-y border-[#4A1A1F]/10 py-2">
        <span className="inline-flex items-center gap-1 font-medium">
          <Users className="w-3.5 h-3.5 text-[#F57D44]" />
          {point.terdampakKK} KK terdampak
        </span>
        <span className="truncate max-w-[180px]">Pelapor: {point.pelapor}</span>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display text-[15px] font-bold text-[#4A1A1F]">
            Kebutuhan di Posko
          </h3>
          <span className="text-[11px] font-bold text-[#B30008] tabular-nums">
            {formatRupiah(point.terkumpulDana)} / {formatRupiah(point.targetDana)}
          </span>
        </div>
        <div className="space-y-2.5">
          {point.kebutuhan.map((item) => {
            const pct = Math.min(100, Math.round((item.terkumpul / item.target) * 100));
            return (
              <div key={item.id}>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-semibold text-[#4A1A1F]">{item.nama}</span>
                  <span className="text-[#4A1A1F]/75 tabular-nums">
                    {item.terkumpul} / {item.target} {item.satuan} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full bg-[#FEE08E]/60 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${pct}%`,
                      background: 'linear-gradient(90deg, #F57D44 0%, #C1D653 100%)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex gap-2.5 pt-1">
        <button
          type="button"
          onClick={onGoToRiwayat}
          className="min-h-[48px] px-4 rounded-2xl bg-[#FEE08E] text-[#4A1A1F] text-xs font-bold border border-[#4A1A1F]/15 inline-flex items-center justify-center gap-1.5 active:scale-95 transition-transform shrink-0"
        >
          <ClipboardList className="w-4 h-4" />
          <span>Riwayat</span>
        </button>
        <button
          type="button"
          onClick={() => onDonateToPoint(point.id)}
          className="flex-1 min-h-[48px] rounded-2xl bg-[#B30008] text-[#FFF8E0] text-sm font-bold shadow-sticker-warm inline-flex items-center justify-center gap-2 hover:bg-[#960007] active:scale-[0.98] transition-all"
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Donasi untuk titik ini</span>
        </button>
      </div>
    </div>
  );
};
