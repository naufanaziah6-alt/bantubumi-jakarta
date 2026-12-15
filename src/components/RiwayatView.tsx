import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Truck,
  MapPin,
  HeartHandshake,
  FileCheck2,
} from 'lucide-react';
import { DistributionStatus, DonationRecord } from '../types';
import { formatRupiah } from '../data/jakartaData';
import { FieldSceneIllustration } from './JakartaIllustrations';
import { CountUpNumber } from './CountUpNumber';
import { L, attachJakartaLayers } from '../utils/leafletJakarta';

interface RiwayatViewProps {
  donations: DonationRecord[];
  totalDonasi: number;
  totalPointsCount: number;
  onAdvanceStatus: (donationId: string) => void;
  onDonateAgain: () => void;
  isActive: boolean;
}

const STATUS_STEPS: DistributionStatus[] = ['Diterima', 'Diproses', 'Tersalurkan'];

export const RiwayatView: React.FC<RiwayatViewProps> = ({
  donations,
  totalDonasi,
  totalPointsCount,
  onAdvanceStatus,
  onDonateAgain,
  isActive,
}) => {
  const [selectedRecordId, setSelectedRecordId] = useState<string>(
    donations[0]?.id || ''
  );
  const miniMapRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<any>(null);

  const selectedRecord =
    donations.find((d) => d.id === selectedRecordId) || donations[0];

  useEffect(() => {
    if (donations[0] && !donations.some((d) => d.id === selectedRecordId)) {
      setSelectedRecordId(donations[0].id);
    }
  }, [donations, selectedRecordId]);

  useEffect(() => {
    if (!miniMapRef.current) return;

    if (!mapRef.current) {
      const map = L.map(miniMapRef.current, {
        center: [selectedRecord?.lat || -6.2088, selectedRecord?.lng || 106.8456],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      });

      attachJakartaLayers(map, false);

      markersRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;

      const ro = new ResizeObserver(() => map.invalidateSize({ animate: false }));
      ro.observe(miniMapRef.current);
      setTimeout(() => map.invalidateSize(), 180);

      return () => {
        ro.disconnect();
        map.remove();
        mapRef.current = null;
        markersRef.current = null;
      };
    }
  }, []);

  useEffect(() => {
    if (isActive && mapRef.current) {
      setTimeout(() => mapRef.current?.invalidateSize(), 150);
    }
  }, [isActive]);

  useEffect(() => {
    const map = mapRef.current;
    const group = markersRef.current;
    if (!map || !group) return;

    group.clearLayers();
    donations.forEach((d) => {
      const isSelected = d.id === selectedRecord?.id;
      const color =
        d.status === 'Tersalurkan'
          ? '#769F13'
          : d.status === 'Diproses'
          ? '#F57D44'
          : '#B30008';

      const icon = L.divIcon({
        html: `
          <span class="block rounded-full border-2 border-[#FFF8E0] shadow-md transition-transform ${
            isSelected ? 'w-5 h-5 scale-125 ring-4 ring-[#FEE08E]' : 'w-3.5 h-3.5'
          }" style="background:${color};"></span>
        `,
        className: 'bg-transparent border-none',
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      L.marker([d.lat, d.lng], { icon })
        .on('click', () => setSelectedRecordId(d.id))
        .addTo(group);
    });

    if (selectedRecord) {
      map.flyTo([selectedRecord.lat, selectedRecord.lng], 13, { duration: 0.7 });
    }
  }, [donations, selectedRecord]);

  const tersalurkanCount = donations.filter((d) => d.status === 'Tersalurkan').length;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-4 md:pt-7 pb-28 md:pb-14 space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-[#4A1A1F]">
          Riwayat & Transparansi
        </h1>
        <p className="text-[12px] md:text-sm text-[#4A1A1F]/75">
          Jejak nyata gotong royong warga dari diterima hingga sampai ke tangan tetangga.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Column on Laptop: Summary + Interactive Distribution Mini-Map */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="bg-[#FEE08E] rounded-[28px] border-2 border-[#4A1A1F]/15 p-5 shadow-sticker -rotate-[0.4deg]">
            <p className="text-[11px] font-semibold text-[#4A1A1F]/75">
              Total Donasi Tercatat Sesi Ini
            </p>
            <p className="font-display text-[26px] md:text-[30px] font-bold text-[#B30008] mt-0.5">
              <CountUpNumber value={totalDonasi} formatter={formatRupiah} />
            </p>
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#4A1A1F]/12 text-center">
              <div>
                <p className="font-display text-lg font-bold text-[#4A1A1F] tabular-nums">
                  {donations.length}
                </p>
                <p className="text-[10px] font-semibold text-[#4A1A1F]/70">Kiriman</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#769F13] tabular-nums">
                  {tersalurkanCount}
                </p>
                <p className="text-[10px] font-semibold text-[#4A1A1F]/70">Tersalurkan</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#F57D44] tabular-nums">
                  {totalPointsCount}
                </p>
                <p className="text-[10px] font-semibold text-[#4A1A1F]/70">Titik Jakarta</p>
              </div>
            </div>
          </div>

          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[17px] font-bold text-[#4A1A1F]">
                Lokasi Penyaluran Bantuan
              </h2>
              {selectedRecord && (
                <span className="text-[11px] font-semibold text-[#769F13]">
                  {selectedRecord.wilayah}
                </span>
              )}
            </div>
            <div className="bg-[#FFF8E0] rounded-[24px] border-2 border-[#4A1A1F]/15 overflow-hidden shadow-sticker">
              <div className="h-[160px] lg:h-[260px] w-full">
                <div ref={miniMapRef} className="w-full h-full bantubumi-map" />
              </div>
              {selectedRecord && (
                <div className="px-4 py-3 border-t border-[#4A1A1F]/10 flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#4A1A1F] truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#B30008] shrink-0" />
                    <span className="truncate">{selectedRecord.lokasi}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#769F13] shrink-0">
                    {selectedRecord.status}
                  </span>
                </div>
              )}
            </div>
          </section>

          <button
            type="button"
            onClick={onDonateAgain}
            className="w-full min-h-[48px] rounded-full bg-[#B30008] text-[#FFF8E0] font-bold text-sm shadow-sticker-warm inline-flex items-center justify-center gap-2 hover:bg-[#960007] active:scale-[0.98] transition-all"
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Ikut Donasi Lagi untuk Tetangga</span>
          </button>
        </div>

        {/* Right Column on Laptop: Vertical Timeline */}
        <section className="lg:col-span-7 space-y-3">
          <h2 className="font-display text-[17px] md:text-xl font-bold text-[#4A1A1F]">
            Linimasa Donasi Warga
          </h2>

          <div className="relative pl-5 space-y-4">
            <div
              className="absolute left-[9px] top-2 bottom-4 w-[2px] bg-[#4A1A1F]/15 rounded-full"
              aria-hidden="true"
            />

            {donations.map((item) => {
              const currentIdx = STATUS_STEPS.indexOf(item.status);
              const isSelected = item.id === selectedRecord?.id;
              const dotColor =
                item.status === 'Tersalurkan'
                  ? '#769F13'
                  : item.status === 'Diproses'
                  ? '#F57D44'
                  : '#B30008';

              return (
                <div key={item.id} className="relative">
                  <span
                    className="absolute -left-5 top-4 w-[18px] h-[18px] rounded-full border-[3px] border-[#FFF8E0] shadow-sm"
                    style={{ backgroundColor: dotColor }}
                    aria-hidden="true"
                  />

                  <article
                    onClick={() => setSelectedRecordId(item.id)}
                    className={`cursor-pointer rounded-[24px] border-2 p-4 md:p-5 transition-all ${
                      isSelected
                        ? 'bg-[#FFF8E0] border-[#F57D44] shadow-sticker'
                        : 'bg-[#FFF8E0]/90 border-[#4A1A1F]/12 hover:border-[#F57D44]/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[13px] md:text-sm font-bold text-[#4A1A1F]">
                          {item.donatur}
                        </p>
                        <p className="text-[11px] md:text-xs text-[#4A1A1F]/70">
                          {item.campaignJudul} · {item.waktu}
                        </p>
                      </div>
                      <span className="font-display text-sm md:text-base font-bold text-[#B30008] tabular-nums shrink-0">
                        {item.jenis === 'uang'
                          ? formatRupiah(item.nominal || 0)
                          : `${item.barang?.reduce((acc, b) => acc + b.jumlah, 0) || 0} item`}
                      </span>
                    </div>

                    {item.jenis === 'barang' && item.barang && (
                      <p className="text-[11px] md:text-xs font-semibold text-[#4A1A1F]/85 mt-1.5">
                        Paket:{' '}
                        {item.barang
                          .map((b) => `${b.jumlah} ${b.satuan} ${b.nama}`)
                          .join(', ')}{' '}
                        ({item.metodeKirimBarang})
                      </p>
                    )}

                    {item.catatan && (
                      <p className="text-[12px] italic text-[#4A1A1F]/80 mt-1.5">
                        "{item.catatan}"
                      </p>
                    )}

                    <div className="mt-3 pt-2.5 border-t border-[#4A1A1F]/10">
                      <div className="flex items-center justify-between gap-1">
                        {STATUS_STEPS.map((st, idx) => {
                          const reached = idx <= currentIdx;
                          const activeColor =
                            st === 'Tersalurkan'
                              ? '#769F13'
                              : st === 'Diproses'
                              ? '#F57D44'
                              : '#B30008';

                          return (
                            <div
                              key={st}
                              className="flex items-center gap-1 flex-1 min-w-0"
                            >
                              <span
                                className="inline-flex items-center gap-1 text-[10px] md:text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap"
                                style={{
                                  backgroundColor: reached
                                    ? st === 'Tersalurkan'
                                      ? '#C1D653'
                                      : st === 'Diproses'
                                      ? '#FEE08E'
                                      : '#F57D44'
                                    : 'rgba(74,26,31,0.06)',
                                  color: reached
                                    ? st === 'Diterima'
                                      ? '#FFF8E0'
                                      : '#4A1A1F'
                                    : 'rgba(74,26,31,0.45)',
                                }}
                              >
                                {st === 'Tersalurkan' ? (
                                  <CheckCircle2
                                    className="w-3 h-3"
                                    style={{ color: reached ? activeColor : undefined }}
                                  />
                                ) : st === 'Diproses' ? (
                                  <Truck className="w-3 h-3" />
                                ) : (
                                  <Clock className="w-3 h-3" />
                                )}
                                <span>{st}</span>
                              </span>
                              {idx < 2 && (
                                <span className="h-[2px] flex-1 bg-[#4A1A1F]/15 rounded-full" />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {item.status !== 'Tersalurkan' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAdvanceStatus(item.id);
                          }}
                          className="mt-2.5 text-[11px] font-bold text-[#769F13] hover:underline inline-flex items-center gap-1"
                        >
                          <FileCheck2 className="w-3.5 h-3.5" />
                          <span>Simulasi perbarui status ke tahap berikutnya</span>
                        </button>
                      )}
                    </div>

                    {item.dokumentasi && (
                      <div className="mt-3 bg-[#FEE08E]/35 rounded-2xl p-3 border border-[#4A1A1F]/10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                        <div className="sm:col-span-5">
                          <FieldSceneIllustration
                            sceneKey={item.dokumentasi.sceneKey}
                            className="h-[96px]"
                          />
                        </div>
                        <div className="sm:col-span-7">
                          <p className="text-xs font-bold text-[#4A1A1F]">
                            {item.dokumentasi.judul}
                          </p>
                          <p className="text-[11px] text-[#4A1A1F]/80 mt-0.5 leading-relaxed">
                            {item.dokumentasi.keterangan}
                          </p>
                          <p className="text-[10px] font-semibold text-[#769F13] mt-1">
                            Dokumentasi: {item.dokumentasi.relawan} · {item.dokumentasi.waktu}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
