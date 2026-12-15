import {
  DisasterPoint,
  DonationRecord,
  JenisBencana,
  StatusTitik,
  WilayahJakarta,
} from '../types';

export const WILAYAH_LIST: WilayahJakarta[] = [
  'Jakpus',
  'Jakut',
  'Jakbar',
  'Jaksel',
  'Jaktim',
  'Kep. Seribu',
];

export const WILAYAH_FULL_LABEL: Record<WilayahJakarta, string> = {
  Jakpus: 'Jakarta Pusat',
  Jakut: 'Jakarta Utara',
  Jakbar: 'Jakarta Barat',
  Jaksel: 'Jakarta Selatan',
  Jaktim: 'Jakarta Timur',
  'Kep. Seribu': 'Kepulauan Seribu',
};

export const KELURAHAN_OPTIONS: {
  wilayah: WilayahJakarta;
  label: string;
  lat: number;
  lng: number;
}[] = [
  { wilayah: 'Jaktim', label: 'Kampung Melayu, Jatinegara', lat: -6.2255, lng: 106.865 },
  { wilayah: 'Jaktim', label: 'Bidara Cina, Jatinegara', lat: -6.238, lng: 106.87 },
  { wilayah: 'Jaktim', label: 'Cawang, Kramat Jati', lat: -6.2505, lng: 106.863 },
  { wilayah: 'Jakut', label: 'Muara Baru, Penjaringan', lat: -6.1105, lng: 106.807 },
  { wilayah: 'Jakut', label: 'Pluit, Penjaringan', lat: -6.118, lng: 106.793 },
  { wilayah: 'Jakut', label: 'Marunda, Cilincing', lat: -6.103, lng: 106.956 },
  { wilayah: 'Jakbar', label: 'Tambora, Tambora', lat: -6.143, lng: 106.801 },
  { wilayah: 'Jakbar', label: 'Cengkareng Barat, Cengkareng', lat: -6.15, lng: 106.735 },
  { wilayah: 'Jakbar', label: 'Rawa Buaya, Cengkareng', lat: -6.158, lng: 106.727 },
  { wilayah: 'Jaksel', label: 'Kebayoran Baru, Kebayoran Baru', lat: -6.244, lng: 106.799 },
  { wilayah: 'Jaksel', label: 'Pejaten Timur, Pasar Minggu', lat: -6.277, lng: 106.849 },
  { wilayah: 'Jaksel', label: 'Kemang, Mampang Prapatan', lat: -6.262, lng: 106.815 },
  { wilayah: 'Jakpus', label: 'Petamburan, Tanah Abang', lat: -6.197, lng: 106.804 },
  { wilayah: 'Jakpus', label: 'Kemayoran, Kemayoran', lat: -6.157, lng: 106.854 },
  { wilayah: 'Jakpus', label: 'Johar Baru, Johar Baru', lat: -6.183, lng: 106.856 },
  { wilayah: 'Kep. Seribu', label: 'Pulau Pramuka, Kep. Seribu Utara', lat: -5.745, lng: 106.615 },
  { wilayah: 'Kep. Seribu', label: 'Pulau Tidung, Kep. Seribu Selatan', lat: -5.798, lng: 106.498 },
];

export const JENIS_BENCANA_INFO: Record<
  JenisBencana,
  { label: string; ringkas: string; contohKebutuhan: string[] }
> = {
  banjir: {
    label: 'Banjir',
    ringkas: 'Luapan kali atau genangan tinggi',
    contohKebutuhan: ['Nasi bungkus', 'Air mineral', 'Perahu karet', 'Obat gatal'],
  },
  rob: {
    label: 'Banjir Rob',
    ringkas: 'Pasang air laut naik ke permukiman',
    contohKebutuhan: ['Air mineral', 'Oralit', 'Terpal', 'Obat gatal'],
  },
  kebakaran: {
    label: 'Kebakaran',
    ringkas: 'Permukiman padat atau kios terdampak',
    contohKebutuhan: ['Selimut', 'Nasi bungkus', 'Air mineral', 'Terpal'],
  },
  pohon_tumbang: {
    label: 'Pohon Tumbang',
    ringkas: 'Menutup akses jalan atau timpa atap',
    contohKebutuhan: ['Terpal', 'Air mineral', 'Nasi bungkus'],
  },
  longsor: {
    label: 'Longsor Turap',
    ringkas: 'Tebing kali atau turap warga amblas',
    contohKebutuhan: ['Terpal', 'Selimut', 'Nasi bungkus'],
  },
  gempa: {
    label: 'Gempa / Retak',
    ringkas: 'Guncangan terasa & rumah warga retak',
    contohKebutuhan: ['Terpal', 'Selimut', 'Oralit', 'Air mineral'],
  },
};

