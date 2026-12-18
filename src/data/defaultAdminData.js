export const DEFAULT_ACCOUNTS = [
  {
    id: 'acc-super-1',
    nama: 'Dra. Maria Agustina, M.Pd.',
    jabatan: 'Kepala Sekolah / Koordinator Sistem',
    username: 'superadmin',
    password: 'super123',
    role: 'super_admin',
    aktif: true,
  },
  {
    id: 'acc-admin-1',
    nama: 'Pdt. Daniel Pratama, S.Th., M.Pd.K.',
    jabatan: 'Guru PAK & Budi Pekerti (X–XII)',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    aktif: true,
  },
  {
    id: 'acc-user-1',
    nama: 'Peserta Didik / Pembaca',
    jabatan: 'Siswa Kelas X–XII / Tamu',
    username: 'user',
    password: 'user123',
    role: 'user',
    aktif: true,
  },
];

export const DEFAULT_PROFIL_GURU = {
  namaSekolah: 'SMA Negeri 1 Harapan Bangsa',
  npsn: '20109988',
  alamatSekolah: 'Jl. Merdeka Pendidikan No. 45, Kota Nusantara',
  tahunPelajaran: '2026/2027',
  namaGuru: 'Pdt. Daniel Pratama, S.Th., M.Pd.K.',
  nipGuru: '19880412 201503 1 002',
  namaKepsek: 'Dra. Maria Agustina, M.Pd.',
  nipKepsek: '19720817 199802 2 001',
  kota: 'Nusantara',
  tanggalPengesahan: '13 Juli 2026',
};

export const DEFAULT_SISWA = [
  { id: 's-10-1', nis: '261001', nama: 'Andreas Putra Pratama', kelasLabel: 'X-1', tingkat: 10 },
  { id: 's-10-2', nis: '261002', nama: 'Beatrice Nathania Silalahi', kelasLabel: 'X-1', tingkat: 10 },
  { id: 's-10-3', nis: '261003', nama: 'Caleb Immanuel Wijaya', kelasLabel: 'X-1', tingkat: 10 },
  { id: 's-10-4', nis: '261004', nama: 'Debora Grace Hutabarat', kelasLabel: 'X-1', tingkat: 10 },
  { id: 's-10-5', nis: '261005', nama: 'Ezekiel Kristian Latuperissa', kelasLabel: 'X-1', tingkat: 10 },

  { id: 's-11-1', nis: '251101', nama: 'Febe Clarissa Tampubolon', kelasLabel: 'XI-1', tingkat: 11 },
  { id: 's-11-2', nis: '251102', nama: 'Gideon Samuel Manurung', kelasLabel: 'XI-1', tingkat: 11 },
  { id: 's-11-3', nis: '251103', nama: 'Hana Elisabeth Kusuma', kelasLabel: 'XI-1', tingkat: 11 },
  { id: 's-11-4', nis: '251104', nama: 'Jonathan Mikael Sihombing', kelasLabel: 'XI-1', tingkat: 11 },
  { id: 's-11-5', nis: '251105', nama: 'Kezia Maranatha Siregar', kelasLabel: 'XI-1', tingkat: 11 },

  { id: 's-12-1', nis: '241201', nama: 'Lukas Timothy Simanjuntak', kelasLabel: 'XII-1', tingkat: 12 },
  { id: 's-12-2', nis: '241202', nama: 'Martha Priscilla Pangestu', kelasLabel: 'XII-1', tingkat: 12 },
  { id: 's-12-3', nis: '241203', nama: 'Natanael Yohanes Panggabean', kelasLabel: 'XII-1', tingkat: 12 },
  { id: 's-12-4', nis: '241204', nama: 'Rut Naomi Rumapea', kelasLabel: 'XII-1', tingkat: 12 },
  { id: 's-12-5', nis: '241205', nama: 'Timotius Aditya Halim', kelasLabel: 'XII-1', tingkat: 12 },
];

