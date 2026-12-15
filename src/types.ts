export type WilayahJakarta =
  | 'Jakpus'
  | 'Jakut'
  | 'Jakbar'
  | 'Jaksel'
  | 'Jaktim'
  | 'Kep. Seribu';

export type JenisBencana =
  | 'banjir'
  | 'rob'
  | 'kebakaran'
  | 'pohon_tumbang'
  | 'longsor'
  | 'gempa';

export type StatusTitik = 'darurat' | 'butuh_bantuan' | 'tertangani';

export type SceneKey =
  | 'ciliwung'
  | 'bidara'
  | 'muara'
  | 'tambora'
  | 'angke'
  | 'kebayoran'
  | 'pramuka'
  | 'umum';

export interface KebutuhanItem {
  id: string;
  nama: string;
  terkumpul: number;
  target: number;
  satuan: string;
}

export interface DisasterPoint {
  id: string;
  judul: string;
  jenis: JenisBencana;
  wilayah: WilayahJakarta;
  lokasi: string;
  lat: number;
  lng: number;
  waktu: string;
  status: StatusTitik;
  deskripsi: string;
  terdampakKK: number;
  sisaHari: number;
  targetDana: number;
  terkumpulDana: number;
  kebutuhan: KebutuhanItem[];
  pelapor: string;
  fotoUrl?: string;
  sceneKey: SceneKey;
  isNew?: boolean;
}

export type DonationType = 'uang' | 'barang';

export type PaymentMethod =
  | 'GoPay'
  | 'OVO'
  | 'DANA'
  | 'Transfer Bank'
  | 'QRIS';

export type DistributionStatus = 'Diterima' | 'Diproses' | 'Tersalurkan';

export interface DonationBarangItem {
  nama: string;
  jumlah: number;
  satuan: string;
}

export interface DonationRecord {
  id: string;
  donatur: string;
  campaignId: string;
  campaignJudul: string;
  wilayah: WilayahJakarta;
  lokasi: string;
  lat: number;
  lng: number;
  jenis: DonationType;
  nominal?: number;
  metodePembayaran?: PaymentMethod;
  barang?: DonationBarangItem[];
  metodeKirimBarang?: 'Antar ke Posko RW' | 'Jemput Kurir Warga';
  waktu: string;
  status: DistributionStatus;
  catatan?: string;
  dokumentasi?: {
    judul: string;
    keterangan: string;
    relawan: string;
    waktu: string;
    sceneKey: SceneKey;
  };
}

export type AppTab = 'beranda' | 'peta' | 'lapor' | 'donasi' | 'riwayat';