export const STATUS_TITIK_INFO: Record<
  StatusTitik,
  { label: string; bg: string; text: string; ring: string }
> = {
  darurat: {
    label: 'Darurat',
    bg: '#B30008',
    text: '#FFF8E0',
    ring: 'rgba(179, 0, 8, 0.35)',
  },
  butuh_bantuan: {
    label: 'Butuh Bantuan',
    bg: '#F57D44',
    text: '#FFF8E0',
    ring: 'rgba(245, 125, 68, 0.35)',
  },
  tertangani: {
    label: 'Sudah Tertangani',
    bg: '#C1D653',
    text: '#4A1A1F',
    ring: 'rgba(118, 159, 19, 0.32)',
  },
};

export const KEBUTUHAN_MASTER = [
  { nama: 'Nasi bungkus', satuan: 'porsi' },
  { nama: 'Air mineral', satuan: 'dus' },
  { nama: 'Selimut', satuan: 'lembar' },
  { nama: 'Oralit', satuan: 'kotak' },
  { nama: 'Obat gatal', satuan: 'tube' },
  { nama: 'Perahu karet', satuan: 'unit' },
  { nama: 'Terpal', satuan: 'lembar' },
];

export const INITIAL_DISASTER_POINTS: DisasterPoint[] = [
  {
    id: 'titik-kampung-melayu',
    judul: 'Banjir Luapan Ciliwung',
    jenis: 'banjir',
    wilayah: 'Jaktim',
    lokasi: 'Kampung Melayu, Jatinegara, Jaktim',
    lat: -6.2255,
    lng: 106.865,
    waktu: '25 menit lalu',
    status: 'darurat',
    deskripsi:
      'Air Kali Ciliwung naik sepinggang orang dewasa di RW 04 dan RW 07. Warga mengungsi ke halaman masjid dan butuh makanan siap santap serta perahu karet untuk jemput lansia.',
    terdampakKK: 142,
    sisaHari: 3,
    targetDana: 18000000,
    terkumpulDana: 11450000,
    kebutuhan: [
      { id: 'k1', nama: 'Nasi bungkus', terkumpul: 210, target: 350, satuan: 'porsi' },
      { id: 'k2', nama: 'Air mineral', terkumpul: 42, target: 80, satuan: 'dus' },
      { id: 'k3', nama: 'Perahu karet', terkumpul: 1, target: 3, satuan: 'unit' },
      { id: 'k4', nama: 'Obat gatal', terkumpul: 35, target: 60, satuan: 'tube' },
    ],
    pelapor: 'Bang Hendra (Ketua RT 06)',
    sceneKey: 'ciliwung',
  },
  {
    id: 'titik-bidara-cina',
    judul: 'Banjir Kiriman Bidara Cina',
    jenis: 'banjir',
    wilayah: 'Jaktim',
    lokasi: 'Bidara Cina, Jatinegara, Jaktim',
    lat: -6.238,
    lng: 106.87,
    waktu: '1 jam lalu',
    status: 'butuh_bantuan',
    deskripsi:
      'Genangan setinggi 70 cm masuk ke gang-gang bantaran. Anak-anak dan balita di posko darurat membutuhkan selimut kering, oralit, serta air bersih kemasan.',
    terdampakKK: 88,
    sisaHari: 5,
    targetDana: 12000000,
    terkumpulDana: 7850000,
    kebutuhan: [
      { id: 'k5', nama: 'Selimut', terkumpul: 54, target: 90, satuan: 'lembar' },
      { id: 'k6', nama: 'Oralit', terkumpul: 28, target: 45, satuan: 'kotak' },
      { id: 'k7', nama: 'Air mineral', terkumpul: 38, target: 60, satuan: 'dus' },
    ],
    pelapor: 'Bu Ningsih (Posko RW 05)',
    sceneKey: 'bidara',
  },
  {
    id: 'titik-muara-baru',
    judul: 'Rob Pesisir Muara Baru',
    jenis: 'rob',
    wilayah: 'Jakut',
    lokasi: 'Muara Baru, Penjaringan, Jakut',
    lat: -6.1105,
    lng: 106.807,
    waktu: '2 jam lalu',
    status: 'darurat',
    deskripsi:
      'Pasang air laut sore ini meluber melewati tanggul dermaga. Air payau merendam akses jalan nelayan dan lantai dasar rumah warga; butuh obat gatal dan air mineral.',
    terdampakKK: 115,
    sisaHari: 4,
    targetDana: 15000000,
    terkumpulDana: 8200000,
    kebutuhan: [
      { id: 'k8', nama: 'Air mineral', terkumpul: 30, target: 75, satuan: 'dus' },
      { id: 'k9', nama: 'Obat gatal', terkumpul: 22, target: 80, satuan: 'tube' },
      { id: 'k10', nama: 'Terpal', terkumpul: 14, target: 30, satuan: 'lembar' },
    ],
    pelapor: 'Pak Tarsono (Warga Pesisir)',
    sceneKey: 'muara',
  },
  {
    id: 'titik-tambora',
    judul: 'Kebakaran Permukiman Padat',
    jenis: 'kebakaran',
    wilayah: 'Jakbar',
    lokasi: 'Tambora, Tambora, Jakbar',
    lat: -6.143,
    lng: 106.801,
    waktu: '3 jam lalu',
    status: 'darurat',
    deskripsi:
      'Sebanyak 19 rumah di gang sempit hangus terbakar pagi tadi. Api sudah padam, kini puluhan keluarga berteduh di balai warga dan butuh tenda terpal, selimut, dan nasi bungkus.',
    terdampakKK: 46,
    sisaHari: 7,
    targetDana: 25000000,
    terkumpulDana: 16300000,
    kebutuhan: [
      { id: 'k11', nama: 'Selimut', terkumpul: 62, target: 100, satuan: 'lembar' },
      { id: 'k12', nama: 'Nasi bungkus', terkumpul: 140, target: 220, satuan: 'porsi' },
      { id: 'k13', nama: 'Terpal', terkumpul: 18, target: 35, satuan: 'lembar' },
    ],
    pelapor: 'Karang Taruna Tambora',
    sceneKey: 'tambora',
  },
  {
    id: 'titik-cengkareng',
    judul: 'Banjir Kali Angke',
    jenis: 'banjir',
    wilayah: 'Jakbar',
    lokasi: 'Cengkareng, Jakbar',
    lat: -6.15,
    lng: 106.735,
    waktu: '5 jam lalu',
    status: 'butuh_bantuan',
    deskripsi:
      'Hujan deras sejak subuh membuat Kali Angke meluap ke perumahan warga dan rusun terdekat. Dapur umum sudah buka, masih kurang pasokan air minum dan oralit.',
    terdampakKK: 74,
    sisaHari: 4,
    targetDana: 10500000,
    terkumpulDana: 6900000,
    kebutuhan: [
      { id: 'k14', nama: 'Nasi bungkus', terkumpul: 150, target: 200, satuan: 'porsi' },
      { id: 'k15', nama: 'Air mineral', terkumpul: 40, target: 55, satuan: 'dus' },
      { id: 'k16', nama: 'Oralit', terkumpul: 20, target: 35, satuan: 'kotak' },
    ],
    pelapor: 'Mbak Ratna (Ibu PKK RW 08)',
    sceneKey: 'angke',
  },
  {
    id: 'titik-kebayoran',
    judul: 'Pohon Tumbang Kebayoran Baru',
    jenis: 'pohon_tumbang',
    wilayah: 'Jaksel',
    lokasi: 'Kebayoran Baru, Jaksel',
    lat: -6.244,
    lng: 106.799,
    waktu: 'Kemarin, 17:40',
    status: 'tertangani',
    deskripsi:
      'Angin kencang menumbangkan pohon angsana menimpa 2 warung dan atap rumah warga. Batang pohon sudah dipotong petugas, atap sementara ditutup terpal bantuan tetangga.',
    terdampakKK: 6,
    sisaHari: 2,
    targetDana: 4500000,
    terkumpulDana: 4500000,
    kebutuhan: [
      { id: 'k17', nama: 'Terpal', terkumpul: 10, target: 10, satuan: 'lembar' },
      { id: 'k18', nama: 'Nasi bungkus', terkumpul: 45, target: 45, satuan: 'porsi' },
    ],
    pelapor: 'Mas Ardi (Warga Jl. Melawai)',
    sceneKey: 'kebayoran',
  },
  {
    id: 'titik-pulau-pramuka',
    judul: 'Rob di Pulau Pramuka',
    jenis: 'rob',
    wilayah: 'Kep. Seribu',
    lokasi: 'Pulau Pramuka, Kep. Seribu',
    lat: -5.745,
    lng: 106.615,
    waktu: '6 jam lalu',
    status: 'butuh_bantuan',
    deskripsi:
      'Gelombang tinggi dan pasang laut menggenangi sisi timur dermaga Pulau Pramuka. Sumur warga sedikit payau sehingga pasokan air mineral dan selimut kering sangat dinanti.',
    terdampakKK: 39,
    sisaHari: 6,
    targetDana: 9500000,
    terkumpulDana: 5100000,
    kebutuhan: [
      { id: 'k19', nama: 'Air mineral', terkumpul: 28, target: 60, satuan: 'dus' },
      { id: 'k20', nama: 'Selimut', terkumpul: 25, target: 50, satuan: 'lembar' },
      { id: 'k21', nama: 'Oralit', terkumpul: 15, target: 30, satuan: 'kotak' },
    ],
    pelapor: 'Bang Syahrul (Nelayan Pulau)',
    sceneKey: 'pramuka',
  },
];

