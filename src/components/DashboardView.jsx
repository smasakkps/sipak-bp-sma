import React from 'react';
import {
  BookOpen,
  FileCheck2,
  CalendarRange,
  ClipboardList,
  Users,
  GraduationCap,
  Award,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { hitungNilaiAkhir } from '../utils/exportHelpers';

export default function DashboardView({
  profil,
  currentUser,
  moduls,
  siswa,
  jurnal,
  nilai,
  bankSoal,
  pembinaan,
  selectedKelas,
  setSelectedKelas,
  onNavigate,
}) {
  const isUserRole = currentUser?.role === 'user';
  const roleLabel =
    currentUser?.role === 'super_admin'
      ? 'Super Admin'
      : currentUser?.role === 'admin'
      ? 'Admin (Guru PAK)'
      : 'User (Siswa / Pembaca)';
  const getStatsKelas = (k) => {
    const list = moduls.filter((m) => m.kelas === k);
    const totalJp = list.reduce((acc, m) => acc + (Number(m.alokasiJp) || 0), 0);
    const sList = siswa.filter((s) => s.tingkat === k);
    const tuntasCount = sList.filter((s) => hitungNilaiAkhir(nilai[s.id]).tuntas).length;
    return {
      babCount: list.length,
      totalJp,
      siswaCount: sList.length,
      tuntasCount,
      fase: k === 10 ? 'Fase E' : 'Fase F',
    };
  };

  const k10 = getStatsKelas(10);
  const k11 = getStatsKelas(11);
  const k12 = getStatsKelas(12);

  const checklistAdmin = [
    { label: 'Capaian Pembelajaran (CP BSKAP 032/2024)', siap: true, tab: 'kurikulum' },
    { label: `TP & Alur Tujuan Pembelajaran (${moduls.length} Bab X-XII)`, siap: moduls.length >= 30, tab: 'kurikulum' },
    { label: 'KKTP (Deskripsi, Rubrik 4 Level & Interval)', siap: true, tab: 'kurikulum' },
    { label: 'Modul Ajar, Materi & LKPD Lengkap', siap: moduls.length > 0, tab: 'modul' },
    { label: 'Program Tahunan (PROTA) & PROMES', siap: true, tab: 'prota' },
    { label: `Jurnal Mengajar Harian (${jurnal.length} entri)`, siap: jurnal.length > 0, tab: 'admin' },
    { label: `Bank Soal & Kisi-Kisi (${bankSoal.length} soal)`, siap: bankSoal.length > 0, tab: 'admin' },
    { label: `Catatan Pembinaan Rohani & Konseling (${pembinaan.length})`, siap: pembinaan.length > 0, tab: 'admin' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-blue-900 to-sky-800 p-6 md:p-8 text-white shadow-lg">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              SIAP-PAK-BP-SMA • {roleLabel} • TA {profil.tahunPelajaran}
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Selamat Datang, {currentUser?.nama || profil.namaGuru}
            </h1>
            <p className="text-sm md:text-base text-blue-100 leading-relaxed">
              {isUserRole
                ? 'Portal pembelajaran Pendidikan Agama Kristen dan Budi Pekerti (CP, TP, ATP, Materi Ajar, Ayat Alkitab, LKPD, dan Latihan Soal) untuk SMA/SMK Kelas X, XI, dan XII di '
                : 'Pusat Perangkat Ajar lengkap Pendidikan Agama Kristen dan Budi Pekerti (CP, TP, ATP, KKTP, Modul Ajar, Materi Alkitabiah, LKPD) serta Administrasi Guru SMA/SMK Kelas X, XI, dan XII di '}
              <span className="font-semibold text-white">{profil.namaSekolah}</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              onClick={() => onNavigate('modul')}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-4 py-2.5 text-sm shadow transition cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Buka Modul Ajar
            </button>
            <button
              onClick={() => onNavigate('kurikulum')}
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold px-4 py-2.5 text-sm border border-white/25 transition cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              CP / TP / ATP / KKTP
            </button>
          </div>
        </div>
      </div>

      {/* Ringkasan per Jenjang Kelas X, XI, XII */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-slate-800">Ringkasan Perangkat Ajar per Jenjang (Kelas X – XII)</h2>
          <span className="text-xs text-slate-500">Klik kartu kelas untuk memfokuskan jenjang aktif</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { kelas: 10, data: k10, warna: 'from-blue-600 to-indigo-600', ring: 'ring-blue-500', topik: 'Kedewasaan Holistik, Keluarga, Toleransi & Ekologi Dasar' },
            { kelas: 11, data: k11, warna: 'from-emerald-600 to-teal-600', ring: 'ring-emerald-500', topik: 'HAM, Multikulturalisme, Panggilan Gereja, IPTEK & Moderasi' },
            { kelas: 12, data: k12, warna: 'from-violet-600 to-purple-700', ring: 'ring-violet-500', topik: 'Vokasi, Shalom, Servant Leadership, AI & Dialog Lintas Iman' },
          ].map(({ kelas, data, warna, ring, topik }) => {
            const aktif = selectedKelas === kelas;
            return (
              <div
                key={kelas}
                onClick={() => setSelectedKelas(kelas)}
                className={`group rounded-2xl bg-white p-5 border transition cursor-pointer shadow-sm hover:shadow-md ${
                  aktif ? `border-transparent ring-2 ${ring}` : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={`inline-block rounded-lg bg-gradient-to-r ${warna} px-2.5 py-1 text-xs font-bold text-white`}>
                      Kelas {kelas} • {data.fase}
                    </span>
                    <h3 className="mt-2.5 text-lg font-bold text-slate-900">
                      {data.babCount} Modul / Bab Lengkap
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{topik}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-slate-800">{data.totalJp}</span>
                    <p className="text-[11px] font-medium text-slate-500">Total JP</p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-600">
                    Siswa terdaftar: <strong>{data.siswaCount}</strong> • Tuntas KKTP:{' '}
                    <strong className="text-emerald-700">{data.tuntasCount}/{data.siswaCount}</strong>
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedKelas(kelas);
                      onNavigate('modul');
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 group-hover:translate-x-0.5 transition cursor-pointer"
                  >
                    Materi <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Menu Cepat Administrasi + Status Kelengkapan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 mb-4">
            {isUserRole ? 'Menu Belajar Siswa PAK & BP' : 'Akses Cepat Administrasi Guru PAK & BP'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                title: 'CP, TP, ATP & KKTP',
                desc: 'Capaian Pembelajaran resmi, Alur Tujuan, & Rubrik KKTP 4 level',
                icon: FileCheck2,
                color: 'bg-blue-50 text-blue-700',
                target: 'kurikulum',
              },
              {
                title: 'Materi & Modul Ajar',
                desc: '34 Modul lengkap Kelas 10–12 + LKPD + Mode Presentasi',
                icon: BookOpen,
                color: 'bg-indigo-50 text-indigo-700',
                target: 'modul',
              },
              {
                title: 'PROTA & PROMES Interaktif',
                desc: 'Distribusi JP tahunan & matriks jadwal mingguan semester',
                icon: CalendarRange,
                color: 'bg-emerald-50 text-emerald-700',
                target: 'prota',
              },
              ...(!isUserRole
                ? [
                    {
                      title: 'Jurnal Mengajar & Presensi',
                      desc: 'Agenda harian kelas, rekap hadir/sakit/izin/alfa siswa',
                      icon: ClipboardList,
                      color: 'bg-amber-50 text-amber-700',
                      target: 'admin',
                    },
                    {
                      title: 'Buku Nilai & Rapor KKTP',
                      desc: 'Nilai TP, PTS, PAS, Predikat KKTP, & Deskripsi Rapor otomatis',
                      icon: Award,
                      color: 'bg-purple-50 text-purple-700',
                      target: 'admin',
                      subTab: 'nilai',
                    },
                    {
                      title: 'Bank Soal & Konseling Pastoral',
                      desc: 'Kumpulan soal HOTS Alkitabiah & catatan pembinaan Rohkris',
                      icon: HeartHandshake,
                      color: 'bg-rose-50 text-rose-700',
                      target: 'admin',
                      subTab: 'soal',
                    },
                  ]
                : [
                    {
                      title: 'Latihan Soal & Kisi-Kisi',
                      desc: 'Kumpulan soal Pilihan Ganda & Uraian HOTS Kelas 10–12',
                      icon: GraduationCap,
                      color: 'bg-rose-50 text-rose-700',
                      target: 'admin',
                      subTab: 'soal',
                    },
                  ]),
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  onClick={() => onNavigate(item.target, item.subTab)}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-300 hover:bg-blue-50/40 transition cursor-pointer"
                >
                  <div className={`rounded-xl p-2.5 shrink-0 ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Checklist Kelengkapan Administrasi */}
        {!isUserRole ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-slate-800">Kelengkapan Administrasi</h2>
                <span className="rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5">
                  {checklistAdmin.filter((c) => c.siap).length}/{checklistAdmin.length} Siap
                </span>
              </div>
              <ul className="space-y-2.5">
                {checklistAdmin.map((c) => (
                  <li
                    key={c.label}
                    onClick={() => onNavigate(c.tab)}
                    className="flex items-center gap-2.5 text-xs text-slate-700 hover:text-blue-700 cursor-pointer"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${c.siap ? 'text-emerald-600' : 'text-slate-300'}`}
                    />
                    <span>{c.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Jurnal Mengajar Terbaru
              </h3>
              {jurnal.slice(0, 2).map((j) => (
                <div key={j.id} className="mb-2 last:mb-0 rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-blue-700">
                    <span>Kelas {j.kelasLabel} • TP {j.kodeTp}</span>
                    <span className="text-slate-400">{j.tanggal}</span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium mt-0.5 line-clamp-1">{j.materi}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-800 mb-2">Panduan Belajar SIAP-PAK-BP-SMA</h2>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                Anda masuk sebagai <strong>User (Siswa / Pembaca)</strong>. Anda dapat membaca seluruh Capaian Pembelajaran, materi Alkitabiah 34 Bab, LKPD, jadwal semester, serta berlatih soal.
              </p>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                <strong>Ayat Pedoman Belajar:</strong>
                <p className="font-bible italic mt-1">
                  “Takut akan TUHAN adalah permulaan pengetahuan, tetapi orang bodoh menghina hikmat dan didikan.” (Amsal 1:7)
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('modul')}
              className="mt-4 w-full rounded-xl bg-blue-700 hover:bg-blue-800 text-white py-2.5 text-xs font-bold cursor-pointer"
            >
              Mulai Belajar Kelas {selectedKelas} →
            </button>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className={`grid grid-cols-2 ${isUserRole ? 'sm:grid-cols-2' : 'sm:grid-cols-4'} gap-3 text-center`}>
        {!isUserRole && (
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <Users className="w-4 h-4 mx-auto text-blue-600 mb-1" />
            <div className="text-lg font-extrabold text-slate-800">{siswa.length}</div>
            <div className="text-[11px] text-slate-500">Total Siswa Terdaftar</div>
          </div>
        )}
        <div className="rounded-xl bg-white border border-slate-200 p-3">
          <BookOpen className="w-4 h-4 mx-auto text-indigo-600 mb-1" />
          <div className="text-lg font-extrabold text-slate-800">{moduls.length}</div>
          <div className="text-[11px] text-slate-500">Total Modul Ajar (X–XII)</div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-3">
          <GraduationCap className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
          <div className="text-lg font-extrabold text-slate-800">{bankSoal.length}</div>
          <div className="text-[11px] text-slate-500">Koleksi Bank Soal</div>
        </div>
        {!isUserRole && (
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <HeartHandshake className="w-4 h-4 mx-auto text-rose-600 mb-1" />
            <div className="text-lg font-extrabold text-slate-800">{pembinaan.length}</div>
            <div className="text-[11px] text-slate-500">Log Konseling &amp; Rohkris</div>
          </div>
        )}
      </div>
    </div>
  );
}
