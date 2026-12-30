import React, { useRef, useState } from 'react';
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
  Camera,
  Trash2,
  UserCircle2,
} from 'lucide-react';
import { hitungNilaiAkhir } from '../utils/exportHelpers';

export default function DashboardView({
  profil,
  currentUser,
  onUpdateProfilePhoto,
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
  const photoInputRef = useRef(null);
  const [photoMsg, setPhotoMsg] = useState('');

  const roleLabel = currentUser?.role === 'super_admin' ? 'Super Admin' : 'Admin (Guru PAK)';

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoMsg('Pilih file gambar (JPG, PNG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 256;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/jpeg', 0.85);
        onUpdateProfilePhoto?.(compressed);
        setPhotoMsg('Foto profil berhasil diperbarui!');
        setTimeout(() => setPhotoMsg(''), 2500);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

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
      {/* Hero Banner + Input Foto Profil Guru */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-blue-900 to-sky-800 p-6 md:p-8 text-white shadow-lg">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 max-w-3xl">
            {/* Avatar & Upload Foto Profil */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div className="relative group">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white/15 border-2 border-white/30 shadow-lg flex items-center justify-center">
                  {currentUser?.fotoProfil ? (
                    <img
                      src={currentUser.fotoProfil}
                      alt={`Foto ${currentUser.nama}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserCircle2 className="w-14 h-14 text-blue-100/80" />
                  )}
                </div>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  title="Unggah / Ganti Foto Profil"
                  className="absolute -bottom-2 -right-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 p-2 shadow-md transition cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="text-[11px] font-bold text-amber-300 hover:underline cursor-pointer"
                >
                  {currentUser?.fotoProfil ? 'Ganti Foto' : 'Input Foto Profil'}
                </button>
                {currentUser?.fotoProfil && (
                  <button
                    type="button"
                    onClick={() => onUpdateProfilePhoto?.('')}
                    title="Hapus Foto Profil"
                    className="text-rose-200 hover:text-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {photoMsg && (
                <span className="text-[10px] font-semibold bg-emerald-500/30 border border-emerald-300/40 rounded-md px-2 py-0.5 text-emerald-100">
                  {photoMsg}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                SIAP-PAK-BP-SMA • {roleLabel} • TA {profil.tahunPelajaran}
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Selamat Datang, {currentUser?.nama || profil.namaGuru}
              </h1>
              <p className="text-sm md:text-base text-blue-100 leading-relaxed">
                Pusat Perangkat Ajar lengkap Pendidikan Agama Kristen dan Budi Pekerti (CP, TP, ATP, KKTP, Modul Ajar, Materi Alkitabiah, LKPD) serta Administrasi Guru SMA/SMK Kelas X, XI, dan XII di{' '}
                <span className="font-semibold text-white">{profil.namaSekolah}</span>.
              </p>
            </div>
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
          <h2 className="text-base font-bold text-slate-800 mb-4">Akses Cepat Administrasi Guru PAK &amp; BP</h2>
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
      </div>

      {/* Footer Info */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="rounded-xl bg-white border border-slate-200 p-3">
          <Users className="w-4 h-4 mx-auto text-blue-600 mb-1" />
          <div className="text-lg font-extrabold text-slate-800">{siswa.length}</div>
          <div className="text-[11px] text-slate-500">Total Siswa Terdaftar</div>
        </div>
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
        <div className="rounded-xl bg-white border border-slate-200 p-3">
          <HeartHandshake className="w-4 h-4 mx-auto text-rose-600 mb-1" />
          <div className="text-lg font-extrabold text-slate-800">{pembinaan.length}</div>
          <div className="text-[11px] text-slate-500">Log Konseling &amp; Rohkris</div>
        </div>
      </div>
    </div>
  );
}