export const INITIAL_DONATIONS: DonationRecord[] = [
  {
    id: 'don-1',
    donatur: 'Bu Rina (Tebet)',
    campaignId: 'titik-kampung-melayu',
    campaignJudul: 'Banjir Luapan Ciliwung',
    wilayah: 'Jaktim',
    lokasi: 'Posko Masjid Al-Hidayah, Kampung Melayu',
    lat: -6.2255,
    lng: 106.865,
    jenis: 'uang',
    nominal: 250000,
    metodePembayaran: 'QRIS',
    waktu: '18 menit lalu',
    status: 'Tersalurkan',
    catatan: 'Buat beli nasi bungkus & air hangat untuk lansia di posko ya.',
    dokumentasi: {
      judul: '85 Paket Nasi Bungkus & Air Mineral Tiba di RW 04',
      keterangan:
        'Sudah diantar naik perahu karet ke 3 titik pengungsian Kampung Melayu bersama relawan karang taruna.',
      relawan: 'Bang Rizal & Tim Perahu RW 04',
      waktu: '10 menit lalu',
      sceneKey: 'ciliwung',
    },
  },
  {
    id: 'don-2',
    donatur: 'Mas Dimas (Kemanggisan)',
    campaignId: 'titik-tambora',
    campaignJudul: 'Kebakaran Permukiman Padat',
    wilayah: 'Jakbar',
    lokasi: 'Balai Warga RW 02, Tambora',
    lat: -6.143,
    lng: 106.801,
    jenis: 'barang',
    barang: [
      { nama: 'Selimut', jumlah: 15, satuan: 'lembar' },
      { nama: 'Terpal', jumlah: 4, satuan: 'lembar' },
    ],
    metodeKirimBarang: 'Antar ke Posko RW',
    waktu: '1 jam lalu',
    status: 'Tersalurkan',
    catatan: 'Selimut baru dan terpal ukuran 4x6 langsung diserahkan ke posko.',
    dokumentasi: {
      judul: 'Serah Terima Selimut & Terpal di Balai Warga Tambora',
      keterangan:
        'Langsung dipasang sebagai sekat tidur keluarga dan alas balita di balai warga.',
      relawan: 'Kak Santi (Posko Tambora)',
      waktu: '35 menit lalu',
      sceneKey: 'tambora',
    },
  },
  {
    id: 'don-3',
    donatur: 'Kak Tika (Menteng)',
    campaignId: 'titik-muara-baru',
    campaignJudul: 'Rob Pesisir Muara Baru',
    wilayah: 'Jakut',
    lokasi: 'Posko Dermaga Barat, Muara Baru',
    lat: -6.1105,
    lng: 106.807,
    jenis: 'uang',
    nominal: 150000,
    metodePembayaran: 'GoPay',
    waktu: '2 jam lalu',
    status: 'Diproses',
    catatan: 'Semangat warga Muara Baru! Semoga air cepat surut.',
  },
  {
    id: 'don-4',
    donatur: 'Pak Budi & Warga Melawai',
    campaignId: 'titik-kebayoran',
    campaignJudul: 'Pohon Tumbang Kebayoran Baru',
    wilayah: 'Jaksel',
    lokasi: 'Jl. Melawai Raya, Kebayoran Baru',
    lat: -6.244,
    lng: 106.799,
    jenis: 'barang',
    barang: [
      { nama: 'Terpal', jumlah: 6, satuan: 'lembar' },
      { nama: 'Nasi bungkus', jumlah: 30, satuan: 'porsi' },
    ],
    metodeKirimBarang: 'Antar ke Posko RW',
    waktu: 'Kemarin, 19:20',
    status: 'Tersalurkan',
    catatan: 'Gotong royong warga satu blok buat bantu perbaikan atap warung.',
    dokumentasi: {
      judul: 'Atap Sementara Terpasang & Jalan Sudah Kembali Lancar',
      keterangan:
        'Terpal telah menutupi atap yang bocor dan makan malam dibagikan ke petugas serta pemilik warung.',
      relawan: 'Mas Ardi & Warga Melawai',
      waktu: 'Kemarin, 21:00',
      sceneKey: 'kebayoran',
    },
  },
];

export const formatRupiah = (angka: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
};
