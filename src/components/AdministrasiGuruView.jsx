import React, { useState } from 'react';
import {
  ClipboardList,
  Users,
  Award,
  FileQuestion,
  HeartHandshake,
  Plus,
  Trash2,
  Printer,
  Download,
  Copy,
  Check,
  Eye,
  EyeOff,
  X,
} from 'lucide-react';
import { KopSuratPrint, TandaTanganPrint } from './KopSuratPrint';
import {
  hitungNilaiAkhir,
  buatDeskripsiRapor,
  exportCsv,
  exportWordDoc,
  escapeHtml,
} from '../utils/exportHelpers';

export default function AdministrasiGuruView({
  profil,
  moduls,
  selectedKelas,
  setSelectedKelas,
  initialSubTab,
  onChangeSubTab,
  jurnal,
  setJurnal,
  siswa,
  setSiswa,
  presensi,
  setPresensi,
  nilai,
  setNilai,
  bankSoal,
  setBankSoal,
  pembinaan,
  setPembinaan,
  isReadOnly = false,
}) {
  const subTab = isReadOnly ? 'soal' : initialSubTab || 'jurnal';
  const setSubTab = (tab) => {
    if (onChangeSubTab) onChangeSubTab(tab);
  };
  const [copiedId, setCopiedId] = useState(null);

  // Jurnal form state
  const [showJurnalModal, setShowJurnalModal] = useState(false);
  const [jForm, setJForm] = useState(() => ({
    tanggal: new Date().toISOString().slice(0, 10),
    tingkat: selectedKelas,
    kelasLabel: `${selectedKelas}-1`,
    jamKe: '1-3',
    kodeTp: `${selectedKelas}.1.1`,
    materi: '',
    kegiatan: '',
    hadir: 'Hadir penuh',
    refleksi: '',
  }));

  // Siswa & Presensi state
  const [newSiswa, setNewSiswa] = useState({ nis: '', nama: '', kelasLabel: `${selectedKelas}-1`, tingkat: selectedKelas });
  const [presensiTanggal, setPresensiTanggal] = useState(() => new Date().toISOString().slice(0, 10));
  const [presensiDraft, setPresensiDraft] = useState({});

  // Bank Soal state
  const [showKunci, setShowKunci] = useState(true);
  const [showSoalModal, setShowSoalModal] = useState(false);
  const [soalForm, setSoalForm] = useState({
    kelas: selectedKelas,
    semester: 1,
    kodeTp: `${selectedKelas}.1.1`,
    elemen: 'Allah Berkarya',
    jenis: 'Pilihan Ganda',
    level: 'C4 (Analisis)',
    pertanyaan: '',
    opsiA: '',
    opsiB: '',
    opsiC: '',
    opsiD: '',
    opsiE: '',
    kunci: '',
    pembahasan: '',
  });

  // Pembinaan state
  const [showPembinaanModal, setShowPembinaanModal] = useState(false);
  const [pbForm, setPbForm] = useState(() => ({
    tanggal: new Date().toISOString().slice(0, 10),
    namaSiswa: '',
    kategori: 'Konseling Pastoral Pribadi',
    ringkasan: '',
    tindakLanjut: '',
    status: 'Dalam Pendampingan',
  }));

  const siswaKelas = siswa.filter((s) => s.tingkat === selectedKelas);
  const jurnalKelas = jurnal.filter((j) => j.tingkat === selectedKelas);
  const soalKelas = bankSoal.filter((q) => q.kelas === selectedKelas);
  const modulsKelas = moduls.filter((m) => m.kelas === selectedKelas);

  // Handlers Jurnal
  const handleAddJurnal = (e) => {
    e.preventDefault();
    const item = { id: `j-${Date.now()}`, ...jForm, tingkat: Number(jForm.tingkat) };
    setJurnal([item, ...jurnal]);
    setShowJurnalModal(false);
  };

  // Handlers Siswa & Presensi
  const handleAddSiswa = (e) => {
    e.preventDefault();
    if (!newSiswa.nama.trim()) return;
    const item = {
      id: `s-${Date.now()}`,
      nis: newSiswa.nis || String(Math.floor(100000 + Math.random() * 899999)),
      nama: newSiswa.nama.trim(),
      kelasLabel: newSiswa.kelasLabel.trim() || `${selectedKelas}-1`,
      tingkat: selectedKelas,
    };
    setSiswa([...siswa, item]);
    setNewSiswa({ nis: '', nama: '', kelasLabel: `${selectedKelas}-1`, tingkat: selectedKelas });
  };

  const handleSimpanPresensi = () => {
    if (siswaKelas.length === 0) return;
    const records = {};
    siswaKelas.forEach((s) => {
      records[s.id] = presensiDraft[s.id] || 'H';
    });
    const newEntry = {
      id: `p-${Date.now()}`,
      tanggal: presensiTanggal,
      tingkat: selectedKelas,
      kelasLabel: siswaKelas[0]?.kelasLabel || `${selectedKelas}-1`,
      records,
    };
    setPresensi([newEntry, ...presensi]);
    alert(`Presensi kelas ${selectedKelas} tanggal ${presensiTanggal} berhasil disimpan.`);
  };

  const getRekapSiswa = (siswaId) => {
    const list = presensi.filter((p) => p.tingkat === selectedKelas && p.records[siswaId]);
    const H = list.filter((p) => p.records[siswaId] === 'H').length;
    const S = list.filter((p) => p.records[siswaId] === 'S').length;
    const I = list.filter((p) => p.records[siswaId] === 'I').length;
    const A = list.filter((p) => p.records[siswaId] === 'A').length;
    const total = list.length;
    const persen = total > 0 ? Math.round((H / total) * 100) : 100;
    return { H, S, I, A, total, persen };
  };

  // Handlers Nilai
  const updateNilaiField = (siswaId, field, value) => {
    const prev = nilai[siswaId] || { tp1: 80, tp2: 80, tp3: 80, pts: 80, pas: 80, sikap: 'B (Baik)', catatan: '' };
    setNilai({
      ...nilai,
      [siswaId]: {
        ...prev,
        [field]: field === 'sikap' || field === 'catatan' ? value : Math.max(0, Math.min(100, Number(value) || 0)),
      },
    });
  };

  const copyDeskripsi = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // Handlers Soal
  const handleAddSoal = (e) => {
    e.preventDefault();
    const opsi =
      soalForm.jenis === 'Pilihan Ganda'
        ? [soalForm.opsiA, soalForm.opsiB, soalForm.opsiC, soalForm.opsiD, soalForm.opsiE].filter(Boolean)
        : [];
    const item = {
      id: `soal-${Date.now()}`,
      kelas: Number(soalForm.kelas),
      semester: Number(soalForm.semester),
      kodeTp: soalForm.kodeTp,
      elemen: soalForm.elemen,
      jenis: soalForm.jenis,
      level: soalForm.level,
      pertanyaan: soalForm.pertanyaan,
      opsi,
      kunci: soalForm.kunci,
      pembahasan: soalForm.pembahasan,
    };
    setBankSoal([item, ...bankSoal]);
    setShowSoalModal(false);
  };

  const handleExportSoalWord = () => {
    const htmlList = soalKelas
      .map(
        (q, i) => `
        <div style="margin-bottom:12px;">
          <p><strong>${i + 1}. [${escapeHtml(q.kodeTp)} • ${escapeHtml(q.jenis)} • ${escapeHtml(q.level)}]</strong><br/>
          ${escapeHtml(q.pertanyaan)}</p>
          ${
            q.opsi?.length
              ? `<ul>${q.opsi.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>`
              : ''
          }
          ${
            showKunci
              ? `<p style="background:#f1f5f9;padding:6px"><strong>Kunci:</strong> ${escapeHtml(q.kunci)}<br/><em>Pembahasan: ${escapeHtml(q.pembahasan)}</em></p>`
              : ''
          }
        </div>`
      )
      .join('');
    exportWordDoc(
      `Bank_Soal_PAK_Kelas_${selectedKelas}`,
      `NASKAH SOAL & KISI-KISI PAK & BP KELAS ${selectedKelas}`,
      `<p class="doc-sub">Tahun Pelajaran ${escapeHtml(profil.tahunPelajaran)}</p>${htmlList}`,
      profil
    );
  };

  // Handlers Pembinaan
  const handleAddPembinaan = (e) => {
    e.preventDefault();
    setPembinaan([{ id: `pb-${Date.now()}`, ...pbForm }, ...pembinaan]);
    setShowPembinaanModal(false);
  };

  return (
    <div className="space-y-5">
      <KopSuratPrint
        profil={profil}
        judul={`ADMINISTRASI GURU PAK & BP — ${
          subTab === 'jurnal'
            ? `JURNAL MENGAJAR KELAS ${selectedKelas}`
            : subTab === 'presensi'
            ? `DAFTAR HADIR SISWA KELAS ${selectedKelas}`
            : subTab === 'nilai'
            ? `BUKU NILAI & CAPAIAN KKTP KELAS ${selectedKelas}`
            : subTab === 'soal'
            ? `BANK SOAL & ASESMEN KELAS ${selectedKelas}`
            : 'CATATAN PEMBINAAN ROHANI & KONSELING PASTORAL'
        }`}
        subjudul={`Tahun Pelajaran ${profil.tahunPelajaran} • Guru: ${profil.namaGuru}`}
      />

      {/* Top Navigation */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'jurnal', label: 'Jurnal Mengajar', icon: ClipboardList },
            { id: 'presensi', label: 'Presensi & Siswa', icon: Users },
            { id: 'nilai', label: 'Buku Nilai & Rapor', icon: Award },
            { id: 'soal', label: 'Bank Soal & Kisi-Kisi', icon: FileQuestion },
            { id: 'pembinaan', label: 'Konseling & Rohkris', icon: HeartHandshake },
          ]
            .filter((t) => (isReadOnly ? t.id === 'soal' : true))
            .map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                  subTab === t.id
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {subTab !== 'pembinaan' && (
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              {[10, 11, 12].map((k) => (
                <button
                  key={k}
                  onClick={() => setSelectedKelas(k)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    selectedKelas === k ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Kelas {k}
                </button>
              ))}
            </div>
          )}
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Cetak
          </button>
        </div>
      </div>

      {/* 1. JURNAL MENGAJAR */}
      {subTab === 'jurnal' && (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-800">
              Agenda / Jurnal Mengajar Harian — Kelas {selectedKelas} ({jurnalKelas.length} Entri)
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  exportCsv(
                    `Jurnal_Mengajar_K${selectedKelas}`,
                    ['Tanggal', 'Kelas', 'Jam Ke', 'Kode TP', 'Materi', 'Kegiatan', 'Kehadiran', 'Refleksi'],
                    jurnalKelas.map((j) => [j.tanggal, j.kelasLabel, j.jamKe, j.kodeTp, j.materi, j.kegiatan, j.hadir, j.refleksi])
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 px-3 py-2 text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Ekspor CSV
              </button>
              <button
                onClick={() => {
                  setJForm({
                    ...jForm,
                    tingkat: selectedKelas,
                    kelasLabel: `${selectedKelas}-1`,
                    kodeTp: modulsKelas[0]?.kodeTp || `${selectedKelas}.1.1`,
                    materi: modulsKelas[0]?.judul || '',
                  });
                  setShowJurnalModal(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Catat Jurnal Baru
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <th className="p-3 w-28">Tanggal</th>
                    <th className="p-3 w-24">Kelas / Jam</th>
                    <th className="p-3 w-20">TP</th>
                    <th className="p-3">Materi &amp; Kegiatan Pembelajaran</th>
                    <th className="p-3">Kehadiran &amp; Refleksi Guru</th>
                    <th className="no-print p-3 w-14 text-center">Hapus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {jurnalKelas.map((j) => (
                    <tr key={j.id} className="hover:bg-slate-50">
                      <td className="p-3 font-semibold text-slate-800 align-top">{j.tanggal}</td>
                      <td className="p-3 align-top">
                        <span className="font-bold text-blue-800">{j.kelasLabel}</span>
                        <div className="text-[11px] text-slate-500">Jam {j.jamKe}</div>
                      </td>
                      <td className="p-3 align-top font-bold text-indigo-800">{j.kodeTp}</td>
                      <td className="p-3 align-top">
                        <div className="font-bold text-slate-900">{j.materi}</div>
                        <p className="text-slate-600 mt-0.5">{j.kegiatan}</p>
                      </td>
                      <td className="p-3 align-top">
                        <div className="font-semibold text-emerald-700">{j.hadir}</div>
                        <p className="text-slate-600 italic mt-0.5">{j.refleksi}</p>
                      </td>
                      <td className="no-print p-3 align-top text-center">
                        <button
                          onClick={() => setJurnal(jurnal.filter((x) => x.id !== j.id))}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {jurnalKelas.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-slate-500">
                        Belum ada catatan jurnal untuk Kelas {selectedKelas}. Klik "Catat Jurnal Baru".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. PRESENSI & DATA SISWA */}
      {subTab === 'presensi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-4">
            <div className="no-print bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-slate-700">Tanggal Pertemuan:</label>
                <input
                  type="date"
                  value={presensiTanggal}
                  onChange={(e) => setPresensiTanggal(e.target.value)}
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    exportCsv(
                      `Rekap_Presensi_K${selectedKelas}`,
                      ['NIS', 'Nama Siswa', 'Kelas', 'Hadir', 'Sakit', 'Izin', 'Alfa', '% Kehadiran'],
                      siswaKelas.map((s) => {
                        const r = getRekapSiswa(s.id);
                        return [s.nis, s.nama, s.kelasLabel, r.H, r.S, r.I, r.A, `${r.persen}%`];
                      })
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 px-3 py-1.5 text-xs font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Ekspor CSV
                </button>
                <button
                  onClick={handleSimpanPresensi}
                  className="rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                >
                  Simpan Presensi Hari Ini
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-shadow-none">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <th className="p-3 w-20">NIS</th>
                    <th className="p-3">Nama Peserta Didik</th>
                    <th className="p-3 w-20">Rombel</th>
                    <th className="no-print p-3 text-center">Status Pertemuan ({presensiTanggal})</th>
                    <th className="p-3 text-center">Rekap (H/S/I/A)</th>
                    <th className="p-3 text-center">% Hadir</th>
                    <th className="no-print p-3 w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {siswaKelas.map((s) => {
                    const statusNow = presensiDraft[s.id] || 'H';
                    const r = getRekapSiswa(s.id);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono text-slate-600">{s.nis}</td>
                        <td className="p-3 font-bold text-slate-900">{s.nama}</td>
                        <td className="p-3 text-slate-600">{s.kelasLabel}</td>
                        <td className="no-print p-3 text-center">
                          <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden">
                            {['H', 'S', 'I', 'A'].map((st) => (
                              <button
                                key={st}
                                onClick={() => setPresensiDraft({ ...presensiDraft, [s.id]: st })}
                                className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                  statusNow === st
                                    ? st === 'H'
                                      ? 'bg-emerald-600 text-white'
                                      : st === 'S'
                                      ? 'bg-amber-500 text-white'
                                      : st === 'I'
                                      ? 'bg-sky-600 text-white'
                                      : 'bg-rose-600 text-white'
                                    : 'bg-white text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </td>
                        <td className="p-3 text-center font-medium text-slate-700">
                          {r.H} / {r.S} / {r.I} / {r.A}
                        </td>
                        <td className="p-3 text-center">
                          <span className="rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 font-bold">
                            {r.persen}%
                          </span>
                        </td>
                        <td className="no-print p-3 text-center">
                          <button
                            onClick={() => setSiswa(siswa.filter((x) => x.id !== s.id))}
                            title="Hapus siswa"
                            className="text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tambah Siswa Baru */}
          <div className="no-print lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-3">Tambah Peserta Didik (Kelas {selectedKelas})</h3>
              <form onSubmit={handleAddSiswa} className="space-y-2.5 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">NIS</label>
                  <input
                    placeholder="Contoh: 261006"
                    value={newSiswa.nis}
                    onChange={(e) => setNewSiswa({ ...newSiswa, nis: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap Siswa</label>
                  <input
                    required
                    placeholder="Nama siswa Kristen"
                    value={newSiswa.nama}
                    onChange={(e) => setNewSiswa({ ...newSiswa, nama: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Rombel / Kelas</label>
                  <input
                    placeholder={`Contoh: ${selectedKelas}-1 atau ${selectedKelas} IPA 2`}
                    value={newSiswa.kelasLabel}
                    onChange={(e) => setNewSiswa({ ...newSiswa, kelasLabel: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-700 hover:bg-blue-800 text-white py-2 font-bold cursor-pointer"
                >
                  + Tambahkan ke Daftar Kelas
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Riwayat Presensi Kelas {selectedKelas}</h3>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {presensi
                  .filter((p) => p.tingkat === selectedKelas)
                  .map((p) => {
                    const vals = Object.values(p.records);
                    const hadir = vals.filter((v) => v === 'H').length;
                    return (
                      <div key={p.id} className="flex items-center justify-between text-xs rounded-lg bg-slate-50 px-3 py-2">
                        <span className="font-semibold text-slate-800">{p.tanggal}</span>
                        <span className="text-emerald-700 font-bold">
                          Hadir {hadir}/{vals.length}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. BUKU NILAI & RAPOR KKTP */}
      {subTab === 'nilai' && (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Buku Nilai Sumatif, KKTP &amp; Generator Deskripsi Rapor — Kelas {selectedKelas}
              </h2>
              <p className="text-xs text-slate-500">
                Nilai Akhir dihitung otomatis: 60% Rata-rata TP + 20% STS/PTS + 20% SAS/PAS.
              </p>
            </div>
            <button
              onClick={() =>
                exportCsv(
                  `Buku_Nilai_PAK_K${selectedKelas}`,
                  ['NIS', 'Nama', 'Rombel', 'TP1', 'TP2', 'TP3', 'PTS', 'PAS', 'Nilai Akhir', 'Predikat KKTP', 'Sikap', 'Deskripsi Rapor'],
                  siswaKelas.map((s) => {
                    const n = nilai[s.id] || {};
                    const h = hitungNilaiAkhir(n);
                    return [
                      s.nis,
                      s.nama,
                      s.kelasLabel,
                      n.tp1 ?? 80,
                      n.tp2 ?? 80,
                      n.tp3 ?? 80,
                      n.pts ?? 80,
                      n.pas ?? 80,
                      h.akhir,
                      h.predikat,
                      n.sikap || 'B',
                      buatDeskripsiRapor(s.nama, selectedKelas, h),
                    ];
                  })
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 px-3.5 py-2 text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Ekspor Nilai &amp; Rapor CSV
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <th className="p-3 min-w-[180px]">Nama Siswa</th>
                    <th className="p-2 text-center w-16">TP 1</th>
                    <th className="p-2 text-center w-16">TP 2</th>
                    <th className="p-2 text-center w-16">TP 3</th>
                    <th className="p-2 text-center w-16">PTS</th>
                    <th className="p-2 text-center w-16">PAS</th>
                    <th className="p-2 text-center w-20">Akhir</th>
                    <th className="p-2 text-center w-28">Level KKTP</th>
                    <th className="p-2 min-w-[260px]">Deskripsi Capaian Rapor (Otomatis)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {siswaKelas.map((s) => {
                    const n = nilai[s.id] || { tp1: 80, tp2: 80, tp3: 80, pts: 80, pas: 80, sikap: 'B (Baik)' };
                    const h = hitungNilaiAkhir(n);
                    const deskripsi = buatDeskripsiRapor(s.nama, selectedKelas, h);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50">
                        <td className="p-3 align-top">
                          <div className="font-bold text-slate-900">{s.nama}</div>
                          <div className="text-[11px] text-slate-500">
                            {s.kelasLabel} • Sikap: {n.sikap || 'B'}
                          </div>
                        </td>
                        {['tp1', 'tp2', 'tp3', 'pts', 'pas'].map((f) => (
                          <td key={f} className="p-2 align-top text-center">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={n[f] ?? 80}
                              onChange={(e) => updateNilaiField(s.id, f, e.target.value)}
                              className="w-14 rounded-lg border border-slate-300 px-1.5 py-1 text-center font-semibold print:border-none"
                            />
                          </td>
                        ))}
                        <td className="p-2 align-top text-center font-extrabold text-base text-slate-900">{h.akhir}</td>
                        <td className="p-2 align-top text-center">
                          <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${h.badgeClass}`}>
                            {h.predikat}
                          </span>
                        </td>
                        <td className="p-2 align-top">
                          <p className="text-[11px] text-slate-700 leading-relaxed">{deskripsi}</p>
                          <button
                            onClick={() => copyDeskripsi(s.id, deskripsi)}
                            className="no-print mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline cursor-pointer"
                          >
                            {copiedId === s.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            {copiedId === s.id ? 'Tersalin!' : 'Salin Deskripsi'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. BANK SOAL & KISI-KISI */}
      {subTab === 'soal' && (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Bank Soal &amp; Kisi-Kisi Asesmen — Kelas {selectedKelas} ({soalKelas.length} Butir)
              </h2>
              <p className="text-xs text-slate-500">
                Sembunyikan kunci jawaban saat mencetak naskah ujian untuk siswa.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowKunci(!showKunci)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
              >
                {showKunci ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showKunci ? 'Mode Siswa (Sembunyikan Kunci)' : 'Tampilkan Kunci & Pembahasan'}
              </button>
              <button
                onClick={handleExportSoalWord}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 px-3 py-2 text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Word
              </button>
              {!isReadOnly && (
                <button
                  onClick={() => {
                    setSoalForm({ ...soalForm, kelas: selectedKelas, kodeTp: modulsKelas[0]?.kodeTp || `${selectedKelas}.1.1` });
                    setShowSoalModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Tambah Soal
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {soalKelas.map((q, idx) => (
              <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm print-break-inside-avoid print-shadow-none">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    <span className="rounded-md bg-slate-900 text-white px-2 py-0.5">No. {idx + 1}</span>
                    <span className="rounded-md bg-blue-100 text-blue-800 px-2 py-0.5">TP {q.kodeTp}</span>
                    <span className="rounded-md bg-indigo-50 text-indigo-800 px-2 py-0.5">{q.jenis}</span>
                    <span className="rounded-md bg-amber-50 text-amber-900 px-2 py-0.5">{q.level}</span>
                  </div>
                  {!isReadOnly && (
                    <button
                      onClick={() => setBankSoal(bankSoal.filter((x) => x.id !== q.id))}
                      className="no-print text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <p className="text-sm font-medium text-slate-900 leading-relaxed">{q.pertanyaan}</p>

                {q.opsi && q.opsi.length > 0 && (
                  <ul className="mt-2.5 space-y-1 text-xs text-slate-700 pl-2">
                    {q.opsi.map((op, i) => (
                      <li key={i}>{op}</li>
                    ))}
                  </ul>
                )}

                {showKunci && (
                  <div className="mt-3 rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 text-xs">
                    <div className="font-bold text-emerald-900">Kunci Jawaban: {q.kunci}</div>
                    {q.pembahasan && <p className="text-slate-700 mt-1">Pembahasan: {q.pembahasan}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. PEMBINAAN ROHANI & KONSELING PASTORAL */}
      {subTab === 'pembinaan' && (
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Catatan Pembinaan Rohani, Konseling Pastoral &amp; Rohkris (Kelas X–XII)
              </h2>
              <p className="text-xs text-slate-500">
                Dokumentasi pendampingan iman, konseling pribadi siswa, dan agenda Persekutuan Pelajar Kristen (Rohkris).
              </p>
            </div>
            <button
              onClick={() => setShowPembinaanModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Catat Pembinaan / Konseling
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pembinaan.map((pb) => (
              <div key={pb.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm print-break-inside-avoid">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-bold px-2.5 py-0.5">
                      {pb.kategori}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 mt-1.5">{pb.namaSiswa}</h3>
                    <span className="text-[11px] text-slate-500">{pb.tanggal}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2 py-0.5">
                      {pb.status}
                    </span>
                    <button
                      onClick={() => setPembinaan(pembinaan.filter((x) => x.id !== pb.id))}
                      className="no-print text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-700 mt-3 leading-relaxed">
                  <strong>Pokok Pembinaan:</strong> {pb.ringkasan}
                </p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  <strong>Tindak Lanjut &amp; Doa:</strong> {pb.tindakLanjut}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <TandaTanganPrint profil={profil} />

      {/* Modal Tambah Jurnal */}
      {showJurnalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">Catat Jurnal Mengajar Baru</h3>
              <button onClick={() => setShowJurnalModal(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddJurnal} className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold mb-1">Tanggal</label>
                  <input
                    type="date"
                    required
                    value={jForm.tanggal}
                    onChange={(e) => setJForm({ ...jForm, tanggal: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Rombel</label>
                  <input
                    required
                    value={jForm.kelasLabel}
                    onChange={(e) => setJForm({ ...jForm, kelasLabel: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Jam Ke-</label>
                  <input
                    required
                    value={jForm.jamKe}
                    onChange={(e) => setJForm({ ...jForm, jamKe: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Pilih Bab / TP</label>
                <select
                  value={jForm.kodeTp}
                  onChange={(e) => {
                    const found = modulsKelas.find((m) => m.kodeTp === e.target.value);
                    setJForm({
                      ...jForm,
                      kodeTp: e.target.value,
                      materi: found ? `Bab ${found.bab}: ${found.judul}` : jForm.materi,
                    });
                  }}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2"
                >
                  {modulsKelas.map((m) => (
                    <option key={m.id} value={m.kodeTp}>
                      {m.kodeTp} — Bab {m.bab}: {m.judul}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold mb-1">Ringkasan Materi</label>
                <input
                  required
                  value={jForm.materi}
                  onChange={(e) => setJForm({ ...jForm, materi: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Kegiatan Pembelajaran</label>
                <textarea
                  required
                  rows={2}
                  value={jForm.kegiatan}
                  onChange={(e) => setJForm({ ...jForm, kegiatan: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold mb-1">Kehadiran Siswa</label>
                  <input
                    value={jForm.hadir}
                    onChange={(e) => setJForm({ ...jForm, hadir: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Catatan / Refleksi Guru</label>
                  <input
                    value={jForm.refleksi}
                    onChange={(e) => setJForm({ ...jForm, refleksi: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowJurnalModal(false)} className="rounded-xl border px-4 py-2 cursor-pointer">
                  Batal
                </button>
                <button type="submit" className="rounded-xl bg-blue-700 text-white px-4 py-2 font-bold cursor-pointer">
                  Simpan Jurnal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah Soal */}
      {showSoalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">Tambah Soal Bank Soal Kelas {selectedKelas}</h3>
              <button onClick={() => setShowSoalModal(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSoal} className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold mb-1">Kode TP</label>
                  <input
                    value={soalForm.kodeTp}
                    onChange={(e) => setSoalForm({ ...soalForm, kodeTp: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Jenis Soal</label>
                  <select
                    value={soalForm.jenis}
                    onChange={(e) => setSoalForm({ ...soalForm, jenis: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2"
                  >
                    <option value="Pilihan Ganda">Pilihan Ganda</option>
                    <option value="Uraian HOTS">Uraian HOTS</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Level Kognitif</label>
                  <select
                    value={soalForm.level}
                    onChange={(e) => setSoalForm({ ...soalForm, level: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2"
                  >
                    <option value="C2 (Pemahaman)">C2 (Pemahaman)</option>
                    <option value="C3 (Aplikasi)">C3 (Aplikasi)</option>
                    <option value="C4 (Analisis)">C4 (Analisis)</option>
                    <option value="C5 (Evaluasi)">C5 (Evaluasi)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Pertanyaan / Stimulus Kasus</label>
                <textarea
                  required
                  rows={3}
                  value={soalForm.pertanyaan}
                  onChange={(e) => setSoalForm({ ...soalForm, pertanyaan: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              {soalForm.jenis === 'Pilihan Ganda' && (
                <div className="space-y-1.5">
                  {['A', 'B', 'C', 'D', 'E'].map((huruf) => (
                    <input
                      key={huruf}
                      placeholder={`Opsi ${huruf}. ...`}
                      value={soalForm[`opsi${huruf}`]}
                      onChange={(e) => setSoalForm({ ...soalForm, [`opsi${huruf}`]: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5"
                    />
                  ))}
                </div>
              )}
              <div>
                <label className="block font-bold mb-1">Kunci Jawaban</label>
                <input
                  required
                  placeholder={soalForm.jenis === 'Pilihan Ganda' ? 'Contoh: B' : 'Pokok jawaban uraian'}
                  value={soalForm.kunci}
                  onChange={(e) => setSoalForm({ ...soalForm, kunci: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Pembahasan / Rubrik</label>
                <textarea
                  rows={2}
                  value={soalForm.pembahasan}
                  onChange={(e) => setSoalForm({ ...soalForm, pembahasan: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowSoalModal(false)} className="rounded-xl border px-4 py-2 cursor-pointer">
                  Batal
                </button>
                <button type="submit" className="rounded-xl bg-blue-700 text-white px-4 py-2 font-bold cursor-pointer">
                  Simpan Soal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah Pembinaan */}
      {showPembinaanModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">Catat Pembinaan Rohani / Konseling</h3>
              <button onClick={() => setShowPembinaanModal(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddPembinaan} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold mb-1">Tanggal</label>
                  <input
                    type="date"
                    required
                    value={pbForm.tanggal}
                    onChange={(e) => setPbForm({ ...pbForm, tanggal: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Kategori</label>
                  <select
                    value={pbForm.kategori}
                    onChange={(e) => setPbForm({ ...pbForm, kategori: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2"
                  >
                    <option value="Konseling Pastoral Pribadi">Konseling Pastoral Pribadi</option>
                    <option value="Konseling Vokasi & Iman">Konseling Vokasi &amp; Iman</option>
                    <option value="Pembinaan Persekutuan Pelajar (Rohkris)">Pembinaan Rohkris</option>
                    <option value="Pendampingan Keluarga">Pendampingan Keluarga</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Nama Siswa / Kelompok</label>
                <input
                  required
                  placeholder="Contoh: Nama Siswa (XI-1)"
                  value={pbForm.namaSiswa}
                  onChange={(e) => setPbForm({ ...pbForm, namaSiswa: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Pokok Pembinaan / Permasalahan</label>
                <textarea
                  required
                  rows={2}
                  value={pbForm.ringkasan}
                  onChange={(e) => setPbForm({ ...pbForm, ringkasan: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Tindak Lanjut &amp; Penguatan Doa</label>
                <textarea
                  required
                  rows={2}
                  value={pbForm.tindakLanjut}
                  onChange={(e) => setPbForm({ ...pbForm, tindakLanjut: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowPembinaanModal(false)} className="rounded-xl border px-4 py-2 cursor-pointer">
                  Batal
                </button>
                <button type="submit" className="rounded-xl bg-rose-700 text-white px-4 py-2 font-bold cursor-pointer">
                  Simpan Catatan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
