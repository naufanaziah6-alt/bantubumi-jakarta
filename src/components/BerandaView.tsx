import React, { useEffect, useRef } from 'react';
import {
  Camera,
  HeartHandshake,
  MapPin,
  ArrowRight,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { AppTab, DisasterPoint } from '../types';
import { formatRupiah, STATUS_TITIK_INFO } from '../data/jakartaData';
import {
  DisasterIconSvg,
  FieldSceneIllustration,
  JakartaSkylineHero,
  OndelMascot,
} from './JakartaIllustrations';
import { CountUpNumber } from './CountUpNumber';
import { L, attachJakartaLayers } from '../utils/leafletJakarta';

interface BerandaViewProps {
  points: DisasterPoint[];
  totalDonasi: number;
  totalDonatur: number;
  onNavigate: (tab: AppTab) => void;
  onSelectPointOnMap: (pointId: string) => void;
  onDonateToPoint: (pointId: string) => void;
}

export const BerandaView: React.FC<BerandaViewProps> = ({
  points,
  totalDonasi,
  totalDonatur,
  onNavigate,
  onSelectPointOnMap,
  onDonateToPoint,
}) => {
  const miniMapRef = useRef<HTMLDivElement | null>(null);
  const leafletMiniRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const urgentPoints = points.filter((p) => p.status !== 'tertangani');
  const daruratCount = points.filter((p) => p.status === 'darurat').length;

  useEffect(() => {
    if (!miniMapRef.current) return;

    if (!leafletMiniRef.current) {
      const map = L.map(miniMapRef.current, {
        center: [-6.2088, 106.8456],
        zoom: 11,
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        keyboard: false,
        touchZoom: false,
      });

      attachJakartaLayers(map, false);
      markersLayerRef.current = L.layerGroup().addTo(map);
      leafletMiniRef.current = map;
      setTimeout(() => map.invalidateSize(), 180);
    }

    const group = markersLayerRef.current;
    if (!group) return;
    group.clearLayers();

    points.forEach((p) => {
      const color =
        p.status === 'darurat'
          ? '#B30008'
          : p.status === 'butuh_bantuan'
          ? '#F57D44'
          : '#769F13';
      L.circleMarker([p.lat, p.lng], {
        radius: p.status === 'darurat' ? 7 : 5.5,
        color: '#FFF8E0',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.95,
      }).addTo(group);
    });
  }, [points]);

  useEffect(() => {
    const el = miniMapRef.current;
    const ro = el
      ? new ResizeObserver(() => {
          leafletMiniRef.current?.invalidateSize({ animate: false });
        })
      : null;
    if (el && ro) ro.observe(el);

    const onResize = () => {
      leafletMiniRef.current?.invalidateSize();
    };
    window.addEventListener('resize', onResize);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
      if (leafletMiniRef.current) {
        leafletMiniRef.current.remove();
        leafletMiniRef.current = null;
        markersLayerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4 md:pt-7 pb-28 md:pb-14 space-y-7 md:space-y-9">
      {/* Mobile Header (hidden on md+ desktop where sticky header sits) */}
      <div className="flex md:hidden items-center justify-between">
        <div className="flex items-center gap-2.5">
          <OndelMascot size={42} mood="happy" className="shrink-0 -rotate-3" />
          <div>
            <p className="font-display text-lg font-bold text-[#4A1A1F] leading-tight">
              BantuBumi Jakarta
            </p>
            <p className="text-[11px] font-semibold text-[#B30008] mt-0.5">
              Satu Laporan, Sejuta Kepedulian
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('riwayat')}
          className="min-h-[44px] px-3.5 py-2 rounded-full bg-[#FEE08E] text-[#4A1A1F] text-xs font-semibold border border-[#4A1A1F]/15 shadow-sticker active:scale-95 transition-transform whitespace-nowrap"
        >
          Transparansi
        </button>
      </div>

      {/* Desktop 2-Column Hero Split / Mobile Stacked */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* Left Column: Hero Sticker Banner + 3 Distinct Action Cards */}
        <div className="lg:col-span-7 flex flex-col gap-4 justify-between">
          <div className="relative bg-[#FEE08E] rounded-[28px] md:rounded-[32px] border-2 border-[#4A1A1F]/15 overflow-hidden shadow-sticker pt-5 px-5 md:px-7 pb-4">
            {/* Bakery sprinkle accents */}
            <span
              className="absolute top-4 right-7 w-3.5 h-1.5 rounded-full bg-[#B30008] rotate-12"
              aria-hidden="true"
            />
            <span
              className="absolute top-9 right-14 w-2.5 h-2.5 rounded-full bg-[#769F13]/75"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="hidden md:block text-xs font-bold text-[#B30008] mb-1">
                  Satu Laporan, Sejuta Kepedulian
                </p>
                <h1 className="font-display text-[22px] md:text-[30px] leading-[1.14] font-bold text-[#4A1A1F] text-balance max-w-[520px]">
                  Wujudkan Aksi Nyata untuk Masyarakat Terdampak Bencana
                </h1>
                <p className="text-[13px] md:text-[15px] text-[#4A1A1F]/85 mt-1.5 leading-relaxed max-w-[440px]">
                  Yuk, bantu tetangga kita yang lagi kena musibah dari kampung sebelah sampai pulau.
                </p>
              </div>
              <OndelMascot
                size={62}
                mood="happy"
                className="hidden md:block shrink-0 -rotate-3 mt-1"
              />
            </div>

            <JakartaSkylineHero className="w-full h-[128px] md:h-[168px] -mx-1 mt-2" />

            {/* Animated Donation Counter Strip */}
            <div className="mt-2 bg-[#FFF8E0] rounded-[22px] px-4 md:px-5 py-3.5 border border-[#4A1A1F]/12 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] md:text-xs font-medium text-[#4A1A1F]/70">
                  Gotong royong terkumpul sesi ini
                </p>
                <p className="font-display text-[22px] md:text-[28px] font-bold text-[#B30008] leading-tight">
                  <CountUpNumber value={totalDonasi} formatter={formatRupiah} />
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[12px] md:text-sm font-bold text-[#769F13] tabular-nums">
                  {totalDonatur} tetangga
                </p>
                <p className="text-[11px] text-[#4A1A1F]/70">ikut patungan</p>
              </div>
            </div>
          </div>

          {/* 3 Distinct Action Buttons */}
          <div className="grid grid-cols-12 gap-3 items-stretch" aria-label="Aksi cepat warga">
            <button
              type="button"
              onClick={() => onNavigate('lapor')}
              className="col-span-7 md:col-span-6 -rotate-1 hover:rotate-0 active:scale-[0.97] transition-all duration-150 bg-[#B30008] text-[#FFF8E0] rounded-[26px] p-4 md:p-5 text-left shadow-sticker-warm border-2 border-[#4A1A1F]/15 flex flex-col justify-between min-h-[126px]"
            >
              <div className="flex items-center justify-between w-full">
                <span className="w-10 h-10 rounded-2xl bg-[#FFF8E0]/20 flex items-center justify-center">
                  <Camera className="w-5 h-5 text-[#FFF8E0]" />
                </span>
                <span className="text-[11px] font-semibold bg-[#FEE08E] text-[#4A1A1F] px-2.5 py-0.5 rounded-full">
                  Cepat
                </span>
              </div>
              <div className="mt-3">
                <span className="font-display text-lg md:text-xl font-bold block leading-tight">
                  Lapor Bencana
                </span>
                <span className="text-[12px] text-[#FFF8E0]/85 block mt-0.5">
                  Kirim foto & geser titik lokasi
                </span>
              </div>
            </button>

            <div className="col-span-5 md:col-span-6 flex flex-col md:grid md:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('donasi')}
                className="flex-1 rotate-1 hover:rotate-0 active:scale-[0.97] transition-all duration-150 bg-[#F57D44] text-[#FFF8E0] rounded-[22px] p-3 md:p-4 text-left shadow-sticker border-2 border-[#4A1A1F]/12 flex md:flex-col items-center md:items-start md:justify-between gap-2.5 min-h-[56px]"
              >
                <span className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#FFF8E0]/25 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-4 h-4 md:w-5 md:h-5 text-[#FFF8E0]" />
                </span>
                <div className="min-w-0">
                  <span className="font-display text-[15px] md:text-lg font-bold block leading-tight">
                    Donasi
                  </span>
                  <span className="text-[11px] md:text-xs text-[#FFF8E0]/90 block truncate">
                    Uang / barang
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('peta')}
                className="flex-1 -rotate-1 hover:rotate-0 active:scale-[0.97] transition-all duration-150 bg-[#C1D653] text-[#4A1A1F] rounded-[22px] p-3 md:p-4 text-left shadow-sticker-green border-2 border-[#4A1A1F]/15 flex md:flex-col items-center md:items-start md:justify-between gap-2.5 min-h-[56px]"
              >
                <span className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#FFF8E0]/75 flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4 md:w-5 md:h-5 text-[#769F13]" />
                </span>
                <div className="min-w-0">
                  <span className="font-display text-[15px] md:text-lg font-bold block leading-tight">
                    Lihat Peta
                  </span>
                  <span className="text-[11px] md:text-xs text-[#4A1A1F]/80 block truncate">
                    {points.length} titik aktif
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Mini-Map Preview + Neighbor Trust Card */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex-1 bg-[#FFF8E0] rounded-[28px] border-2 border-[#4A1A1F]/12 p-4 shadow-sticker flex flex-col">
            <div className="flex items-end justify-between mb-3">
              <div>
                <h2 className="font-display text-lg md:text-xl font-bold text-[#4A1A1F]">
                  Pantauan Warga Jakarta
                </h2>
                <p className="text-[12px] text-[#4A1A1F]/70">
                  {daruratCount} titik darurat · {points.length} laporan terverifikasi
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('peta')}
                className="min-h-[40px] inline-flex items-center gap-1 text-xs font-bold text-[#B30008] hover:underline whitespace-nowrap"
              >
                Buka peta penuh
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={() => onNavigate('peta')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('peta');
                }
              }}
              aria-label="Buka Peta Bencana Jakarta layar penuh"
              className="relative w-full h-[200px] lg:h-[300px] rounded-[22px] overflow-hidden border-2 border-[#4A1A1F]/15 cursor-pointer group active:scale-[0.99] transition-transform"
            >
              <div ref={miniMapRef} className="w-full h-full bantubumi-map pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A1A1F]/45 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                <span className="bg-[#FFF8E0]/95 text-[#4A1A1F] text-[11px] font-semibold px-3 py-1.5 rounded-full border border-[#4A1A1F]/15 inline-flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#B30008] shrink-0" />
                  <span className="truncate">Jakpus · Jakut · Jakbar · Jaksel · Jaktim · Pulau</span>
                </span>
                <span className="bg-[#B30008] text-[#FFF8E0] text-[11px] font-bold px-3.5 py-1.5 rounded-full shadow-sm whitespace-nowrap shrink-0">
                  Cek Titik
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#C1D653]/35 border-2 border-[#769F13]/30 rounded-[24px] p-4 flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-[#769F13] text-[#FFF8E0] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] md:text-sm font-bold text-[#4A1A1F]">
                Semua bantuan tercatat terbuka
              </p>
              <p className="text-[12px] text-[#4A1A1F]/80">
                Cek foto penyaluran & status posko RW kapan saja.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('riwayat')}
              aria-label="Buka riwayat transparansi"
              className="min-w-[44px] min-h-[44px] rounded-2xl bg-[#FFF8E0] border border-[#4A1A1F]/15 flex items-center justify-center text-[#769F13] hover:bg-[#FEE08E] active:scale-95 transition-all"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Urgent Campaigns: Swipeable Strip on Mobile, Asymmetric Editorial Grid on Laptop */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-3.5 gap-1">
          <div>
            <h2 className="font-display text-xl md:text-2xl font-bold text-[#4A1A1F]">
              Butuh Uluran Tangan Segera
            </h2>
            <p className="text-[12px] md:text-[13px] text-[#4A1A1F]/70">
              Pilih titik posko terdekat atau paling mendesak untuk dibantu hari ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('donasi')}
            className="text-xs font-bold text-[#B30008] hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
          >
            Lihat semua kampanye
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible no-scrollbar pb-2 snap-x snap-mandatory">
          {urgentPoints.map((point, index) => {
            const pct = Math.min(
              100,
              Math.round((point.terkumpulDana / point.targetDana) * 100)
            );
            const statusCfg = STATUS_TITIK_INFO[point.status];
            const tiltClass = index % 2 === 0 ? 'rotate-[0.4deg]' : '-rotate-[0.4deg]';
            const isLeadDesktop = index === 0;

            return (
              <article
                key={point.id}
                className={`snap-start shrink-0 w-[280px] md:w-auto bg-[#FFF8E0] rounded-[26px] border-2 border-[#4A1A1F]/12 p-4 md:p-5 shadow-sticker flex flex-col justify-between transition-transform hover:rotate-0 ${tiltClass} ${
                  isLeadDesktop ? 'lg:col-span-2 lg:flex-row lg:gap-5' : ''
                }`}
              >
                {isLeadDesktop && (
                  <div className="hidden lg:block lg:w-[240px] shrink-0">
                    {point.fotoUrl ? (
                      <img
                        src={point.fotoUrl}
                        alt={point.judul}
                        referrerPolicy="no-referrer"
                        className="w-full h-full min-h-[180px] object-cover rounded-2xl border border-[#4A1A1F]/15"
                      />
                    ) : (
                      <FieldSceneIllustration
                        sceneKey={point.sceneKey}
                        className="w-full h-full min-h-[180px]"
                      />
                    )}
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start gap-3">
                      <DisasterIconSvg jenis={point.jenis} size={46} className="shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div
                          className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1"
                          style={{ backgroundColor: statusCfg.bg, color: statusCfg.text }}
                        >
                          <AlertTriangle className="w-3 h-3" />
                          <span>{statusCfg.label}</span>
                        </div>
                        <h3 className="font-display text-[16px] md:text-[18px] font-bold text-[#4A1A1F] leading-snug line-clamp-2">
                          {point.judul}
                        </h3>
                      </div>
                    </div>

                    <p className="text-[12px] text-[#4A1A1F]/75 mt-2 truncate">
                      {point.lokasi} · {point.waktu} · {point.terdampakKK} KK
                    </p>

                    <p className="text-[12px] md:text-[13px] text-[#4A1A1F]/90 mt-2 line-clamp-2 leading-relaxed">
                      Butuh: {point.kebutuhan.map((k) => k.nama.toLowerCase()).join(', ')}.
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] md:text-xs mb-1">
                      <span className="font-bold text-[#4A1A1F] tabular-nums">
                        {formatRupiah(point.terkumpulDana)}
                      </span>
                      <span className="text-[#4A1A1F]/70 inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3 h-3 text-[#F57D44]" />
                        {point.sisaHari} hari lagi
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

                    <div className="grid grid-cols-2 gap-2.5 mt-3">
                      <button
                        type="button"
                        onClick={() => onSelectPointOnMap(point.id)}
                        className="min-h-[42px] rounded-2xl border border-[#4A1A1F]/20 bg-[#FEE08E]/50 text-[#4A1A1F] text-xs font-semibold hover:bg-[#FEE08E] active:scale-95 transition-all"
                      >
                        Lihat di Peta
                      </button>
                      <button
                        type="button"
                        onClick={() => onDonateToPoint(point.id)}
                        className="min-h-[42px] rounded-2xl bg-[#B30008] text-[#FFF8E0] text-xs font-bold hover:bg-[#960007] active:scale-95 transition-all"
                      >
                        Bantu Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
