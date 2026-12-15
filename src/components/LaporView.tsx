import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  MapPin,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Upload,
  RotateCcw,
} from 'lucide-react';
import {
  DisasterPoint,
  JenisBencana,
  KebutuhanItem,
  SceneKey,
  WilayahJakarta,
} from '../types';
import {
  JENIS_BENCANA_INFO,
  KEBUTUHAN_MASTER,
  KELURAHAN_OPTIONS,
} from '../data/jakartaData';
import {
  DisasterIconSvg,
  FieldSceneIllustration,
  OndelMascot,
  SprinkleConfetti,
} from './JakartaIllustrations';
import { L, attachJakartaLayers } from '../utils/leafletJakarta';

interface LaporViewProps {
  onReportValidated: (newPoint: DisasterPoint) => void;
  onViewPointOnMap: (pointId: string) => void;
  onGoToRiwayat: () => void;
}

type LaporStep = 1 | 2 | 3;
type ValidationPhase = 'checking' | 'valid' | 'invalid';

export const LaporView: React.FC<LaporViewProps> = ({
  onReportValidated,
  onViewPointOnMap,
  onGoToRiwayat,
}) => {
  const [step, setStep] = useState<LaporStep>(1);
  const [jenis, setJenis] = useState<JenisBencana>('banjir');
  const [selectedKelurahanIdx, setSelectedKelurahanIdx] = useState<number>(0);
  const [lat, setLat] = useState<number>(KELURAHAN_OPTIONS[0].lat);
  const [lng, setLng] = useState<number>(KELURAHAN_OPTIONS[0].lng);

  const [judul, setJudul] = useState<string>('');
  const [deskripsi, setDeskripsi] = useState<string>('');
  const [pelapor, setPelapor] = useState<string>('Warga Sekitar');
  const [terdampakKK, setTerdampakKK] = useState<number>(25);
  const [selectedKebutuhan, setSelectedKebutuhan] = useState<string[]>([
    'Nasi bungkus',
    'Air mineral',
    'Obat gatal',
  ]);
  const [fotoUrl, setFotoUrl] = useState<string>('');
  const [sampleFotoMode, setSampleFotoMode] = useState<boolean>(false);

  const [validationPhase, setValidationPhase] = useState<ValidationPhase>('checking');
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [createdPointId, setCreatedPointId] = useState<string | null>(null);

  const miniMapRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<any>(null);
  const pinRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const kelurahanObj = KELURAHAN_OPTIONS[selectedKelurahanIdx];

  useEffect(() => {
    if (step !== 1) return;
    if (!miniMapRef.current) return;

    if (!leafletRef.current) {
      const map = L.map(miniMapRef.current, {
        center: [lat, lng],
        zoom: 14,
        zoomControl: false,
        attributionControl: false,
      });

      attachJakartaLayers(map, false);

      const pinIcon = L.divIcon({
        html: `
          <div class="flex flex-col items-center -translate-y-4">
            <span class="w-8 h-8 rounded-full bg-[#B30008] border-[3px] border-[#FFF8E0] shadow-md flex items-center justify-center text-[#FFF8E0]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </span>
            <span class="w-2 h-2 rounded-full bg-[#4A1A1F]/40 mt-0.5"></span>
          </div>
        `,
        className: 'bg-transparent border-none',
        iconSize: [36, 42],
        iconAnchor: [18, 36],
      });

      const marker = L.marker([lat, lng], {
        icon: pinIcon,
        draggable: true,
      }).addTo(map);

      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        setLat(Number(pos.lat.toFixed(5)));
        setLng(Number(pos.lng.toFixed(5)));
      });

      map.on('click', (e: any) => {
        const pos = e.latlng;
        marker.setLatLng(pos);
        setLat(Number(pos.lat.toFixed(5)));
        setLng(Number(pos.lng.toFixed(5)));
      });

      leafletRef.current = map;
      pinRef.current = marker;

      const ro = new ResizeObserver(() => map.invalidateSize({ animate: false }));
      ro.observe(miniMapRef.current);
      setTimeout(() => map.invalidateSize(), 150);

      return () => {
        ro.disconnect();
        if (leafletRef.current) {
          leafletRef.current.remove();
          leafletRef.current = null;
          pinRef.current = null;
        }
      };
    }

    return () => {
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
        pinRef.current = null;
      }
    };
  }, [step]);

  const handleKelurahanChange = (idx: number) => {
    setSelectedKelurahanIdx(idx);
    const chosen = KELURAHAN_OPTIONS[idx];
    setLat(chosen.lat);
    setLng(chosen.lng);
    if (leafletRef.current && pinRef.current) {
      pinRef.current.setLatLng([chosen.lat, chosen.lng]);
      leafletRef.current.flyTo([chosen.lat, chosen.lng], 14, { duration: 0.6 });
    }
  };

  const toggleKebutuhan = (nama: string) => {
    setSelectedKebutuhan((prev) =>
      prev.includes(nama) ? prev.filter((item) => item !== nama) : [...prev, nama]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFotoUrl(reader.result);
        setSampleFotoMode(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseSamplePhoto = () => {
    setSampleFotoMode(true);
    setFotoUrl('');
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
    setValidationPhase('checking');
    setValidationErrors([]);

    setTimeout(() => {
      const errors: string[] = [];
      const cleanDesc = deskripsi.trim();

      if (!fotoUrl && !sampleFotoMode) {
        errors.push('Foto bukti kejadian belum diunggah supaya posko bisa memastikan kondisi.');
      }
      if (cleanDesc.length < 15 || /^(test|tes|asdf|qwerty|123)+$/i.test(cleanDesc)) {
        errors.push(
          'Deskripsi kondisi masih terlalu singkat (minimal 15 huruf agar relawan tahu situasi lapangan).'
        );
      }
      if (selectedKebutuhan.length === 0) {
        errors.push('Pilih minimal satu kebutuhan mendesak untuk warga terdampak.');
      }

      if (errors.length > 0) {
        setValidationErrors(errors);
        setValidationPhase('invalid');
        return;
      }

      const newId = `titik-baru-${Date.now()}`;
      const info = JENIS_BENCANA_INFO[jenis];
      const finalTitle =
        judul.trim() || `${info.label} di ${kelurahanObj.label.split(',')[0]}`;

      const kebutuhanItems: KebutuhanItem[] = selectedKebutuhan.map((nama, idx) => {
        const master = KEBUTUHAN_MASTER.find((k) => k.nama === nama);
        const defaultTarget =
          nama === 'Nasi bungkus'
            ? Math.max(40, terdampakKK * 2)
            : nama === 'Perahu karet'
            ? 2
            : Math.max(20, terdampakKK);
        return {
          id: `new-k-${Date.now()}-${idx}`,
          nama,
          terkumpul: 0,
          target: defaultTarget,
          satuan: master?.satuan || 'paket',
        };
      });

      const sceneMap: Record<WilayahJakarta, SceneKey> = {
        Jaktim: 'ciliwung',
        Jakut: 'muara',
        Jakbar: 'tambora',
        Jaksel: 'kebayoran',
        Jakpus: 'umum',
        'Kep. Seribu': 'pramuka',
      };

      const newPoint: DisasterPoint = {
        id: newId,
        judul: finalTitle,
        jenis,
        wilayah: kelurahanObj.wilayah,
        lokasi: `${kelurahanObj.label}, ${kelurahanObj.wilayah}`,
        lat,
        lng,
        waktu: 'Baru saja',
        status: 'darurat',
        deskripsi: cleanDesc,
        terdampakKK,
        sisaHari: 5,
        targetDana: Math.max(5000000, terdampakKK * 250000),
        terkumpulDana: 0,
        kebutuhan: kebutuhanItems,
        pelapor: pelapor.trim() || 'Warga Jakarta',
        fotoUrl: fotoUrl || undefined,
        sceneKey: sceneMap[kelurahanObj.wilayah],
        isNew: true,
      };

      setCreatedPointId(newId);
      setValidationPhase('valid');
      onReportValidated(newPoint);
    }, 1450);
  };

  const resetForm = () => {
    setStep(1);
    setJudul('');
    setDeskripsi('');
    setFotoUrl('');
    setSampleFotoMode(false);
    setValidationErrors([]);
    setCreatedPointId(null);
  };

  const stepLabels = ['Jenis & Lokasi', 'Detail & Foto', 'Validasi'];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 pt-4 md:pt-7 pb-28 md:pb-14 space-y-5">
      {/* Header & Stepper */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-[#4A1A1F]">
              Lapor Kejadian
            </h1>
            <p className="text-[12px] md:text-sm text-[#4A1A1F]/75">
              Info darimu bantu tetangga & relawan cepat bergerak.
            </p>
          </div>
          <OndelMascot
            size={48}
            mood={
              step === 3 && validationPhase === 'invalid'
                ? 'alert'
                : step === 3 && validationPhase === 'valid'
                ? 'cheer'
                : 'happy'
            }
            className="md:hidden"
          />
        </div>

        {/* Colored Dot Stepper */}
        <div className="bg-[#FEE08E]/55 border border-[#4A1A1F]/12 rounded-[22px] p-3 md:px-5 flex items-center justify-between gap-3 md:min-w-[390px]">
          {stepLabels.map((label, idx) => {
            const num = (idx + 1) as LaporStep;
            const isCurrent = step === num;
            const isDone = step > num || (step === 3 && validationPhase === 'valid');
            const dotColor = isDone ? '#769F13' : isCurrent ? '#B30008' : '#F57D44';
            return (
              <div key={label} className="flex items-center gap-2 flex-1 min-w-0">
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-transform ${
                    isCurrent ? 'scale-110 ring-2 ring-[#FFF8E0]' : ''
                  }`}
                  style={{
                    backgroundColor: dotColor,
                    color: '#FFF8E0',
                    opacity: step < num ? 0.45 : 1,
                  }}
                >
                  {isDone ? '✓' : num}
                </span>
                <span
                  className={`text-[11px] md:text-xs truncate ${
                    isCurrent ? 'font-bold text-[#4A1A1F]' : 'font-medium text-[#4A1A1F]/70'
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Disaster Type Cards + Location Mini-Map (2-Column on Laptop) */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            <h2 className="font-display text-[17px] md:text-lg font-bold text-[#4A1A1F]">
              1. Ada kejadian apa di sekitar?
            </h2>
            <div className="grid grid-cols-2 gap-2.5 md:gap-3">
              {(Object.keys(JENIS_BENCANA_INFO) as JenisBencana[]).map((key) => {
                const info = JENIS_BENCANA_INFO[key];
                const active = jenis === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJenis(key)}
                    className={`rounded-[22px] p-3.5 text-left border-2 transition-all active:scale-[0.97] flex items-start gap-2.5 ${
                      active
                        ? 'bg-[#FEE08E] border-[#B30008] shadow-sticker'
                        : 'bg-[#FFF8E0] border-[#4A1A1F]/12 hover:border-[#F57D44]'
                    }`}
                  >
                    <DisasterIconSvg jenis={key} size={40} className="shrink-0" />
                    <div className="min-w-0">
                      <span className="font-display text-[14px] md:text-[15px] font-bold text-[#4A1A1F] block leading-tight">
                        {info.label}
                      </span>
                      <span className="text-[11px] text-[#4A1A1F]/70 line-clamp-2 leading-snug mt-0.5 block">
                        {info.ringkas}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#FFF8E0] rounded-[26px] border-2 border-[#4A1A1F]/12 p-4 md:p-5 shadow-sticker space-y-3.5">
              <div>
                <label
                  htmlFor="kelurahan-select"
                  className="font-display text-[16px] md:text-lg font-bold text-[#4A1A1F] block mb-1.5"
                >
                  2. Pilih Kelurahan / Kecamatan
                </label>
                <select
                  id="kelurahan-select"
                  value={selectedKelurahanIdx}
                  onChange={(e) => handleKelurahanChange(Number(e.target.value))}
                  className="w-full min-h-[46px] rounded-2xl bg-[#FEE08E]/45 border border-[#4A1A1F]/20 px-3.5 text-[13px] font-semibold text-[#4A1A1F] focus:outline-none focus:ring-2 focus:ring-[#B30008]"
                >
                  {KELURAHAN_OPTIONS.map((opt, idx) => (
                    <option key={opt.label} value={idx}>
                      {opt.wilayah} — {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold text-[#4A1A1F] inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#B30008]" />
                    Geser pin atau klik peta untuk pas-in titik
                  </span>
                  <span className="text-[10px] text-[#4A1A1F]/65 tabular-nums">
                    {lat.toFixed(4)}, {lng.toFixed(4)}
                  </span>
                </div>
                <div className="h-[180px] lg:h-[250px] rounded-[20px] overflow-hidden border-2 border-[#4A1A1F]/15">
                  <div ref={miniMapRef} className="w-full h-full bantubumi-map" />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full min-h-[50px] rounded-full bg-[#B30008] text-[#FFF8E0] font-bold text-sm shadow-sticker-warm inline-flex items-center justify-center gap-2 hover:bg-[#960007] active:scale-[0.98] transition-all"
            >
              <span>Lanjut Isi Detail & Foto</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Description, Needs, Photo Evidence (2-Column on Laptop) */}
      {step === 2 && (
        <form
          onSubmit={handleSubmitReport}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start"
        >
          <div className="lg:col-span-7 bg-[#FFF8E0] rounded-[26px] border-2 border-[#4A1A1F]/12 p-4 md:p-5 shadow-sticker space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#4A1A1F]/10">
              <div className="flex items-center gap-2.5">
                <DisasterIconSvg jenis={jenis} size={38} />
                <div>
                  <p className="text-[14px] font-bold text-[#4A1A1F]">
                    {JENIS_BENCANA_INFO[jenis].label}
                  </p>
                  <p className="text-[11px] text-[#4A1A1F]/70">
                    {kelurahanObj.label} ({kelurahanObj.wilayah})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-bold text-[#B30008] min-h-[36px] px-3 rounded-full hover:bg-[#FEE08E]/60"
              >
                Ubah Lokasi
              </button>
            </div>

            <div>
              <label htmlFor="judul-kejadian" className="block text-xs font-bold text-[#4A1A1F] mb-1">
                Judul Singkat (opsional)
              </label>
              <input
                id="judul-kejadian"
                type="text"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder={`Contoh: ${JENIS_BENCANA_INFO[jenis].label} di ${kelurahanObj.label.split(',')[0]}`}
                className="w-full min-h-[44px] rounded-2xl bg-[#FFF8E0] border border-[#4A1A1F]/20 px-3.5 text-[13px] text-[#4A1A1F] focus:outline-none focus:ring-2 focus:ring-[#F57D44]"
              />
            </div>

            <div>
              <label htmlFor="deskripsi-kejadian" className="block text-xs font-bold text-[#4A1A1F] mb-1">
                Ceritakan Kondisi di Lapangan <span className="text-[#B30008]">*</span>
              </label>
              <textarea
                id="deskripsi-kejadian"
                rows={4}
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Misal: Air kali mulai masuk ke gang sejak pukul 05.30, tinggi selutut, lansia butuh evakuasi dan makan pagi."
                className="w-full rounded-2xl bg-[#FFF8E0] border border-[#4A1A1F]/20 p-3 text-[13px] text-[#4A1A1F] focus:outline-none focus:ring-2 focus:ring-[#F57D44]"
              />
              <p className="text-[11px] text-[#4A1A1F]/65 mt-1">
                Minimal 15 huruf ({deskripsi.trim().length} huruf tertulis)
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="kk-terdampak" className="block text-xs font-bold text-[#4A1A1F] mb-1">
                  Perkiraan KK Terdampak
                </label>
                <input
                  id="kk-terdampak"
                  type="number"
                  min={1}
                  max={2000}
                  value={terdampakKK}
                  onChange={(e) => setTerdampakKK(Math.max(1, Number(e.target.value)))}
                  className="w-full min-h-[44px] rounded-2xl bg-[#FFF8E0] border border-[#4A1A1F]/20 px-3 text-[13px] font-semibold tabular-nums text-[#4A1A1F]"
                />
              </div>
              <div>
                <label htmlFor="nama-pelapor" className="block text-xs font-bold text-[#4A1A1F] mb-1">
                  Nama Pelapor
                </label>
                <input
                  id="nama-pelapor"
                  type="text"
                  value={pelapor}
                  onChange={(e) => setPelapor(e.target.value)}
                  className="w-full min-h-[44px] rounded-2xl bg-[#FFF8E0] border border-[#4A1A1F]/20 px-3 text-[13px] text-[#4A1A1F]"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#4A1A1F] mb-1.5">
                Kebutuhan Mendesak Warga
              </p>
              <div className="flex flex-wrap gap-1.5">
                {KEBUTUHAN_MASTER.map((item) => {
                  const active = selectedKebutuhan.includes(item.nama);
                  return (
                    <button
                      key={item.nama}
                      type="button"
                      onClick={() => toggleKebutuhan(item.nama)}
                      className={`min-h-[36px] px-3 py-1 rounded-full text-[12px] font-semibold border transition-all active:scale-95 ${
                        active
                          ? 'bg-[#F57D44] text-[#FFF8E0] border-[#4A1A1F]/15'
                          : 'bg-[#FEE08E]/35 text-[#4A1A1F] border-[#4A1A1F]/15'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {item.nama}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#FFF8E0] rounded-[26px] border-2 border-[#4A1A1F]/12 p-4 md:p-5 shadow-sticker space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#4A1A1F]">
                  Foto Bukti Kejadian <span className="text-[#B30008]">*</span>
                </p>
                {!fotoUrl && !sampleFotoMode && (
                  <button
                    type="button"
                    onClick={handleUseSamplePhoto}
                    className="text-[11px] font-bold text-[#769F13] hover:underline"
                  >
                    Pakai contoh foto warga
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              {fotoUrl ? (
                <div className="relative rounded-2xl overflow-hidden border-2 border-[#769F13]/50 h-[175px] lg:h-[220px]">
                  <img
                    src={fotoUrl}
                    alt="Preview foto bukti laporan"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFotoUrl('')}
                    className="absolute top-2 right-2 bg-[#4A1A1F]/85 text-[#FFF8E0] text-[11px] font-bold px-3 py-1.5 rounded-full"
                  >
                    Ganti Foto
                  </button>
                </div>
              ) : sampleFotoMode ? (
                <div className="relative">
                  <FieldSceneIllustration
                    sceneKey="ciliwung"
                    className="h-[165px] lg:h-[210px]"
                  />
                  <button
                    type="button"
                    onClick={() => setSampleFotoMode(false)}
                    className="absolute top-2 right-2 bg-[#4A1A1F]/85 text-[#FFF8E0] text-[11px] font-bold px-3 py-1.5 rounded-full"
                  >
                    Hapus Foto
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-[145px] lg:h-[210px] rounded-2xl border-2 border-dashed border-[#B30008]/40 bg-[#FEE08E]/25 flex flex-col items-center justify-center gap-2 text-[#4A1A1F] hover:bg-[#FEE08E]/45 active:scale-[0.99] transition-all px-4 text-center"
                >
                  <Upload className="w-7 h-7 text-[#B30008]" />
                  <span className="text-xs font-bold">Klik untuk unggah foto bukti</span>
                  <span className="text-[11px] text-[#4A1A1F]/65">
                    Atau gunakan tombol contoh foto warga di kanan atas
                  </span>
                </button>
              )}
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[50px] px-5 rounded-full bg-[#FEE08E] text-[#4A1A1F] font-bold text-sm border border-[#4A1A1F]/15 inline-flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[50px] rounded-full bg-[#B30008] text-[#FFF8E0] font-bold text-sm shadow-sticker-warm inline-flex items-center justify-center gap-2 hover:bg-[#960007] active:scale-[0.98] transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>Kirim & Validasi</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* STEP 3: Validation Status */}
      {step === 3 && (
        <div className="relative max-w-xl mx-auto">
          {validationPhase === 'checking' && (
            <div className="bg-[#FFF8E0] rounded-[28px] border-2 border-[#4A1A1F]/15 p-6 shadow-sticker space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl skeleton-daisy shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded-full skeleton-daisy" />
                  <div className="h-3 w-1/2 rounded-full skeleton-daisy" />
                </div>
              </div>
              <div className="h-24 w-full rounded-2xl skeleton-daisy" />
              <p className="text-center font-display text-lg font-bold text-[#4A1A1F]">
                Laporan sedang divalidasi posko...
              </p>
              <p className="text-center text-xs text-[#4A1A1F]/70">
                Mengecek koordinat Jakarta, foto bukti, dan kelengkapan kebutuhan warga.
              </p>
            </div>
          )}

          {validationPhase === 'invalid' && (
            <div className="bg-[#FFF8E0] rounded-[28px] border-2 border-[#B30008] p-6 shadow-sticker-warm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#B30008]/15 text-[#B30008] flex items-center justify-center shrink-0">
                  <AlertCircle className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#B30008]">
                    Laporan Perlu Dilengkapi
                  </h2>
                  <p className="text-xs text-[#4A1A1F]/75">
                    Supaya langsung muncul di peta, lengkapi dulu bagian berikut ya:
                  </p>
                </div>
              </div>

              <ul className="space-y-2 bg-[#FEE08E]/45 rounded-2xl p-4 border border-[#4A1A1F]/10">
                {validationErrors.map((err, idx) => (
                  <li key={idx} className="text-xs md:text-sm text-[#4A1A1F] flex items-start gap-2">
                    <span className="font-bold text-[#B30008]">•</span>
                    <span>{err}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full min-h-[48px] rounded-full bg-[#B30008] text-[#FFF8E0] font-bold text-sm shadow-sticker-warm inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Kembali ke Form untuk Perbaiki</span>
              </button>
            </div>
          )}

          {validationPhase === 'valid' && (
            <div className="relative bg-[#FFF8E0] rounded-[28px] border-2 border-[#769F13] p-6 shadow-sticker-green space-y-4 overflow-hidden">
              <SprinkleConfetti active />
              <div className="relative z-10 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#C1D653] text-[#4A1A1F] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7 text-[#769F13]" />
                </div>
                <div>
                  <h2 className="font-display text-lg md:text-xl font-bold text-[#769F13]">
                    Laporan Valid & Tayang di Peta!
                  </h2>
                  <p className="text-xs md:text-sm text-[#4A1A1F]/80">
                    Terima kasih, tetangga! Titik bantuan baru sudah tercatat.
                  </p>
                </div>
              </div>

              <div className="relative z-10 bg-[#FEE08E]/45 rounded-2xl p-4 border border-[#4A1A1F]/10 space-y-1">
                <p className="font-display text-sm md:text-base font-bold text-[#4A1A1F]">
                  {judul.trim() || `${JENIS_BENCANA_INFO[jenis].label} di ${kelurahanObj.label.split(',')[0]}`}
                </p>
                <p className="text-xs text-[#4A1A1F]/75">
                  {kelurahanObj.label} · {terdampakKK} KK terdampak
                </p>
              </div>

              <div className="relative z-10 space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    if (createdPointId) onViewPointOnMap(createdPointId);
                  }}
                  className="w-full min-h-[48px] rounded-full bg-[#769F13] text-[#FFF8E0] font-bold text-sm shadow-sticker-green inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Terbang ke Titik Baru di Peta</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onGoToRiwayat}
                    className="min-h-[44px] rounded-full bg-[#FEE08E] text-[#4A1A1F] font-bold text-xs border border-[#4A1A1F]/15"
                  >
                    Lihat Riwayat
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="min-h-[44px] rounded-full bg-[#FFF8E0] text-[#4A1A1F] font-bold text-xs border border-[#4A1A1F]/20"
                  >
                    Lapor Titik Lain
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