export const DEFAULT_JURNAL = [
  {
    id: 'j-1',
    tanggal: '2026-07-20',
    tingkat: 10,
    kelasLabel: 'X-1',
    jamKe: '1-3',
    kodeTp: '10.1.1',
    materi: 'Bertumbuh Menjadi Dewasa dalam Kristus (Efesus 4:13-15)',
    kegiatan: 'Doa pembuka, apersepsi Roda Kedewasaan 5 Aspek, kajian Alkitab kelompok, presentasi kasus Rian.',
    hadir: '5 / 5 siswa hadir penuh',
    refleksi: 'Siswa antusias memetakan aspek emosional. Perlu tindak lanjut jurnal komitmen minggu depan.',
  },
  {
    id: 'j-2',
    tanggal: '2026-07-21',
    tingkat: 11,
    kelasLabel: 'XI-1',
    jamKe: '4-6',
    kodeTp: '11.1.1',
    materi: 'Mensyukuri Pertumbuhan Sosial, Intelektual, dan Budaya (Lukas 2:52)',
    kegiatan: 'Pujian KJ 415, diskusi panel tren budaya populer vs budaya lokal, penyusunan peta talenta.',
    hadir: '5 / 5 siswa hadir penuh',
    refleksi: 'Diskusi kritis tentang budaya media sosial berjalan hidup; siswa mulai peka menyaring tren.',
  },
  {
    id: 'j-3',
    tanggal: '2026-07-22',
    tingkat: 12,
    kelasLabel: 'XII-1',
    jamKe: '1-3',
    kodeTp: '12.1.1',
    materi: 'Pribadi Dewasa Menyongsong Masa Depan & Vokasi (Yeremia 29:11)',
    kegiatan: 'Refleksi panggilan hidup, penyusunan Peta Jalan Vokasi 5 tahun, diskusi studi kasus pemilihan jurusan.',
    hadir: '4 / 5 siswa (1 izin ikut lomba olimpiade)',
    refleksi: 'Beberapa siswa masih cemas soal SNBP; perlu sesi konseling pastoral dan penguatan doa.',
  },
];

export const DEFAULT_PRESENSI = [
  {
    id: 'p-1',
    tanggal: '2026-07-20',
    tingkat: 10,
    kelasLabel: 'X-1',
    records: {
      's-10-1': 'H',
      's-10-2': 'H',
      's-10-3': 'H',
      's-10-4': 'H',
      's-10-5': 'H',
    },
  },
  {
    id: 'p-2',
    tanggal: '2026-07-21',
    tingkat: 11,
    kelasLabel: 'XI-1',
    records: {
      's-11-1': 'H',
      's-11-2': 'H',
      's-11-3': 'S',
      's-11-4': 'H',
      's-11-5': 'H',
    },
  },
  {
    id: 'p-3',
    tanggal: '2026-07-22',
    tingkat: 12,
    kelasLabel: 'XII-1',
    records: {
      's-12-1': 'H',
      's-12-2': 'H',
      's-12-3': 'I',
      's-12-4': 'H',
      's-12-5': 'H',
    },
  },
];

