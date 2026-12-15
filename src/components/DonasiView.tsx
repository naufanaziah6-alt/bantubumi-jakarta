import React, { useEffect, useState } from 'react';
import {
  HeartHandshake,
  Clock,
  Wallet,
  Package,
  CheckCircle2,
  Plus,
  Minus,
  QrCode,
  Smartphone,
  Building2,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import {
  DisasterPoint,
  DonationBarangItem,
  DonationRecord,
  DonationType,
  PaymentMethod,
} from '../types';
import { KEBUTUHAN_MASTER, STATUS_TITIK_INFO, formatRupiah } from '../data/jakartaData';
import {
  DisasterIconSvg,
  OndelMascot,
  SprinkleConfetti,
} from './JakartaIllustrations';
import { CountUpNumber } from './CountUpNumber';

interface DonasiViewProps {
  points: DisasterPoint[];
  selectedCampaignId: string;
  totalDonasiGlobal: number;
  onSelectCampaign: (id: string) => void;
  onCompleteDonation: (record: DonationRecord) => void;
  onGoToRiwayat: () => void;
}

const NOMINAL_PRESETS = [25000, 50000, 100000, 250000];
const PAYMENT_METHODS: { name: PaymentMethod; hint: string }[] = [
  { name: 'QRIS', hint: 'Scan cepat semua e-wallet' },
  { name: 'GoPay', hint: 'Saldo langsung terpotong' },
  { name: 'OVO', hint: 'Otomatis tanpa biaya admin' },
  { name: 'DANA', hint: 'Cepat & aman' },
  { name: 'Transfer Bank', hint: 'BCA / Mandiri / BRI / DKI' },
];

export const DonasiView: React.FC<DonasiViewProps> = ({
  points,
  selectedCampaignId,
  totalDonasiGlobal,
  onSelectCampaign,
  onCompleteDonation,
  onGoToRiwayat,
}) => {
  const activeCampaigns = points.filter((p) => p.status !== 'tertangani');
  const currentCampaign =
    points.find((p) => p.id === selectedCampaignId) ||
    activeCampaigns[0] ||
    points[0];

  const [donationType, setDonationType] = useState<DonationType>('uang');
  const [nominal, setNominal] = useState<number>(50000);
  const [customNominalText, setCustomNominalText] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QRIS');
  const [donaturName, setDonaturName] = useState<string>('Tetangga Jakarta');
  const [catatan, setCatatan] = useState<string>('');
  const [metodeKirimBarang, setMetodeKirimBarang] = useState<
    'Antar ke Posko RW' | 'Jemput Kurir Warga'
  >('Antar ke Posko RW');
  const [barangQty, setBarangQty] = useState<Record<string, number>>({
    'Nasi bungkus': 10,
    'Air mineral': 2,
  });

  const [phase, setPhase] = useState<'form' | 'confirming' | 'success'>('form');
  const [lastRecord, setLastRecord] = useState<DonationRecord | null>(null);
  const [showCampaignList, setShowCampaignList] = useState<boolean>(false);

  useEffect(() => {
    setPhase('form');
  }, [selectedCampaignId]);

  const effectiveNominal = customNominalText
    ? Math.max(10000, Number(customNominalText.replace(/\D/g, '')) || 0)
    : nominal;

  const selectedBarangList: DonationBarangItem[] = Object.entries(barangQty)
    .filter(([, qty]) => qty > 0)
    .map(([nama, jumlah]) => {
      const m = KEBUTUHAN_MASTER.find((k) => k.nama === nama);
      return { nama, jumlah, satuan: m?.satuan || 'paket' };
    });

  const adjustBarang = (nama: string, delta: number) => {
    setBarangQty((prev) => {
      const next = Math.max(0, (prev[nama] || 0) + delta);
      return { ...prev, [nama]: next };
    });
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (donationType === 'barang' && selectedBarangList.length === 0) return;
    if (donationType === 'uang' && effectiveNominal < 10000) return;

    setPhase('confirming');

    setTimeout(() => {
      const newRecord: DonationRecord = {
        id: `don-${Date.now()}`,
        donatur: donaturName.trim() || 'Tetangga Jakarta',
        campaignId: currentCampaign.id,
        campaignJudul: currentCampaign.judul,
        wilayah: currentCampaign.wilayah,
        lokasi: currentCampaign.lokasi,
        lat: currentCampaign.lat,
        lng: currentCampaign.lng,
        jenis: donationType,
        nominal: donationType === 'uang' ? effectiveNominal : undefined,
        metodePembayaran: donationType === 'uang' ? paymentMethod : undefined,
        barang: donationType === 'barang' ? selectedBarangList : undefined,
        metodeKirimBarang: donationType === 'barang' ? metodeKirimBarang : undefined,
        waktu: 'Baru saja',
        status: 'Diterima',
        catatan:
          catatan.trim() ||
          'Semoga lekas pulih dan kebutuhan di posko segera tercukupi.',
        dokumentasi: {
          judul: `Bantuan untuk ${currentCampaign.judul} Sedang Disiapkan`,
          keterangan:
            donationType === 'uang'
              ? `Dana ${formatRupiah(effectiveNominal)} via ${paymentMethod} masuk ke kas gotong royong posko ${currentCampaign.wilayah}.`
              : `Paket barang (${selectedBarangList
                  .map((b) => `${b.jumlah} ${b.satuan} ${b.nama}`)
                  .join(', ')}) dijadwalkan via ${metodeKirimBarang}.`,
          relawan: 'Tim Posko BantuBumi',
          waktu: 'Baru saja',
          sceneKey: currentCampaign.sceneKey,
        },
      };

      setLastRecord(newRecord);
      onCompleteDonation(newRecord);
      setPhase('success');
    }, 1050);
  };

  if (phase === 'success' && lastRecord) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6 md:pt-10 pb-28 md:pb-14">
        <div className="relative bg-[#FFF8E0] rounded-[30px] border-2 border-[#769F13] p-6 shadow-sticker-green overflow-hidden space-y-4">
          <SprinkleConfetti active />

          <div className="relative z-10 flex flex-col items-center text-center pt-2">
            <OndelMascot size={68} mood="cheer" />
            <div className="mt-2 inline-flex items-center gap-1.5 bg-[#C1D653] text-[#4A1A1F] text-xs font-bold px-3 py-1 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-[#769F13]" />
              <span>Donasi Tercatat!</span>
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-[#4A1A1F] mt-2 text-balance">
              Makasih banyak, Tetangga!
            </h1>
            <p className="text-xs md:text-sm text-[#4A1A1F]/80 mt-1 max-w-[320px]">
              Bantuanmu untuk{' '}
              <strong className="text-[#4A1A1F]">{lastRecord.campaignJudul}</strong>{' '}
              sudah masuk ke catatan posko.
            </p>
          </div>

          <div className="relative z-10 bg-[#FEE08E]/70 rounded-[22px] p-4 border border-[#4A1A1F]/12 text-center">
            <p className="text-[11px] font-semibold text-[#4A1A1F]/75">
              Total Donasi Warga Jakarta Kini
            </p>
            <p className="font-display text-[26px] md:text-[30px] font-bold text-[#B30008] mt-0.5">
              <CountUpNumber
                value={totalDonasiGlobal}
                duration={1000}
                formatter={formatRupiah}
              />
            </p>
          </div>

          <div className="relative z-10 bg-[#FFF8E0] rounded-2xl p-4 border border-[#4A1A1F]/12 text-xs md:text-sm space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#4A1A1F]/70">Donatur</span>
              <span className="font-bold text-[#4A1A1F]">{lastRecord.donatur}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A1A1F]/70">Bentuk Bantuan</span>
              <span className="font-bold text-[#4A1A1F]">
                {lastRecord.jenis === 'uang'
                  ? `${formatRupiah(lastRecord.nominal || 0)} (${lastRecord.metodePembayaran})`
                  : `${lastRecord.barang?.length || 0} jenis barang`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A1A1F]/70">Status Awal</span>
              <span className="font-bold text-[#769F13]">Diterima Posko</span>
            </div>
          </div>

          <div className="relative z-10 space-y-2.5">
            <button
              type="button"
              onClick={onGoToRiwayat}
              className="w-full min-h-[50px] rounded-full bg-[#769F13] text-[#FFF8E0] font-bold text-sm shadow-sticker-green inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              <span>Lihat Riwayat & Dokumentasi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPhase('form')}
              className="w-full min-h-[44px] rounded-full bg-[#FEE08E] text-[#4A1A1F] font-bold text-xs border border-[#4A1A1F]/15"
            >
              Bantu Kampanye Lain
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pct = Math.min(
    100,
    Math.round((currentCampaign.terkumpulDana / currentCampaign.targetDana) * 100)
  );
  const statusCfg = STATUS_TITIK_INFO[currentCampaign.status];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 pt-4 md:pt-7 pb-28 md:pb-14 space-y-5">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-[#4A1A1F]">
          Patungan Warga
        </h1>
        <p className="text-[12px] md:text-sm text-[#4A1A1F]/75">
          Pilih kampanye titik bencana, lalu kirim dana atau barang kebutuhan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left Column on Laptop: Selected Campaign Sticker Card + Switcher */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="bg-[#FEE08E] rounded-[26px] border-2 border-[#4A1A1F]/15 p-4 md:p-5 shadow-sticker rotate-[0.4deg]">
            <div className="flex items-start gap-3">
              <DisasterIconSvg jenis={currentCampaign.jenis} size={48} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: statusCfg.bg, color: statusCfg.text }}
                  >
                    {statusCfg.label}
                  </span>
                  <span className="text-[11px] font-semibold text-[#4A1A1F]/75 inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3 h-3 text-[#B30008]" />
                    {currentCampaign.sisaHari} hari lagi
                  </span>
                </div>
                <h2 className="font-display text-[17px] md:text-xl font-bold text-[#4A1A1F] leading-snug mt-1">
                  {currentCampaign.judul}
                </h2>
                <p className="text-[11px] md:text-xs text-[#4A1A1F]/75 truncate">
                  {currentCampaign.lokasi} · {currentCampaign.terdampakKK} KK terdampak
                </p>
              </div>
            </div>

            <div className="mt-3.5 bg-[#FFF8E0] rounded-2xl p-3.5 border border-[#4A1A1F]/10">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-[#B30008] tabular-nums">
                  {formatRupiah(currentCampaign.terkumpulDana)}
                </span>
                <span className="text-[#4A1A1F]/70 tabular-nums">
                  Target {formatRupiah(currentCampaign.targetDana)} ({pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full bg-[#FEE08E]/70 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${pct}%`,
                    background: 'linear-gradient(90deg, #F57D44 0%, #C1D653 100%)',
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowCampaignList((v) => !v)}
              className="mt-3 w-full min-h-[42px] rounded-2xl bg-[#FFF8E0]/90 border border-[#4A1A1F]/15 px-3.5 text-xs font-bold text-[#4A1A1F] flex items-center justify-between lg:hidden"
            >
              <span>Ganti Titik Kampanye ({points.length} titik)</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showCampaignList ? 'rotate-180' : ''}`}
              />
            </button>

            <div
              className={`mt-3 space-y-1.5 max-h-[240px] overflow-y-auto pr-1 ${
                showCampaignList ? 'block' : 'hidden lg:block'
              }`}
            >
              <p className="hidden lg:block text-[11px] font-bold text-[#4A1A1F]/75 mb-1">
                Pilih Titik Kampanye Lainnya:
              </p>
              {points.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectCampaign(p.id);
                    setShowCampaignList(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 transition-colors ${
                    p.id === currentCampaign.id
                      ? 'bg-[#B30008] text-[#FFF8E0] border-[#4A1A1F]/20 font-bold'
                      : 'bg-[#FFF8E0] text-[#4A1A1F] border-[#4A1A1F]/10 hover:bg-[#FFF8E0]/70'
                  }`}
                >
                  <span className="truncate">{p.judul}</span>
                  <span className="text-[10px] opacity-80 shrink-0">{p.wilayah}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column on Laptop: Donation Form */}
        <form onSubmit={handleConfirm} className="lg:col-span-7 space-y-4">
          <div className="bg-[#FFF8E0] p-1.5 rounded-full border-2 border-[#4A1A1F]/15 grid grid-cols-2 gap-1.5 shadow-sticker">
            <button
              type="button"
              onClick={() => setDonationType('uang')}
              className={`min-h-[44px] rounded-full text-xs md:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                donationType === 'uang'
                  ? 'bg-[#B30008] text-[#FFF8E0] shadow-sm'
                  : 'text-[#4A1A1F]/75 hover:text-[#4A1A1F]'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span>Donasi Uang</span>
            </button>
            <button
              type="button"
              onClick={() => setDonationType('barang')}
              className={`min-h-[44px] rounded-full text-xs md:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                donationType === 'barang'
                  ? 'bg-[#F57D44] text-[#FFF8E0] shadow-sm'
                  : 'text-[#4A1A1F]/75 hover:text-[#4A1A1F]'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Kirim Barang</span>
            </button>
          </div>

          {donationType === 'uang' && (
            <div className="bg-[#FFF8E0] rounded-[26px] border-2 border-[#4A1A1F]/12 p-4 md:p-5 shadow-sticker space-y-4">
              <div>
                <p className="text-xs font-bold text-[#4A1A1F] mb-2">
                  Pilih Nominal Cepat
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {NOMINAL_PRESETS.map((amt) => {
                    const active = !customNominalText && nominal === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setNominal(amt);
                          setCustomNominalText('');
                        }}
                        className={`min-h-[46px] rounded-2xl border-2 text-xs md:text-sm font-bold tabular-nums transition-all active:scale-95 ${
                          active
                            ? 'bg-[#FEE08E] border-[#B30008] text-[#B30008]'
                            : 'bg-[#FFF8E0] border-[#4A1A1F]/15 text-[#4A1A1F] hover:border-[#F57D44]'
                        }`}
                      >
                        {formatRupiah(amt)}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="nominal-lain"
                    className="block text-[11px] font-semibold text-[#4A1A1F]/75 mb-1"
                  >
                    Atau isi nominal lain (min. Rp10.000)
                  </label>
                  <input
                    id="nominal-lain"
                    type="text"
                    inputMode="numeric"
                    value={customNominalText}
                    onChange={(e) => setCustomNominalText(e.target.value.replace(/\D/g, ''))}
                    placeholder="Contoh: 75000"
                    className="w-full min-h-[44px] rounded-2xl bg-[#FEE08E]/30 border border-[#4A1A1F]/20 px-3.5 text-sm font-bold tabular-nums text-[#4A1A1F] focus:outline-none focus:ring-2 focus:ring-[#B30008]"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-[#4A1A1F] mb-2">
                  Metode Pembayaran (Simulasi)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((m) => {
                    const active = paymentMethod === m.name;
                    return (
                      <button
                        key={m.name}
                        type="button"
                        onClick={() => setPaymentMethod(m.name)}
                        className={`w-full min-h-[48px] px-3.5 rounded-2xl border flex items-center justify-between text-left transition-all ${
                          active
                            ? 'bg-[#C1D653]/35 border-[#769F13] shadow-sm'
                            : 'bg-[#FFF8E0] border-[#4A1A1F]/12 hover:border-[#F57D44]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {m.name === 'QRIS' ? (
                            <QrCode className="w-4 h-4 text-[#B30008]" />
                          ) : m.name === 'Transfer Bank' ? (
                            <Building2 className="w-4 h-4 text-[#F57D44]" />
                          ) : (
                            <Smartphone className="w-4 h-4 text-[#769F13]" />
                          )}
                          <div>
                            <span className="text-xs font-bold text-[#4A1A1F] block">
                              {m.name}
                            </span>
                            <span className="text-[10px] text-[#4A1A1F]/65">{m.hint}</span>
                          </div>
                        </div>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active ? 'border-[#769F13] bg-[#769F13]' : 'border-[#4A1A1F]/30'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-[#FFF8E0]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {donationType === 'barang' && (
            <div className="bg-[#FFF8E0] rounded-[26px] border-2 border-[#4A1A1F]/12 p-4 md:p-5 shadow-sticker space-y-3.5">
              <p className="text-xs font-bold text-[#4A1A1F]">
                Pilih Barang Kebutuhan Warga
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {KEBUTUHAN_MASTER.map((item) => {
                  const qty = barangQty[item.nama] || 0;
                  return (
                    <div
                      key={item.nama}
                      className="flex items-center justify-between gap-2 bg-[#FEE08E]/30 rounded-2xl px-3 py-2 border border-[#4A1A1F]/10"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#4A1A1F]">{item.nama}</p>
                        <p className="text-[10px] text-[#4A1A1F]/65">Satuan: {item.satuan}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustBarang(item.nama, -1)}
                          aria-label={`Kurangi ${item.nama}`}
                          className="w-8 h-8 rounded-full bg-[#FFF8E0] border border-[#4A1A1F]/20 flex items-center justify-center text-[#4A1A1F] active:scale-90"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold tabular-nums text-[#4A1A1F]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustBarang(item.nama, 1)}
                          aria-label={`Tambah ${item.nama}`}
                          className="w-8 h-8 rounded-full bg-[#F57D44] text-[#FFF8E0] flex items-center justify-center active:scale-90"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <p className="text-xs font-bold text-[#4A1A1F] mb-1.5">
                  Cara Penyerahan Barang
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(['Antar ke Posko RW', 'Jemput Kurir Warga'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMetodeKirimBarang(opt)}
                      className={`min-h-[42px] px-2.5 rounded-2xl text-xs font-bold border transition-all ${
                        metodeKirimBarang === opt
                          ? 'bg-[#C1D653] text-[#4A1A1F] border-[#769F13]'
                          : 'bg-[#FFF8E0] text-[#4A1A1F]/75 border-[#4A1A1F]/15'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="bg-[#FFF8E0] rounded-[26px] border-2 border-[#4A1A1F]/12 p-4 md:p-5 shadow-sticker grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="nama-donatur" className="block text-xs font-bold text-[#4A1A1F] mb-1">
                Nama di Daftar Donatur
              </label>
              <input
                id="nama-donatur"
                type="text"
                value={donaturName}
                onChange={(e) => setDonaturName(e.target.value)}
                placeholder="Contoh: Mbak Sari (Menteng)"
                className="w-full min-h-[44px] rounded-2xl bg-[#FFF8E0] border border-[#4A1A1F]/20 px-3.5 text-[13px] text-[#4A1A1F]"
              />
            </div>
            <div>
              <label htmlFor="pesan-tetangga" className="block text-xs font-bold text-[#4A1A1F] mb-1">
                Titip Salam untuk Tetangga (opsional)
              </label>
              <input
                id="pesan-tetangga"
                type="text"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Misal: Semoga air cepat surut ya!"
                className="w-full min-h-[44px] rounded-2xl bg-[#FFF8E0] border border-[#4A1A1F]/20 px-3.5 text-[13px] text-[#4A1A1F]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={
              phase === 'confirming' ||
              (donationType === 'barang' && selectedBarangList.length === 0)
            }
            className="w-full min-h-[52px] rounded-full bg-[#B30008] text-[#FFF8E0] font-bold text-sm shadow-sticker-warm inline-flex items-center justify-center gap-2 hover:bg-[#960007] active:scale-[0.98] disabled:opacity-50 transition-all"
          >
            <HeartHandshake className="w-5 h-5" />
            <span>
              {phase === 'confirming'
                ? 'Memproses Simulasi Donasi...'
                : donationType === 'uang'
                ? `Konfirmasi Donasi ${formatRupiah(effectiveNominal)}`
                : `Konfirmasi Kirim ${selectedBarangList.length} Jenis Barang`}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