export const DEFAULT_NILAI = {
  's-10-1': { tp1: 86, tp2: 88, tp3: 85, pts: 84, pas: 88, sikap: 'A (Sangat Baik)', catatan: 'Aktif memimpin doa dan diskusi.' },
  's-10-2': { tp1: 92, tp2: 90, tp3: 94, pts: 91, pas: 93, sikap: 'A (Sangat Baik)', catatan: 'Menunjukkan empati tinggi dan analisis Alkitab tajam.' },
  's-10-3': { tp1: 78, tp2: 80, tp3: 82, pts: 76, pas: 81, sikap: 'B (Baik)', catatan: 'Perlu konsistensi dalam menyelesaikan LKPD tepat waktu.' },
  's-10-4': { tp1: 89, tp2: 87, tp3: 90, pts: 88, pas: 90, sikap: 'A (Sangat Baik)', catatan: 'Teladan kerja sama tim.' },
  's-10-5': { tp1: 74, tp2: 76, tp3: 79, pts: 75, pas: 78, sikap: 'B (Baik)', catatan: 'Berkembang baik dalam keterbukaan diskusi.' },

  's-11-1': { tp1: 91, tp2: 89, tp3: 92, pts: 90, pas: 92, sikap: 'A (Sangat Baik)', catatan: 'Kritis dan santun dalam moderasi beragama.' },
  's-11-2': { tp1: 84, tp2: 86, tp3: 85, pts: 82, pas: 85, sikap: 'A (Sangat Baik)', catatan: 'Proaktif pada aksi diakonia kelas.' },
  's-11-3': { tp1: 88, tp2: 85, tp3: 87, pts: 86, pas: 89, sikap: 'A (Sangat Baik)', catatan: 'Menonjol dalam esai HAM dan Imago Dei.' },
  's-11-4': { tp1: 79, tp2: 81, tp3: 80, pts: 78, pas: 82, sikap: 'B (Baik)', catatan: 'Perlu penguatan analisis teks Alkitab.' },
  's-11-5': { tp1: 93, tp2: 94, tp3: 91, pts: 92, pas: 95, sikap: 'A (Sangat Baik)', catatan: 'Inspiratif memimpin proyek Eco-Action.' },

  's-12-1': { tp1: 87, tp2: 89, tp3: 88, pts: 86, pas: 90, sikap: 'A (Sangat Baik)', catatan: 'Matang dalam perencanaan vokasi.' },
  's-12-2': { tp1: 94, tp2: 92, tp3: 95, pts: 93, pas: 94, sikap: 'A (Sangat Baik)', catatan: 'Teladan Servant Leadership di kelas dan Rohkris.' },
  's-12-3': { tp1: 85, tp2: 84, tp3: 86, pts: 83, pas: 87, sikap: 'A (Sangat Baik)', catatan: 'Kuat dalam argumentasi etika digital & AI.' },
  's-12-4': { tp1: 90, tp2: 91, tp3: 89, pts: 90, pas: 92, sikap: 'A (Sangat Baik)', catatan: 'Sangat baik dalam mediasi damai dan dialog lintas iman.' },
  's-12-5': { tp1: 81, tp2: 82, tp3: 84, pts: 80, pas: 83, sikap: 'B (Baik)', catatan: 'Terus bertumbuh dalam ketangguhan iman.' },
};

export const DEFAULT_PEMBINAAN = [
  {
    id: 'pb-1',
    tanggal: '2026-07-24',
    namaSiswa: 'Timotius Aditya Halim (XII-1)',
    kategori: 'Konseling Vokasi & Iman',
    ringkasan: 'Siswa berkonsultasi mengenai kegelisahan memilih jurusan kuliah vs harapan orang tua.',
    tindakLanjut: 'Didoakan bersama, diberi panduan dialog sehat dengan orang tua berdasarkan Amsal 16:3.',
    status: 'Selesai Didampingi',
  },
  {
    id: 'pb-2',
    tanggal: '2026-08-03',
    namaSiswa: 'Pengurus Rohkris SMA (X-XII)',
    kategori: 'Pembinaan Persekutuan Pelajar (Rohkris)',
    ringkasan: 'Koordinasi ibadah Jumat siang dan program bakti kasih panti asuhan lintas kelas.',
    tindakLanjut: 'Penyusunan jadwal MC, pemusik, dan pengkhotbah muda tiap pekan.',
    status: 'Berjalan Rutin',
  },
];

// Matriks minggu default untuk PROMES (1-18 minggu efektif per semester)
export const buatDefaultPromesJadwal = (moduls) => {
  const map = {};
  [10, 11, 12].forEach((kelas) => {
    [1, 2].forEach((sem) => {
      const babs = moduls.filter((m) => m.kelas === kelas && m.semester === sem);
      let cursor = 1;
      babs.forEach((b) => {
        const span = Math.max(1, Math.round((b.alokasiJp || 9) / 3));
        const weeks = [];
        for (let i = 0; i < span; i++) {
          if (cursor === 9) cursor++; // Minggu ke-9 dialokasikan untuk PTS/STS
          if (cursor <= 17) {
            weeks.push(cursor);
            cursor++;
          }
        }
        map[b.id] = weeks;
      });
    });
  });
  return map;
};
